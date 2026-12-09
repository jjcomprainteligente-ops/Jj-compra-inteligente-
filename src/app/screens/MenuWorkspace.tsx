import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { BookOpen, Check, ChevronRight, FileText, Minus, Plus, RefreshCw, ShoppingBag, SlidersHorizontal, Utensils } from 'lucide-react-native';
import { RECIPES } from '../../data/recipes';
import {
  canonicalMeasure, combineIngredients, normalizeIngredientName, scaleRecipe,
  type Recipe, type ScaledIngredient,
} from '../../domain/menus';
import { defaultMenuFilters, filterRecipes, MenuFilterError } from '../../domain/menuFilters';
import { reviewedV3Category, reviewedV3IngredientCheck } from '../../domain/recipeEditorialReview';
import { recipePhotoStatus } from '../../domain/recipePhotos';
import { createSavedMealPlan, validateSavedMealPlan, savedPlanRecipeIds, savedPlanIngredients, replaceSavedMeal, type SavedMealPlan } from '../../domain/savedMealPlan';
import { DEFAULT_SAVED_MEALS, MAX_SAVED_MEALS, MIN_SAVED_MEALS } from '../../domain/mealPlanLimits';
import { AppError } from '../../i18n/errors';
import type { PlanningContext } from '../../domain/purchaseJourney';
import type { StoreId } from '../../domain/stores';
import { matchingItems, parseIngredientText, type IngredientDraft } from '../../domain/ingredientImport';
import {
  CATEGORIES, UNITS, validateItemInput, validateListName,
  type ShoppingState,
} from '../../domain/shopping';
import { useMealPlan } from '../useMealPlan';
import { useI18n } from '../../i18n/LanguageProvider';
import { menusMessages } from '../../i18n/catalogs/menus';
import { localizedRecipe, translateIngredientName, translateIngredientNote } from '../../i18n/recipes';
import { Button, Card, Field, IconButton, Notice, Pill, Section, Sheet, c, f, ui } from '../components/ui';
import { FlowPage, type FlowDestination, type FlowPageProps } from '../components/FlowPage';
import { MenuFilterPanel } from '../components/MenuFilterPanel';
import { RecipePhoto } from '../components/RecipePhoto';
import { JourneyStorePicker } from './PlanningScreens';

interface Props {
  initialSection?: 'week' | 'discover';
  shopping: ShoppingState;
  shoppingBusy: boolean;
  shoppingError: string;
  onApply: (targetListId: string | null, newListName: string, drafts: IngredientDraft[]) => Promise<boolean>;
  onNavigateList: () => void;
  onNavigateMain: (screen: FlowDestination) => void;
  initialEntry?: { id: string; text: string } | null;
  onEntryConsumed?: () => void;
  budgetCents?: number | null;
  onBudget?: () => void;
  journey?: PlanningContext;
  onJourneyStoresChange?: (stores: StoreId[]) => void;
  onJourneyServingsChange?: (servings: number) => void;
  onJourneyMealCountChange?: (meals: number) => void;
  onIngredientsConfirmed?: () => void;
}
type Panel = { kind: 'text' } | { kind: 'review' } | { kind: 'stores' } | { kind: 'recipe'; recipe: Recipe } | { kind: 'replace'; index: number } | { kind: 'proposal'; plan: SavedMealPlan };
const RECIPE_PAGE_SIZE = 20;
type ReviewSource = { kind: 'text' } | { kind: 'plan'; servings: number; mealCount: number; recipeIds: readonly string[] } | { kind: 'recipe'; recipe: Recipe; servings: number };
class MenuFeedback extends Error {
  constructor(readonly key: string, readonly values?: Record<string, string | number>) { super(key); }
}

/** Offline planning and explicit ingredient review; no AI request or voice recording. */
export function MenuWorkspace({ initialSection = 'week', shopping, shoppingBusy, shoppingError, onApply, onNavigateList, onNavigateMain, initialEntry, onEntryConsumed, budgetCents, onBudget, journey, onJourneyStoresChange, onJourneyServingsChange, onJourneyMealCountChange, onIngredientsConfirmed }: Props) {
  const { language, t, formatMoney, formatQuantity, formatNumber, translateError, categoryLabel, unitLabel } = useI18n();
  const planDescriptionId = useId();
  const meal = useMealPlan();
  const feedback = (value: unknown) => value instanceof MenuFeedback || value instanceof MenuFilterError ? t(value.key, value.values) : translateError(value);
  const mealName = (index: number) => t('variableMenus.mealIndex', { count: formatNumber(index + 1) });
  const plural = (key: string, count: number, values: Record<string, string | number> = {}) => t(key + (count === 1 ? '.one' : '.other'), { ...values, count: formatNumber(count) });
  const recipeMeta = (recipe: Recipe, count: number, detail = false) => recipe.minutes === null
    ? plural('catalogV83Ui.unknownTimePeople', count)
    : plural(recipe.id.startsWith('JJ-') ? 'catalogV83Ui.minutesPeople' : detail ? 'menus.recipePill' : 'menus.minutesPeople', count, { minutes: formatNumber(recipe.minutes) });
  const ingredientCheckText = (recipe: Recipe) => {
    const check = reviewedV3IngredientCheck(recipe);
    return check ? t(`recipeIngredientCheck.${check}`) : undefined;
  };
  const [people, setPeople] = useState(2);
  // The new entry paths never replace or persist the user's existing weekly plan.
  const [journeyPlan, setJourneyPlan] = useState<SavedMealPlan | null>(null);
  const [requestedMealCount, setRequestedMealCount] = useState<number | null>(null);
  const [section, setSection] = useState<'week' | 'discover'>(initialSection);
  const [filters, setFilters] = useState(defaultMenuFilters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [catalogLimit, setCatalogLimit] = useState(RECIPE_PAGE_SIZE);
  const [replacementLimit, setReplacementLimit] = useState(RECIPE_PAGE_SIZE);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [text, setText] = useState('');
  const [issues, setIssues] = useState<{ line: number; message: string }[]>([]);
  const [drafts, setDrafts] = useState<IngredientDraft[]>([]);
  const [source, setSource] = useState<ReviewSource>({ kind: 'text' });
  const [targetId, setTargetId] = useState<string | null>(null);
  const [newName, setNewName] = useState<string | null>(null);
  const [editedNames, setEditedNames] = useState<Set<string>>(() => new Set());
  const [editedNotes, setEditedNotes] = useState<Set<string>>(() => new Set());
  const [error, setError] = useState<unknown>(null);
  const [applying, setApplying] = useState(false);
  const [applyAttempted, setApplyAttempted] = useState(false);
  const [discard, setDiscard] = useState(false);
  const [pendingDestination, setPendingDestination] = useState<FlowDestination | null>(null);
  const [recipeServings, setRecipeServings] = useState(2);
  const [expanded, setExpanded] = useState<string | null>(null);
  const applyLock = useRef(false);
  const planLock = useRef(false);
  const draftCounter = useRef(0);
  const consumedEntry = useRef<string | null>(null);
  const savedPlan = journey ? journeyPlan && { ...journeyPlan, servings: journey.servings } : meal.plan;
  const plan = savedPlan && { servings: savedPlan.servings, recipeIds: savedPlanRecipeIds(savedPlan) };
  const mealCount = journey?.meals ?? requestedMealCount ?? plan?.recipeIds.length ?? DEFAULT_SAVED_MEALS;
  const servings = journey?.servings ?? plan?.servings ?? people;
  const menuLoading = !journey && meal.loading;
  const menuLoadError = journey ? '' : meal.loadError;
  const menuSaveError = journey ? '' : meal.saveError;
  const busy = (!journey && meal.busy) || shoppingBusy || applying;
  const filterControlsDisabled = busy || menuLoading || !!menuLoadError;
  const visibleRecipes = useMemo(() => filterRecipes(RECIPES, filters), [filters]);
  const detailedRecipe = useMemo(() => panel?.kind === 'recipe' ? localizedRecipe(panel.recipe, t) : null, [panel, t]);
  const detailIngredientCheck = panel?.kind === 'recipe' ? ingredientCheckText(panel.recipe) : undefined;
  const scaledRecipeIngredients = useMemo(() => panel?.kind === 'recipe' ? scaleRecipe(panel.recipe, recipeServings) : [], [panel, recipeServings]);
  const activeFilterCount = Number(filters.maxMinutes !== null) + Number(filters.preference !== 'any') + filters.excludedIngredients.length;
  const replacementRecipes = panel?.kind === 'replace' && plan
    ? visibleRecipes.filter(recipe => !plan.recipeIds.includes(recipe.id)) : [];
  const target = shopping.lists.find(list => list.id === targetId);
  const selectedCount = drafts.filter(row => row.included && row.decision !== 'skip').length;
  const newListName = newName ?? t('menus.defaultListName');
  const displayName = (row: IngredientDraft) => editedNames.has(row.id) ? row.name : translateIngredientName(row.name, t);
  const displayNote = (row: IngredientDraft) => editedNotes.has(row.id) ? row.note : row.note.split(' · ').map(part => part === menusMessages.es['menus.roundNoteShort'] ? t('menus.roundNoteShort') : translateIngredientNote(part, t)).join(' · ');
  const reviewRecipeNotes = useMemo(() => {
    const ids = source.kind === 'plan' ? source.recipeIds : source.kind === 'recipe' ? [source.recipe.id] : [];
    return ids.flatMap(id => {
      const recipe = RECIPES.find(value => value.id === id);
      if (!recipe) return [];
      const check = reviewedV3IngredientCheck(recipe);
      if (!check && !recipe.unmeasuredIngredients?.length && !recipe.editorialNotes?.length) return [];
      return [{ recipe: localizedRecipe(recipe, t), check }];
    });
  }, [source, t]);
  const sourceLabel = source.kind === 'text' ? t('menus.textSource') : source.kind === 'plan' ? t('variableMenus.reviewSource', { meals: plural('variableMenus.mealCount', source.mealCount), people: plural('menus.people', source.servings) }) : plural('menus.recipeSource', source.servings, { title: localizedRecipe(source.recipe, t).title });

  useEffect(() => { setCatalogLimit(RECIPE_PAGE_SIZE); setReplacementLimit(RECIPE_PAGE_SIZE); }, [filters, language]);
  useEffect(() => { setSection(initialSection); }, [initialSection]);

  const close = () => {
    if (busy || applyLock.current || planLock.current) return;
    if (panel?.kind === 'stores') {
      setPanel({ kind: 'review' }); setError(''); setDiscard(false); setPendingDestination(null); setApplyAttempted(false); return;
    }
    if (panel?.kind === 'review' || (panel?.kind === 'text' && text.trim())) { setPendingDestination(null); setDiscard(!discard); return; }
    setPanel(null); setError(''); setDiscard(false);
  };
  const open = (next: Panel) => { if (!busy) {
    if (next.kind === 'recipe') setRecipeServings(servings);
    if (next.kind === 'replace') setReplacementLimit(RECIPE_PAGE_SIZE);
    setPanel(next); setError(''); setDiscard(false); setPendingDestination(null);
  } };
  const navigateMain = (destination: FlowDestination) => {
    if (busy || applyLock.current || planLock.current) return;
    if (panel?.kind === 'review' || panel?.kind === 'stores' || (panel?.kind === 'text' && text.trim())) { setPendingDestination(destination); setDiscard(true); return; }
    setPanel(null); setError(''); onNavigateMain(destination);
  };
  const discardProposal = () => {
    if (busy || applyLock.current || planLock.current) return;
    const destination = pendingDestination;
    setPanel(null); setDiscard(false); setError(''); setPendingDestination(null);
    if (destination !== null) onNavigateMain(destination);
  };
  const savePlan = async (next: Parameters<typeof meal.save>[0], after?: () => void) => {
    if (planLock.current || busy) return;
    planLock.current = true; setError('');
    try {
      if (journey) {
        setJourneyPlan(next === null ? null : validateSavedMealPlan(next));
        after?.();
      } else if (await meal.save(next)) after?.();
    }
    catch (failure) { setError(failure); }
    finally { planLock.current = false; }
  };
  const prepareFilteredPlan = () => {
    if (busy || planLock.current || menuLoading || menuLoadError) return;
    try {
      const next = createSavedMealPlan(servings, mealCount, filters);
      if (plan || mealCount !== DEFAULT_SAVED_MEALS) open({ kind: 'proposal', plan: next });
      else void savePlan(next, () => setRequestedMealCount(null));
    } catch (failure) { setError(failure); }
  };
  const changePeople = (next: number) => {
    if (!Number.isInteger(next) || next < 1 || next > 12 || busy) return;
    if (journey) {
      onJourneyServingsChange?.(next);
      setJourneyPlan(previous => previous === null ? null : { ...previous, servings: next });
    } else if (savedPlan) void savePlan({ ...savedPlan, servings: next });
    else setPeople(next);
  };
  const changeMealCount = (next: number) => {
    if (!Number.isInteger(next) || next < MIN_SAVED_MEALS || next > MAX_SAVED_MEALS
      || filterControlsDisabled || planLock.current) return;
    if (journey) onJourneyMealCountChange?.(next);
    else setRequestedMealCount(next);
    setError('');
  };
  const changeRecipeServings = (next: number) => {
    if (!Number.isInteger(next) || next < 1 || next > 12 || busy) return;
    setRecipeServings(next);
    if (journey) changePeople(next);
  };
  const review = (ingredients: readonly ScaledIngredient[], origin: ReviewSource) => {
    try {
      const combined = combineIngredients(ingredients);
      const activeId = journey?.mode === 'budget' ? null : shopping.lists.find(list => list.id === shopping.activeListId)?.id ?? shopping.lists[0]?.id ?? null;
      const nextDrafts: IngredientDraft[] = combined.map(ingredient => ({
        id: `ingredient-draft-${++draftCounter.current}`, name: ingredient.name,
        quantity: formatQuantity(ingredient.quantityMilli), unit: ingredient.unit, category: ingredient.category,
        note: [ingredient.note, ingredient.rounded ? menusMessages.es['menus.roundNoteShort'] : ''].filter(Boolean).join(' · '),
        included: true, decision: 'pending',
      }));
      setDrafts(nextDrafts);
      setEditedNames(new Set(origin.kind === 'text' ? nextDrafts.map(row => row.id) : []));
      setEditedNotes(new Set(origin.kind === 'text' ? nextDrafts.map(row => row.id) : []));
      setTargetId(activeId); setSource(origin); setExpanded(null); setPanel({ kind: 'review' }); setDiscard(false); setPendingDestination(null); setError(''); setApplyAttempted(false);
      return true;
    } catch (failure) { setError(failure); return false; }
  };
  const parseText = () => {
    setError('');
    try {
      const parsed = parseIngredientText(text);
      setIssues(parsed.issues);
      if (parsed.issues.length) return;
      if (!parsed.ingredients.length) { setError(new MenuFeedback('menus.error.enterIngredient')); return; }
      review(parsed.ingredients.map(ingredient => ({ ...ingredient, rounded: ingredient.rounded ?? false })), { kind: 'text' });
    } catch (failure) { setError(failure); }
  };
  useEffect(() => {
    if (!initialEntry || consumedEntry.current === initialEntry.id || busy || panel) return;
    consumedEntry.current = initialEntry.id;
    setText(initialEntry.text); setError(''); setDiscard(false); setPendingDestination(null);
    try {
      const parsed = parseIngredientText(initialEntry.text);
      setIssues(parsed.issues);
      if (parsed.issues.length || !parsed.ingredients.length) setPanel({ kind: 'text' });
      else if (!review(parsed.ingredients.map(ingredient => ({ ...ingredient, rounded: ingredient.rounded ?? false })), { kind: 'text' })) {
        // Keep incoming text editable if otherwise valid lines cannot be combined safely.
        setPanel({ kind: 'text' });
      }
    } catch (failure) { setError(failure); setPanel({ kind: 'text' }); }
    onEntryConsumed?.();
  }, [initialEntry, busy, panel, onEntryConsumed]);
  const updateRow = (id: string, change: Partial<IngredientDraft>, resetDecision = false) => {
    if (busy) return;
    setError(''); setApplyAttempted(false);
    setDrafts(previous => previous.map(row => row.id === id ? { ...row, ...change,
      ...(resetDecision ? { decision: 'pending' as const, targetId: undefined } : {}) } : row));
  };
  const chooseTarget = (id: string | null) => {
    if (busy) return;
    setTargetId(id); setError(''); setApplyAttempted(false);
    setDrafts(previous => previous.map(row => ({ ...row, decision: 'pending', targetId: undefined })));
  };
  const confirm = async () => {
    if (applyLock.current || busy) return;
    setError('');
    try {
      if (targetId !== null && !target) throw new MenuFeedback('menus.error.targetMissing');
      if (targetId === null) validateListName(newListName);
      if (!selectedCount) throw new MenuFeedback('menus.error.selectIngredient');
      for (const row of drafts.filter(value => value.included && value.decision !== 'skip')) {
        validateItemInput({ ...row, price: '', priceKind: 'entered' });
        if (target && matchingItems(target, row.name, row.unit).length > 0 && row.decision === 'pending') {
          throw new MenuFeedback('menus.error.decideExisting', { name: displayName(row) });
        }
      }
      if (journey?.mode === 'recipes' && panel?.kind === 'review') {
        setApplyAttempted(false); setPanel({ kind: 'stores' }); return;
      }
      applyLock.current = true; setApplying(true); setApplyAttempted(true);
      if (await onApply(targetId, newListName, drafts)) {
        setPanel(null); setDiscard(false);
        if (onIngredientsConfirmed) onIngredientsConfirmed();
        else onNavigateList();
      }
      else setError(new MenuFeedback('menus.error.keepProposal'));
    } catch (failure) { setError(failure); }
    finally { applyLock.current = false; setApplying(false); }
  };
  const panelTitle = discard ? t("menus.discardTitle") : panel?.kind === 'text' ? t("menus.importText") :
    panel?.kind === 'review' ? t("menus.reviewTitle") : panel?.kind === 'stores' ? t('mealJourney.storesTitle') : panel?.kind === 'recipe' ? localizedRecipe(panel.recipe, t).title : panel?.kind === 'replace' ? t('variableMenus.mealPanelTitle', { meal: mealName(panel.index) }) : panel?.kind === 'proposal' ? t('variableMenus.proposalTitle') : '';
  const panelError = ((panel?.kind === 'review' || panel?.kind === 'stores') && applyAttempted && !applying ? shoppingError : '') || error || (panel?.kind === 'replace' || panel?.kind === 'proposal' ? menuSaveError : '');
  const reviewRows = drafts.map((row, index) => {
    let matches: ReturnType<typeof matchingItems> = [];
    try { if (target && row.name.trim()) matches = matchingItems(target, row.name, row.unit); } catch { /* Inline validation remains on confirmation. */ }
    const repeatedSuggestion = drafts.slice(0, index).some(previous => {
      if (!previous.included || previous.decision === 'skip') return false;
      try { return normalizeIngredientName(previous.name) === normalizeIngredientName(row.name) && canonicalMeasure(1000, previous.unit).dimension === canonicalMeasure(1000, row.unit).dimension; }
      catch { return false; }
    });
    return { row, index, matches, repeatedSuggestion };
  });
  const reviewGroups = [
    { key: 'have', rows: reviewRows.filter(({ row }) => !row.included || row.decision === 'skip') },
    { key: 'existing', rows: reviewRows.filter(({ row, matches, repeatedSuggestion }) => row.included && row.decision !== 'skip' && (matches.length > 0 || repeatedSuggestion)) },
    { key: 'missing', rows: reviewRows.filter(({ row, matches, repeatedSuggestion }) => row.included && row.decision !== 'skip' && matches.length === 0 && !repeatedSuggestion) },
  ];

  const planSettings = <View testID="menus-plan-settings" style={styles.planSettings}>
      <Pill label={t("menus.localPlanning")} />
      {plan && <>
        <Text style={[ui.note, { marginTop: 10 }]}>{plural(journey ? 'mealJourney.draftPlan' : 'menus.forPeopleSaved', servings)}</Text>
        <Text testID="menu-current-meal-count" style={[ui.note, { marginTop: 4 }]}>{t('variableMenus.currentPlanCount', { count: formatNumber(plan.recipeIds.length) })}</Text>
      </>}
      <Card style={styles.servingsCard}>
        <View style={{ flex: 1, gap: 5 }}><Text style={ui.strong}>{t("menus.peopleQuestion")}</Text><Text style={ui.note}>{t("menus.peopleHint")}</Text></View>
        <View style={styles.counter}><IconButton label={t("menus.reducePeople")} icon={Minus} disabled={busy || servings <= 1} onPress={() => changePeople(servings - 1)} />
          <Text testID="menu-servings" accessibilityLabel={plural('menus.people', servings)} style={styles.people}>{formatNumber(servings)}</Text>
          <IconButton label={t("menus.increasePeople")} icon={Plus} disabled={busy || servings >= 12} onPress={() => changePeople(servings + 1)} />
        </View>
      </Card>
      <Card style={styles.servingsCard}>
        <View style={{ flex: 1, gap: 5 }}><Text style={ui.strong}>{t('variableMenus.countQuestion')}</Text></View>
        <View style={styles.counter}>
          <IconButton label={t('variableMenus.reduceMeals')} icon={Minus}
            disabled={filterControlsDisabled || !!journey && !onJourneyMealCountChange || mealCount <= MIN_SAVED_MEALS}
            onPress={() => changeMealCount(mealCount - 1)} />
          <Text testID="menu-meal-count" accessibilityLabel={plural('variableMenus.mealCount', mealCount)} style={styles.people}>{formatNumber(mealCount)}</Text>
          <IconButton label={t('variableMenus.increaseMeals')} icon={Plus}
            disabled={filterControlsDisabled || !!journey && !onJourneyMealCountChange || mealCount >= MAX_SAVED_MEALS}
            onPress={() => changeMealCount(mealCount + 1)} />
        </View>
      </Card>
      <Text style={[ui.note, { marginTop: 8 }]}>{t('variableMenus.countHint')}</Text>
      {plan && mealCount !== plan.recipeIds.length && <View testID="menu-pending-meal-count" style={{ marginTop: 12 }}>
        <Notice title={t('variableMenus.selectionPending', { count: formatNumber(mealCount) })}
          text={t('variableMenus.planUnchanged')} />
      </View>}
      {plan && <View style={{ gap: 10, marginTop: 16 }}>
        {activeFilterCount > 0 && <Text style={ui.note}>{t('menuFilters.activeHint')}</Text>}
        <Button label={t('variableMenus.propose')} testID="menu-new-proposal" secondary disabled={busy}
          onPress={prepareFilteredPlan} icon={RefreshCw} />
      </View>}
    </View>;

  return <View style={ui.page}>
    <Text accessibilityRole="header" style={styles.pageTitle}>{t('visualMenus.title')}</Text>
    <View style={styles.sectionChoices}>
      {(['week', 'discover'] as const).map(value => <Pressable key={value} accessibilityRole="button"
        accessibilityLabel={t(value === 'week' ? 'variableMenus.planTab' : 'visualMenus.discover')}
        accessibilityState={{ selected: section === value, disabled: busy }} aria-pressed={section === value}
        disabled={busy} onPress={() => setSection(value)} testID={`menus-section-${value}`}
        style={[styles.sectionChoice, section === value && styles.sectionChoiceSelected]}>
        <Text style={[styles.sectionChoiceText, section === value && styles.sectionChoiceTextSelected]}>{t(value === 'week' ? 'variableMenus.planTab' : 'visualMenus.discover')}</Text>
      </Pressable>)}
      <Pressable accessibilityRole="button" testID="menu-filters-open"
        accessibilityLabel={activeFilterCount ? t('menuFilters.openActive', { count: formatNumber(activeFilterCount) }) : t('menuFilters.open')}
        accessibilityState={{ selected: activeFilterCount > 0, disabled: filterControlsDisabled }} aria-pressed={activeFilterCount > 0}
        disabled={filterControlsDisabled} onPress={() => { setFiltersOpen(true); setError(''); }}
        style={[styles.filterTrigger, activeFilterCount > 0 && { backgroundColor: c.paleYellow }]}>
        <SlidersHorizontal color={c.primary} size={21} />
      </Pressable>
    </View>
    {menuLoading ? <Card style={styles.loading}><ActivityIndicator color={c.primary} /><Text style={ui.body}>{t("menus.loading")}</Text></Card> : menuLoadError ? <>
      <Notice kind="error" title={t("menus.loadErrorTitle")} text={feedback(menuLoadError)} action={t("menus.reload")} onPress={() => void meal.reload()} />
      <Button label={t("menus.continueShopping")} onPress={onNavigateList} icon={ShoppingBag} />
    </> : <>
      {!!(menuSaveError || (!panel && error)) && <Notice kind="error" title={t(error instanceof MenuFilterError || error instanceof AppError && error.code === 'errors.draftNotEnough' ? 'menuFilters.reviewFilters' : 'menus.notSaved')} text={feedback(error || menuSaveError)} />}
      {section === 'week' ? <>
      {!plan ? <View testID="menus-empty-state">
        <View style={styles.empty}>
          <View style={styles.recipeSymbol}><Utensils size={25} color={c.primary} strokeWidth={1.7} /></View>
          <Text style={styles.emptyTitle}>{t("variableMenus.emptyTitle")}</Text>
          <Text style={[ui.note, { textAlign: 'center' }]}>{t("variableMenus.emptyText")}</Text>
          <Text style={ui.strong}>{t('variableMenus.reviewSource', { meals: plural('variableMenus.mealCount', mealCount), people: plural('menus.people', servings) })}</Text>
        </View>
        <Button label={plural('variableMenus.prepare', mealCount)} testID="prepare-menu" busy={!journey && meal.busy} disabled={busy} onPress={prepareFilteredPlan} icon={null} />
        {planSettings}
      </View> : <View testID="menus-week-plan">
        <Section title={t('variableMenus.yourPlan')} />
        <Text style={[ui.note, { marginBottom: 12 }]}>{t('variableMenus.reviewSource', { meals: plural('variableMenus.mealCount', plan.recipeIds.length), people: plural('menus.people', servings) })}</Text>
        <View testID="menus-plan-recipes">
          {plan.recipeIds.map((id, index) => {
            const recipe = RECIPES.find(item => item.id === id)!;
            return <Card key={`${index}-${id}`} style={styles.mealCard}>
              <Pressable accessibilityRole="button" accessibilityLabel={t('menus.recipeA11y', { title: localizedRecipe(recipe, t).title })}
                accessibilityHint={`${mealName(index)} · ${recipeMeta(recipe, servings)}`}
                aria-describedby={`${planDescriptionId}-meal-${index} ${planDescriptionId}-meta-${index}`}
                disabled={busy} onPress={() => open({ kind: 'recipe', recipe })} style={styles.recipeLink}>
                {recipePhotoStatus(recipe.id) === 'DISPONIBLE' ? <RecipePhoto recipeId={recipe.id} title={localizedRecipe(recipe, t).title} variant="thumbnail" /> : <View style={styles.mealSymbol}><Utensils size={19} color={c.primary} strokeWidth={1.6} /></View>}
                <View style={{ flex: 1, gap: 3 }}><Text style={styles.mealName}><Text nativeID={`${planDescriptionId}-meal-${index}`} style={styles.day}>{mealName(index)} · </Text>{localizedRecipe(recipe, t).title}</Text><Text nativeID={`${planDescriptionId}-meta-${index}`} style={ui.note}>{recipeMeta(recipe, servings)}</Text></View><ChevronRight color={c.primary} size={18} />
              </Pressable>
              <IconButton label={t('variableMenus.changeMealA11y', { meal: mealName(index) })} icon={RefreshCw} disabled={busy} onPress={() => open({ kind: 'replace', index })} />
            </Card>;
          })}
        </View>
        <View style={{ marginTop: 12 }}><Button label={t("menus.reviewMenu")} testID="review-menu" accent disabled={busy} icon={null} onPress={() => { if (savedPlan && plan) review(savedPlanIngredients(savedPlan), { kind: 'plan', servings, mealCount: plan.recipeIds.length, recipeIds: [...plan.recipeIds] }); }} /></View>
      </View>}
      <Section title={t('visualMenus.discoverRecipes')} />
      <Pressable accessibilityRole="button" accessibilityLabel={t('visualMenus.localCatalogue')} disabled={busy} onPress={() => setSection('discover')} style={styles.discoveryRow}>
        <View style={styles.mealSymbol}><BookOpen size={20} color={c.primary} strokeWidth={1.7} /></View><View style={{ flex: 1, gap: 4 }}><Text style={ui.strong}>{t('visualMenus.localCatalogue')}</Text><Text style={ui.note}>{t('visualMenus.catalogueHint')}</Text></View><ChevronRight color={c.primary} size={18} />
      </Pressable>
      {plan && planSettings}
      </> : <>
        <Section title={t('visualMenus.discoverRecipes')} />
        <Text testID="menu-catalog-count" style={[ui.note, { marginBottom: 15 }]}>{t('menuFilters.count', { count: formatNumber(visibleRecipes.length), total: formatNumber(RECIPES.length) })}</Text>
        {visibleRecipes.length === 0 && <View testID="menu-catalog-empty" style={{ gap: 8, marginBottom: 16 }}>
          <Notice title={t('menuFilters.catalogEmptyTitle')} text={t('menuFilters.catalogEmptyBody')} />
          <Button label={t('menuFilters.reset')} testID="menu-catalog-reset" secondary disabled={busy}
            onPress={() => { setFilters(defaultMenuFilters()); setError(''); }} />
        </View>}
        {visibleRecipes.slice(0, catalogLimit).map(recipe => {
          const title = localizedRecipe(recipe, t).title;
          const category = reviewedV3Category(recipe);
          const categoryText = category ? t(`recipeCategory.${category}`) : undefined;
          const categoryId = category ? `${planDescriptionId}-category-${recipe.id}` : undefined;
          const ingredientCheck = ingredientCheckText(recipe);
          const conditionId = ingredientCheck ? `${planDescriptionId}-condition-${recipe.id}` : undefined;
          return <Pressable key={recipe.id} testID={'menu-catalog-recipe-' + recipe.id}
            accessibilityRole="button" accessibilityLabel={t('menus.recipeA11y', { title })}
            accessibilityHint={[categoryText, ingredientCheck].filter(Boolean).join(' · ') || undefined}
            aria-describedby={[categoryId, conditionId].filter(Boolean).join(' ') || undefined}
            disabled={busy} onPress={() => open({ kind: 'recipe', recipe })} style={styles.discoveryRow}>
            {recipePhotoStatus(recipe.id) === 'DISPONIBLE'
              ? <RecipePhoto recipeId={recipe.id} title={title} variant="thumbnail" />
              : <View style={styles.mealSymbol}><Utensils size={20} color={c.primary} strokeWidth={1.7} /></View>}
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={ui.strong}>{title}</Text>
              <Text style={ui.note}>{recipeMeta(recipe, servings)}</Text>
              {categoryText && <Text testID={`menu-catalog-category-${recipe.id}`} nativeID={categoryId} style={ui.note}>{categoryText}</Text>}
              {ingredientCheck && <Text testID={`menu-catalog-condition-${recipe.id}`} nativeID={conditionId} style={ui.note}>{ingredientCheck}</Text>}
            </View>
            <ChevronRight color={c.primary} size={18} />
          </Pressable>;
        })}
        {visibleRecipes.length > RECIPE_PAGE_SIZE && <View style={{ gap: 10, marginBottom: 16 }}>
          <Text accessibilityRole="status" testID="menu-catalog-shown" style={ui.note}>{t('catalogV83Ui.shownRecipes', { shown: formatNumber(Math.min(catalogLimit, visibleRecipes.length)), total: formatNumber(visibleRecipes.length) })}</Text>
          {catalogLimit < visibleRecipes.length && <Button label={t('catalogV83Ui.showMoreRecipes')} testID="show-more-recipes" secondary disabled={busy}
            onPress={() => setCatalogLimit(value => value + RECIPE_PAGE_SIZE)} />}
        </View>}
      </>}
      <Pressable accessibilityRole="button" accessibilityLabel={t("menus.importText")} testID="import-text" disabled={busy}
        onPress={() => { setIssues([]); open({ kind: 'text' }); }} style={styles.discoveryRow}>
        <View style={styles.mealSymbol}><FileText size={20} color={c.primary} strokeWidth={1.7} /></View><View style={{ flex: 1, gap: 4 }}><Text style={ui.strong}>{t("menus.importText")}</Text><Text style={ui.note}>{t('visualMenus.importHint')}</Text></View><ChevronRight color={c.primary} size={18} />
      </Pressable>
      {budgetCents !== undefined && <Card style={{ backgroundColor: c.paleYellow, gap: 8, marginTop: 10 }}>
        <Text style={ui.strong}>{t(journey ? 'mealJourney.planningBudget' : 'menuFilters.budgetTitle')}</Text>
        <Text style={ui.strong}>{budgetCents === null ? t('menuFilters.noBudget') : formatMoney(budgetCents)}</Text>
        <Text style={ui.note}>{t(journey ? 'mealJourney.contextNotice' : 'menuFilters.budgetHelp')}</Text>
        {onBudget && <Button label={t(journey ? 'mealJourney.editPlanningBudget' : 'menuFilters.editBudget')} secondary disabled={busy} onPress={onBudget} />}
      </Card>}
      <Text style={styles.localNote}>{t("menus.localInfo")}</Text>
      <Notice title={t('menus.decisionTitle')} text={t('menus.decisionText')} />
    </>}

    {filtersOpen && <MenuFilterPanel filters={filters} requestedMeals={mealCount} busy={busy} budgetCents={budgetCents}
      onClose={() => { if (!busy) setFiltersOpen(false); }}
      onApply={next => { if (!busy) { setFilters(next); setFiltersOpen(false); setError(''); } }} />}
    <MenuPanel fullPage={panel?.kind === 'review' || panel?.kind === 'stores' || panel?.kind === 'recipe'} visible={!!panel}
      title={!discard && panel?.kind === 'recipe' ? t('flow.recipeHeader') : !discard && panel?.kind === 'review' ? t('flow.reviewHeader') : panelTitle}
      busy={busy} onClose={close} onNavigateMain={navigateMain} testID={panel?.kind === 'proposal' ? 'menu-plan-proposal-sheet' : 'menu-sheet'}
      subtitle={panel?.kind === 'review' && !discard ? plural('menus.groupedSource', drafts.length, { source: sourceLabel }) : undefined}
      footer={!discard && panel?.kind === 'review' ? <><Text style={ui.note}>{plural('menus.selectedFooter', selectedCount)}</Text><Button label={t(journey?.mode === 'recipes' ? 'mealJourney.chooseStores' : 'menus.confirm')} testID="confirm-ingredients" accent busy={applying} disabled={busy || selectedCount === 0} onPress={() => void confirm()} icon={Check} /><Button label={t("menus.cancelProposal")} secondary disabled={busy} onPress={close} /></> :
        !discard && panel?.kind === 'stores' ? <><Text style={ui.note}>{plural('menus.selectedFooter', selectedCount)}</Text><Button label={t('menus.confirm')} testID="journey-stores-confirm-ingredients" accent busy={applying} disabled={busy || selectedCount === 0} onPress={() => void confirm()} icon={Check} /><Button label={t('mealJourney.backIngredients')} testID="journey-back-ingredients" secondary disabled={busy} onPress={close} /></> :
        !discard && panel?.kind === 'text' ? <Button label={t("menus.parseText")} testID="parse-ingredients" disabled={busy} onPress={parseText} /> :
        !discard && panel?.kind === 'recipe' ? <Button label={t("menus.reviewRecipe")} icon={null} disabled={busy} onPress={() => review(scaleRecipe(panel.recipe, recipeServings), { kind: 'recipe', recipe: panel.recipe, servings: recipeServings })} /> :
        !discard && panel?.kind === 'proposal' ? <View style={{ gap: 9 }}>
          <Button label={t('variableMenus.confirmPlan')} testID="confirm-menu-plan" accent busy={!journey && meal.busy} disabled={busy}
            onPress={() => { void savePlan(panel.plan, () => { setRequestedMealCount(null); setPanel(null); }); }} icon={Check} />
          <Button label={t('variableMenus.cancelPlan')} testID="cancel-menu-plan" secondary disabled={busy} onPress={close} />
        </View> : undefined}>
      {discard ? <View style={{ gap: 16 }}><Text style={ui.body}>{t("menus.discardText")}</Text><Button label={t("menus.continueReview")} disabled={busy} onPress={() => { setDiscard(false); setPendingDestination(null); }} /><Button label={t("menus.cancelWithoutAdd")} secondary disabled={busy} onPress={discardProposal} /></View> : <>
        {!!panelError && <Notice kind="error" title={applyAttempted && shoppingError && (panel?.kind === 'review' || panel?.kind === 'stores') ? t("menus.saveIngredientErrorTitle") : t("menus.reviewProposalTitle")} text={feedback(panelError)} />}
        {panel?.kind === 'text' ? <>
          <Text style={[ui.note, { marginBottom: 18 }]}>{t("menus.textGuidance")}</Text>
          <Field label={t("menus.textLabel")} testID="ingredient-text" value={text} onChangeText={value => { setText(value); setIssues([]); setError(''); }} multiline editable={!busy} maxLength={6000} style={{ minHeight: 190 }} hint={t('menus.textHint', { count: formatNumber(text.length) })} placeholder={t('menus.textPlaceholder')} />
          {issues.length > 0 && <Notice kind="error" title={t("menus.linesIssueTitle")} text={issues.map(issue => t('menus.lineIssue', { line: formatNumber(issue.line), message: translateError(issue.message) })).join('\n')} />}
          <Text style={ui.note}>{t("menus.ambiguousText")}</Text>
        </> : panel?.kind === 'review' ? <>
          <Text accessibilityRole="header" style={styles.flowTitle}>{t('menus.reviewTitle')}</Text>
          <Text style={[ui.strong, { marginBottom: 8 }]}>{t('flow.beforeAdding')}</Text>
          {journey?.mode === 'budget' && <Text testID="journey-new-list-budget-help" style={[ui.note, { marginBottom: 12 }]}>{t('mealJourney.newListBudgetHelp')}</Text>}
          <Text testID="ingredient-group-counts" style={[ui.note, { marginBottom: 12 }]}>{t('flow.groupCounts', {
            have: formatNumber(reviewGroups[0].rows.length), existing: formatNumber(reviewGroups[1].rows.length),
            missing: formatNumber(reviewGroups[2].rows.length),
          })}</Text>
          {reviewRecipeNotes.length > 0 && <View testID="review-recipe-notes" style={{ gap: 12, marginBottom: 16 }}>
            <Notice title={t('variableMenus.reviewNotesTitle')} text={t('variableMenus.reviewNotesHelp')} />
            {reviewRecipeNotes.map(({ recipe, check }) => <Card key={recipe.id} style={{ gap: 8 }}>
              <Text style={ui.strong}>{recipe.title}</Text>
              {check && <Text testID={`review-recipe-condition-${recipe.id}`} style={ui.note}>{t(`recipeIngredientCheck.${check}`)}</Text>}
              {recipe.unmeasuredIngredients?.map((ingredient, index) => <Text key={'unmeasured-' + index}
                testID="review-unmeasured-ingredient" style={ui.note}>{ingredient.name}{ingredient.note ? ' · ' + ingredient.note : ''}</Text>)}
              {recipe.editorialNotes?.map((note, index) => <Text key={'editorial-' + index} style={ui.note}>{note}</Text>)}
            </Card>)}
          </View>}
          {reviewGroups.filter(group => group.rows.length > 0).map(group => <View key={group.key} style={styles.reviewGroup}>
            <View style={[styles.groupHeading, group.key === 'have' && { backgroundColor: c.soft }, group.key === 'existing' && { backgroundColor: c.neutral }]}>
              <Text accessibilityRole="header" style={styles.groupTitle}>{t(`flow.${group.key}Title`)}</Text>
              <Text style={ui.note}>{t(`flow.${group.key}Hint`)}</Text>
            </View>
            {group.rows.map(({ row, index, matches, repeatedSuggestion }) => {
            const canCombine = matches.length === 1 && !matches[0].checked && matches[0].unitPriceCents === null;
            return <Card key={row.id} style={styles.reviewCard}>
              <View testID="ingredient-review-row" style={{ gap: 12 }}>
                <View style={styles.ingredientSummary}>
                  <Pressable accessibilityRole="checkbox" accessibilityLabel={t('menus.includeIngredient', { index: formatNumber(index + 1), name: displayName(row) })} accessibilityState={{ checked: row.included, disabled: busy }} aria-checked={row.included}
                    disabled={busy} onPress={() => updateRow(row.id, { included: !row.included })} style={styles.includeRow}>
                    <View style={[styles.check, row.included && { backgroundColor: c.primary, borderColor: c.primary }]}>{row.included && <Check color="#fff" size={18} />}</View>
                    <View style={{ flex: 1, gap: 4 }}><Text testID="ingredient-name" style={ui.strong}>{displayName(row)}</Text><Text style={ui.note}>{row.quantity} {unitLabel(row.unit)}</Text></View>
                  </Pressable>
                  <Pressable accessibilityRole="button" accessibilityLabel={t('menus.editDetailsA11y', { index: formatNumber(index + 1) })} testID="edit-ingredient" accessibilityState={{ expanded: expanded === row.id, disabled: busy }} aria-expanded={expanded === row.id}
                    disabled={busy} onPress={() => setExpanded(expanded === row.id ? null : row.id)} style={styles.detailAction}><Text style={ui.link}>{expanded === row.id ? t("menus.hideDetails") : t('visualMenus.edit')}</Text></Pressable>
                </View>
                {!!row.note && expanded !== row.id && <Text style={ui.note}>{displayNote(row)}</Text>}
                {expanded === row.id && <>
                <Field label={t('menus.ingredientNameLabel', { index: formatNumber(index + 1) })} value={displayName(row)} maxLength={120} editable={!busy && row.included} onChangeText={value => { setEditedNames(previous => new Set(previous).add(row.id)); updateRow(row.id, { name: value }, true); }} />
                <Field label={t('menus.ingredientQtyLabel', { index: formatNumber(index + 1) })} value={row.quantity} maxLength={32} editable={!busy && row.included} inputMode="decimal" onChangeText={value => updateRow(row.id, { quantity: value }, true)} />
                <Text style={ui.fieldLabel}>{t("menus.unitLabel")}</Text><View style={styles.options}>{UNITS.map(unit => <Choice key={unit} label={unitLabel(unit)} a11y={t('menus.ingredientUnitA11y', { unit: unitLabel(unit), index: formatNumber(index + 1) })} selected={row.unit === unit} disabled={busy || !row.included} onPress={() => updateRow(row.id, { unit }, true)} />)}</View>
                <Text style={ui.fieldLabel}>{t("menus.categoryLabel")}</Text><View style={styles.options}>{CATEGORIES.map(category => <Choice key={category} label={categoryLabel(category)} a11y={t('menus.ingredientCategoryA11y', { category: categoryLabel(category), index: formatNumber(index + 1) })} selected={row.category === category} disabled={busy || !row.included} onPress={() => updateRow(row.id, { category })} />)}</View><Field label={t('menus.ingredientNoteLabel', { index: formatNumber(index + 1) })} value={displayNote(row)} maxLength={500} editable={!busy && row.included} onChangeText={value => { setEditedNotes(previous => new Set(previous).add(row.id)); updateRow(row.id, { note: value }); }} multiline /></>}
                {(matches.length > 0 || repeatedSuggestion) && <View style={styles.duplicate}>
                  <Text style={ui.strong}>{matches.length > 0 ? t("menus.alreadyInList") : t("menus.repeatedProposal")}</Text>
                  {matches.length > 0 && <Text style={ui.note}>{matches.map(item => `${item.name}: ${formatQuantity(item.quantityMilli)} ${unitLabel(item.unit)}${item.checked ? ' · ' + t('menus.marked') : ''}${item.unitPriceCents !== null ? ' · ' + t('menus.withPrice') : ''}`).join('\n')}</Text>}
                  <Text style={ui.note}>{t("menus.chooseProposal")}</Text><View style={styles.options}>
                    <Choice label={matches.length > 0 ? t("menus.keepExisting") : t("menus.omitIngredient")} a11y={t('menus.keepExistingA11y', { index: formatNumber(index + 1) })} selected={row.decision === 'skip'} disabled={busy || !row.included} onPress={() => updateRow(row.id, { decision: 'skip', targetId: undefined })} />
                    <Choice label={t("menus.separate")} a11y={t('menus.separateA11y', { index: formatNumber(index + 1) })} selected={row.decision === 'separate'} disabled={busy || !row.included} onPress={() => updateRow(row.id, { decision: 'separate', targetId: undefined })} />
                    {canCombine && !repeatedSuggestion && <Choice label={t("menus.combine")} a11y={t('menus.combineA11y', { index: formatNumber(index + 1) })} selected={row.decision === 'combine'} disabled={busy || !row.included} onPress={() => updateRow(row.id, { decision: 'combine', targetId: matches[0].id })} />}
                  </View>{matches.length > 0 && (!canCombine || repeatedSuggestion) && <Text style={ui.note}>{t("menus.duplicateCaution")}</Text>}
                </View>}
              </View>
            </Card>;
            })}
          </View>)}
          <Section title={t("menus.destinationTitle")} />
          <View style={[styles.options, { marginBottom: 18 }]}>{shopping.lists.map(list => <Choice key={list.id} label={list.name} a11y={t('menus.destinationA11y', { name: list.name })} selected={targetId === list.id} disabled={busy} onPress={() => chooseTarget(list.id)} />)}
            <Choice label={t("menus.newList")} a11y={t("menus.newListA11y")} selected={targetId === null} disabled={busy} onPress={() => chooseTarget(null)} /></View>
          {targetId === null ? <Field label={t("menus.newListName")} value={newListName} maxLength={80} editable={!busy} onChangeText={setNewName} hint={t("menus.newListHint")} /> : <Text style={[ui.note, { marginBottom: 16 }]}>{t('menus.destinationInfo', { name: target?.name ?? t('menus.destinationNotAvailable') })}</Text>}
          <Notice title={t("menus.reviewNoticeTitle")} text={t("menus.reviewNoticeText")} />
        </> : panel?.kind === 'stores' && journey ? <JourneyStorePicker selected={journey.stores} busy={busy}
          onChange={stores => { if (!busy) { onJourneyStoresChange?.(stores); setError(''); setApplyAttempted(false); } }} hideActions /> : panel?.kind === 'recipe' && detailedRecipe ? <>
          <View testID="recipe-detail-summary">
            <Text accessibilityRole="header" style={styles.flowTitle}>{detailedRecipe.title}</Text>
            <View style={styles.recipeMetadata}>
              <Pill label={recipeMeta(panel.recipe, recipeServings, true)} />
              {recipePhotoStatus(panel.recipe.id) !== 'DISPONIBLE' && <View testID="recipe-photo-status">
                <Pill tone="neutral" label={t(recipePhotoStatus(panel.recipe.id) !== undefined ? 'recipePhotos.pending' : 'recipePhotos.unavailable')} />
              </View>}
            </View>
            {panel.recipe.id.startsWith('JJ-') && <Text testID="recipe-time-scope" style={[ui.note, { marginTop: 8 }]}>{t('catalogV83Ui.timeScope')}</Text>}
          </View>
          <View testID="recipe-detail-servings" style={[ui.card, styles.recipeServingsCard]}>
            <View style={styles.recipeServingsRow}>
              <Text style={[ui.body, { flex: 1 }]}>{t('flow.servings')}</Text>
              <View style={styles.counter}>
                <IconButton label={t('flow.reduceServings')} icon={Minus} disabled={busy || recipeServings <= 1} onPress={() => changeRecipeServings(recipeServings - 1)} />
                <Text testID="recipe-servings" accessibilityLabel={plural('menus.people', recipeServings)} style={styles.recipePeople}>{formatNumber(recipeServings)}</Text>
                <IconButton label={t('flow.increaseServings')} icon={Plus} disabled={busy || recipeServings >= 12} onPress={() => changeRecipeServings(recipeServings + 1)} />
              </View>
            </View>
            <Text style={ui.note}>{t(journey ? 'menus.peopleHint' : 'flow.servingsHint')}</Text>
          </View>
          <View testID="recipe-detail-ingredients">
            <Section title={t("menus.ingredientsTitle")} />
            {detailIngredientCheck && <Text testID={`recipe-detail-condition-${panel.recipe.id}`} style={[ui.note, { marginBottom: 10 }]}>{detailIngredientCheck}</Text>}
            {scaledRecipeIngredients.map((ingredient, index) => <View key={index} style={styles.ingredientLine}>
              <Text style={ui.body}>{detailedRecipe.ingredients[index]?.name ?? translateIngredientName(ingredient.name, t)}</Text>
              <Text style={ui.note}>{formatQuantity(ingredient.quantityMilli)} {unitLabel(ingredient.unit)}</Text>
              {!!ingredient.note && <Text style={ui.note}>{detailedRecipe.ingredients[index]?.note ?? translateIngredientNote(ingredient.note, t)}</Text>}
              {ingredient.rounded && <Text style={ui.note}>{t("menus.roundNoteLong")}</Text>}
            </View>)}
            {detailedRecipe.unmeasuredIngredients?.map((ingredient, index) => <View key={'unmeasured-' + index} testID="recipe-unmeasured-ingredient" style={styles.ingredientLine}>
              <Text style={ui.body}>{ingredient.name}</Text>
              <Text style={ui.note}>{t('catalogV83Ui.toTaste')}</Text>
              {!!ingredient.note && <Text style={ui.note}>{ingredient.note}</Text>}
            </View>)}
          </View>
          {recipePhotoStatus(panel.recipe.id) === 'DISPONIBLE' && <View testID="recipe-detail-photo">
            <RecipePhoto key={panel.recipe.id} recipeId={panel.recipe.id} title={detailedRecipe.title} variant="detail" />
          </View>}
          <View testID="recipe-detail-steps">
            <Section title={t("menus.stepsTitle")} />
            {detailedRecipe.steps.map((step, index) => <View key={index} style={styles.step}><Text style={styles.stepNumber}>{formatNumber(index + 1)}</Text><Text style={[ui.body, { flex: 1 }]}>{step}</Text></View>)}
          </View>
          <View testID="recipe-detail-safety" style={{ gap: 3, marginTop: 10 }}>
            {!!detailedRecipe.editorialNotes?.length && <View testID="recipe-editorial-notes">
              <Notice title={t('catalogV83Ui.editorialTitle')} text={detailedRecipe.editorialNotes.join('\n\n')} />
            </View>}
            <Notice title={t("menus.allergensTitle")} text={detailedRecipe.allergenNote} />
          </View>
        </> : panel?.kind === 'proposal' ? <>
          <View style={{ gap: 12 }}>
            <Text style={ui.body}>{t(journey ? 'variableMenus.proposalHelpDraft' : 'variableMenus.proposalHelp')}</Text>
            {savedPlanRecipeIds(panel.plan).map((id, index) => {
              const recipe = RECIPES.find(value => value.id === id)!;
              const ingredientCheck = ingredientCheckText(recipe);
              return <Card key={id} style={{ gap: 5 }}>
                <Text style={ui.note}>{mealName(index)}</Text>
                <Text style={ui.strong}>{localizedRecipe(recipe, t).title}</Text>
                <Text style={ui.note}>{recipeMeta(recipe, panel.plan.servings)}</Text>
                {ingredientCheck && <Text testID={`proposal-recipe-condition-${id}`} style={ui.note}>{ingredientCheck}</Text>}
              </Card>;
            })}
          </View>
        </> : panel?.kind === 'replace' && plan ? <>
          <Text style={[ui.note, { marginBottom: 18 }]}>{t("menus.replaceIntro")}</Text>
          {replacementRecipes.length === 0 && <Notice title={t('menuFilters.reviewFilters')} text={t('menuFilters.noReplacement')} />}
          <View style={{ gap: 12 }}>{replacementRecipes.slice(0, replacementLimit).map(recipe => {
            const ingredientCheck = ingredientCheckText(recipe);
            const choice = <Button key={recipe.id} label={localizedRecipe(recipe, t).title} secondary disabled={busy} busy={!journey && meal.busy} icon={BookOpen} onPress={() => {
              try { if (savedPlan && visibleRecipes.some(value => value.id === recipe.id)) void savePlan(replaceSavedMeal(savedPlan, panel.index, recipe.id), () => setPanel(null)); }
              catch (failure) { setError(failure); }
            }} />;
            return ingredientCheck ? <View key={recipe.id} style={{ gap: 5 }}>
              {choice}<Text style={ui.note}>{ingredientCheck}</Text>
            </View> : choice;
          })}</View>
          {replacementRecipes.length > RECIPE_PAGE_SIZE && <View style={{ gap: 10, marginTop: 16 }}>
            <Text accessibilityRole="status" style={ui.note}>{t('catalogV83Ui.shownRecipes', { shown: formatNumber(Math.min(replacementLimit, replacementRecipes.length)), total: formatNumber(replacementRecipes.length) })}</Text>
            {replacementLimit < replacementRecipes.length && <Button label={t('catalogV83Ui.showMoreRecipes')} testID="show-more-replacement-recipes" secondary disabled={busy}
              onPress={() => setReplacementLimit(value => value + RECIPE_PAGE_SIZE)} />}
          </View>}
        </> : null}
      </>}
    </MenuPanel>
  </View>;
}

function MenuPanel({ fullPage, ...props }: FlowPageProps & { fullPage: boolean }) {
  return fullPage ? <FlowPage {...props} /> : <Sheet {...props} />;
}

function Choice({ label, a11y, selected, disabled, onPress }: { label: string; a11y: string; selected: boolean; disabled: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={a11y} accessibilityState={{ selected, disabled }} aria-pressed={selected} disabled={disabled} onPress={onPress}
    style={[styles.choice, selected && { backgroundColor: c.deep, borderColor: c.deep }, disabled && { opacity: .6 }]}><Text style={[styles.choiceText, selected && { color: '#fff' }]}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  recipeMetadata: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', gap: 8 },
  recipeServingsCard: { backgroundColor: c.neutral, gap: 2, marginTop: 18, paddingHorizontal: 12, paddingVertical: 8 },
  recipeServingsRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  recipePeople: { fontFamily: f.bold, fontSize: 21, lineHeight: 29, color: c.primary, minWidth: 30, textAlign: 'center' },
  flowTitle: { fontFamily: f.extra, color: c.ink, fontSize: 25, lineHeight: 33, letterSpacing: -.6, marginBottom: 14 },
  pageTitle: { fontFamily: f.extra, color: c.ink, fontSize: 26, lineHeight: 34, letterSpacing: -.6, marginTop: 24, marginBottom: 16 },
  sectionChoices: { flexDirection: 'row', gap: 8 },
  sectionChoice: { minHeight: 44, flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: c.neutral, borderRadius: 22, paddingHorizontal: 12, paddingVertical: 10 },
  sectionChoiceSelected: { backgroundColor: c.primary },
  filterTrigger: { width: 44, height: 44, borderRadius: 14, borderWidth: 1, borderColor: c.line, justifyContent: 'center', alignItems: 'center', backgroundColor: c.surface },
  sectionChoiceText: { color: c.deep, fontFamily: f.semi, fontSize: 14, lineHeight: 21 },
  sectionChoiceTextSelected: { color: '#fff' },
  loading: { marginTop: 20, minHeight: 190, alignItems: 'center', justifyContent: 'center', gap: 17 },
  planSettings: { marginTop: 22 },
  servingsCard: { backgroundColor: c.neutral, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 12, padding: 12 },
  counter: { flexDirection: 'row', alignItems: 'center', gap: 2 }, people: { fontFamily: f.extra, fontSize: 27, lineHeight: 36, color: c.deep, minWidth: 32, textAlign: 'center' },
  empty: { alignItems: 'center', paddingVertical: 18, paddingHorizontal: 8, gap: 10 }, emptyTitle: { fontFamily: f.bold, fontSize: 21, lineHeight: 29, letterSpacing: -.4, color: c.deep, textAlign: 'center' },
  recipeSymbol: { width: 52, height: 52, backgroundColor: c.soft, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  mealCard: { paddingHorizontal: 12, paddingVertical: 6, marginBottom: 8, flexDirection: 'row', alignItems: 'center', gap: 4 }, day: { fontFamily: f.semi, fontSize: 13, lineHeight: 19, color: c.muted },
  recipeLink: { minHeight: 60, flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 5 }, mealName: { fontFamily: f.bold, fontSize: 16, lineHeight: 23, color: c.deep },
  mealSymbol: { width: 36, height: 36, borderRadius: 10, backgroundColor: c.soft, alignItems: 'center', justifyContent: 'center' },
  discoveryRow: { minHeight: 76, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: c.line, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 12, marginBottom: 10, backgroundColor: c.surface },
  localNote: { fontFamily: f.regular, fontSize: 13, lineHeight: 21, color: c.muted, marginTop: 8 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  choice: { minHeight: 44, minWidth: 44, maxWidth: '100%', paddingHorizontal: 12, paddingVertical: 11, borderRadius: 10, borderWidth: 1, borderColor: '#748268', backgroundColor: '#fff', justifyContent: 'center' }, choiceText: { fontFamily: f.semi, fontSize: 13, lineHeight: 20, color: c.deep },
  reviewCard: { marginTop: 12, padding: 12 }, ingredientSummary: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 }, includeRow: { minHeight: 48, minWidth: 150, flex: 1, flexDirection: 'row', alignItems: 'center', gap: 11 }, check: { width: 28, height: 28, borderRadius: 9, borderWidth: 1.5, borderColor: '#748268', alignItems: 'center', justifyContent: 'center' },
  reviewGroup: { marginBottom: 16 }, groupHeading: { borderRadius: 16, padding: 14, gap: 7 }, groupTitle: { fontFamily: f.bold, fontSize: 18, lineHeight: 26, color: c.deep },
  detailAction: { minHeight: 44, minWidth: 44, paddingHorizontal: 4, justifyContent: 'center', alignItems: 'center' }, duplicate: { padding: 12, borderRadius: 12, backgroundColor: c.neutral, gap: 10 },
  ingredientLine: { minHeight: 60, paddingVertical: 9, paddingHorizontal: 12, borderWidth: 1, borderColor: c.line, borderRadius: 16, marginBottom: 8, backgroundColor: c.surface, gap: 1 },
  step: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 17 }, stepNumber: { fontFamily: f.bold, color: c.primary, fontSize: 16, lineHeight: 24, minWidth: 22 },
});
