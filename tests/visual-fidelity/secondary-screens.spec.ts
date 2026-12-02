/// <reference types="node" />
import { expect, test, type Locator, type Page, type TestInfo } from '@playwright/test';
import { RECIPES } from '../../src/data/recipes';
import { createTranslator } from '../../src/i18n/core';
import { resources } from '../../src/i18n/resources';
import { localizedRecipe } from '../../src/i18n/recipes';
import { LANGUAGES, type Language } from '../../src/i18n/types';

const keys = Object.fromEntries(['shopping', 'menus', 'preferences', 'local-settings', 'expenses', 'comparisons', 'price-observations']
  .map(name => [name, `jjcompraintelwgiemt.${name}.v1`]));
const storageKeys = Object.values(keys);
const fiveRecipes = ['arroz-verduras', 'lentejas-casa', 'tortilla-ensalada', 'garbanzos-calabaza', 'pasta-tomate'];
type Snapshot = Record<string, string | null>;
const snapshot = (page: Page): Promise<Snapshot> => page.evaluate(names => Object.fromEntries(names.map(name => [name, localStorage.getItem(name)])), storageKeys);

// Every value is an explicit QA fixture. No catalogue prices, store prices or
// owner data are created by the application's initial state.
function fixtures(language: Language, recipeIds: string[] | null, confirmedExpense = false): Snapshot {
  return {
    [keys.shopping]: JSON.stringify({ version: 1, state: { activeListId: 'qa-visual', lists: [{
      id: 'qa-visual', name: 'Mi compra semanal · QA', budgetCents: 6000,
      items: [
        { id: 'qa-tomatoes', name: 'tomates', quantityMilli: 500000, unit: 'g', category: 'Fruta y verdura', checked: false },
        { id: 'qa-bananas', name: 'plátanos', quantityMilli: 6000, unit: 'ud', category: 'Fruta y verdura', checked: true },
        { id: 'qa-rice', name: 'arroz redondo', quantityMilli: 1000, unit: 'kg', category: 'Despensa', checked: false },
        { id: 'qa-oil', name: 'aceite de oliva', quantityMilli: 1000, unit: 'L', category: 'Despensa', checked: false },
      ].map(item => ({ ...item, note: '', unitPriceCents: null, priceKind: null })),
    }] } }),
    [keys.menus]: JSON.stringify({ version: 1, plan: recipeIds ? { servings: 2, recipeIds } : null }, null, 2),
    [keys.preferences]: JSON.stringify({ version: 1, language, welcomeCompleted: true }),
    [keys['local-settings']]: JSON.stringify({ version: 1, preferences: { favoriteStores: ['hiperdino'], inAppReminders: true } }),
    [keys.expenses]: confirmedExpense ? JSON.stringify({ version: 1, data: { expenses: [{
      id: 'qa-expense-independent', amountCents: 1234, date: '2026-11-24', store: 'Comercio ficticio QA',
      note: 'Registro ficticio aislado para QA', listId: 'qa-visual', listName: 'Mi compra semanal · QA', source: 'user-confirmed',
    }] } }) : null,
    [keys.comparisons]: JSON.stringify({ version: 1, comparisons: [{ id: 'qa-prior-comparison', name: 'QA comparación conservada', offers: [] }] }),
    [keys['price-observations']]: null,
  };
}
async function begin(page: Page, language: Language, recipeIds: string[] | null, confirmedExpense = false) {
  // Temporary access credentials are navigation inputs only, never evidence.
  await page.goto(process.env.JJ_VISUAL_SHARE_URL ?? '/');
  await expect(page.getByTestId('welcome-title')).toBeVisible();
  expect(Object.values(await snapshot(page))).toEqual(Array(7).fill(null));
  const data = fixtures(language, recipeIds, confirmedExpense);
  await page.evaluate(entries => {
    for (const [name, raw] of Object.entries(entries)) if (raw !== null) localStorage.setItem(name, raw);
  }, data);
  // Seed once. Subsequent mutation checks and reloads cannot restore a fixture.
  await page.reload();
  await expect(page.getByTestId('tab-home')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', language);
  await page.evaluate(() => document.fonts.ready);
  expect(await snapshot(page)).toEqual(data);
  return data;
}
function unchangedExcept(before: Snapshot, after: Snapshot, ...changed: string[]) {
  for (const key of storageKeys.filter(key => !changed.includes(key))) expect(after[key], key).toBe(before[key]);
}
async function metrics(locator: Locator) {
  return locator.evaluate(element => {
    const box = element.getBoundingClientRect(), walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const clipping: string[] = []; let node: Node | null;
    while ((node = walker.nextNode())) {
      if (!node.textContent?.trim()) continue;
      const range = document.createRange(); range.selectNodeContents(node);
      for (const rect of range.getClientRects()) if (rect.width > 0 && rect.height > 0 &&
        (rect.left < box.left - 1 || rect.right > box.right + 1 || rect.top < box.top - 1 || rect.bottom > box.bottom + 1)) clipping.push(node.textContent);
    }
    return { top: box.top, bottom: box.bottom, left: box.left, right: box.right, width: box.width, height: box.height, clipping };
  });
}
async function fits(page: Page, locator: Locator) {
  await locator.scrollIntoViewIfNeeded();
  const box = await metrics(locator);
  expect(box.width).toBeGreaterThanOrEqual(44); expect(box.height).toBeGreaterThanOrEqual(44);
  expect(box.left).toBeGreaterThanOrEqual(-1); expect(box.right).toBeLessThanOrEqual(page.viewportSize()!.width + 1);
  expect(box.clipping).toEqual([]);
  return box;
}
async function capture(page: Page, info: TestInfo, name: string) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const file = info.outputPath(name + '.png');
  await page.screenshot({ path: file, fullPage: true });
  await info.attach(name, { path: file, contentType: 'image/png' });
}

for (const language of ['es', 'en', 'de', 'fr'] as const) test.describe(language, () => {
  test.use({ locale: LANGUAGES[language].locale });

  test('Menús empty state keeps configuration reachable and saves only an explicitly confirmed plan', async ({ page }, info) => {
    const t = createTranslator(language, resources), errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    const before = await begin(page, language, null);
    await page.getByTestId('tab-menus').click();
    await expect(page.getByTestId('menus-empty-state')).toBeVisible();
    const prepare = page.getByTestId('prepare-menu');
    const order = await Promise.all([prepare, page.getByTestId('menus-plan-settings')].map(metrics));
    expect(order[0].bottom).toBeLessThanOrEqual(order[1].top + 1);
    await capture(page, info, `${language}-menus-empty-first-view`);
    await fits(page, prepare);
    await fits(page, page.getByRole('button', { name: t('menus.increasePeople'), exact: true }));
    await page.getByRole('button', { name: t('menus.increasePeople'), exact: true }).click();
    await expect(page.getByTestId('menu-servings')).toHaveText('3');
    await page.getByRole('button', { name: t('variableMenus.reduceMeals'), exact: true }).click();
    await expect(page.getByTestId('menu-meal-count')).toHaveText('4');
    await capture(page, info, `${language}-menus-empty-settings`);
    expect(await snapshot(page)).toEqual(before);
    await prepare.click();
    const proposal = page.getByTestId('menu-plan-proposal-sheet'); await expect(proposal).toBeVisible();
    expect(await snapshot(page)).toEqual(before);
    await proposal.getByTestId('cancel-menu-plan').click();
    await expect(proposal).toHaveCount(0); expect(await snapshot(page)).toEqual(before);
    await prepare.click();
    await page.getByTestId('confirm-menu-plan').click();
    await expect(proposal).toHaveCount(0);
    const after = await snapshot(page); unchangedExcept(before, after, keys.menus);
    expect(JSON.parse(after[keys.menus]!)).toEqual({ version: 2, plan: { kind: 'variable', servings: 3, meals: fiveRecipes.slice(0, 4) } });
    await expect(page.getByTestId('menus-plan-recipes').getByRole('button')).toHaveCount(8);
    await page.reload(); await page.getByTestId('tab-menus').click();
    await expect(page.getByTestId('menu-current-meal-count')).toContainText('4');
    expect(await snapshot(page)).toEqual(after); expect(errors).toEqual([]);
  });

  test('Menús saved plan leads with every recipe and preserves review, filters and pending count changes', async ({ page, browser }, info) => {
    const t = createTranslator(language, resources), errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    const before = await begin(page, language, fiveRecipes);
    await page.getByTestId('tab-menus').click();
    const rows = page.getByTestId('menus-plan-recipes'); await expect(rows).toBeVisible();
    await expect(rows.getByRole('button')).toHaveCount(10);
    const recipeLabels = fiveRecipes.map(id => t('menus.recipeA11y', { title: localizedRecipe(RECIPES.find(recipe => recipe.id === id)!, t).title }));
    const recipeButtons = recipeLabels.map(name => rows.getByRole('button', { name, exact: true }));
    const first = await metrics(recipeButtons[0]), second = await metrics(recipeButtons[1]);
    const tabs = await page.getByRole('tablist').boundingBox(); expect(tabs).not.toBeNull();
    expect(first.top).toBeLessThan(400); expect(second.bottom).toBeLessThanOrEqual(tabs!.y + 1);
    const order = await Promise.all([rows, page.getByTestId('review-menu'), page.getByTestId('menus-plan-settings')].map(metrics));
    expect(order[0].bottom).toBeLessThanOrEqual(order[1].top + 1); expect(order[1].bottom).toBeLessThanOrEqual(order[2].top + 1);
    await capture(page, info, `${language}-menus-saved-first-view`);
    for (const button of recipeButtons) { await expect(button).toHaveCount(1); await fits(page, button); }
    await expect(recipeButtons[0]).toHaveAccessibleDescription(/\S+/);
    await recipeButtons[0].click(); await expect(page.getByTestId('menu-sheet')).toBeVisible();
    expect(await snapshot(page)).toEqual(before);
    await page.getByTestId('menu-sheet').getByTestId('flow-back').click();
    await page.getByTestId('menu-filters-open').click();
    const filter = page.getByTestId('menu-filter-sheet'); await expect(filter).toBeVisible();
    await filter.getByTestId('menu-filter-time-30').click();
    await filter.getByRole('button', { name: t('menuFilters.cancel'), exact: true }).click();
    await expect(filter).toHaveCount(0);
    await expect(page.getByTestId('menu-filters-open')).toHaveAttribute('aria-pressed', 'false');
    await fits(page, page.getByTestId('review-menu')); await page.getByTestId('review-menu').click();
    const review = page.getByTestId('menu-sheet'); await expect(review).toBeVisible();
    await expect(review.getByTestId('confirm-ingredients')).toBeVisible();
    await capture(page, info, `${language}-menus-review-before-writing`);
    expect(await snapshot(page)).toEqual(before);
    await review.getByRole('button', { name: t('menus.cancelProposal'), exact: true }).click();
    await review.getByRole('button', { name: t('menus.cancelWithoutAdd'), exact: true }).click();
    await expect(review).toHaveCount(0); expect(await snapshot(page)).toEqual(before);
    await fits(page, page.getByRole('button', { name: t('variableMenus.reduceMeals'), exact: true }));
    await page.getByRole('button', { name: t('variableMenus.reduceMeals'), exact: true }).click();
    await expect(page.getByTestId('menu-meal-count')).toHaveText('4');
    await expect(page.getByTestId('menu-current-meal-count')).toContainText('5');
    await capture(page, info, `${language}-menus-settings-pending`);
    expect(await snapshot(page)).toEqual(before);
    await page.getByTestId('menu-new-proposal').click(); await expect(page.getByTestId('menu-plan-proposal-sheet')).toBeVisible();
    await page.getByTestId('cancel-menu-plan').click(); expect(await snapshot(page)).toEqual(before);
    await page.reload(); await page.getByTestId('tab-menus').click();
    await expect(page.getByTestId('menu-meal-count')).toHaveText('5');
    expect(await snapshot(page)).toEqual(before); expect(errors).toEqual([]);

    // One extra real-photo scene, in its own fresh QA context. It does not
    // overwrite the persisted fixture used by the preceding legacy regression.
    if (language === 'es' && info.project.name === 'webkit-375') {
      const context = await browser.newContext({ viewport: { width: 375, height: 812 }, locale: LANGUAGES.es.locale,
        deviceScaleFactor: 2, isMobile: true, hasTouch: true, baseURL: info.project.use.baseURL,
        storageState: { cookies: [], origins: [] } });
      try {
        const photoPage = await context.newPage();
        const photoIds = ['JJ-E03-001', ...fiveRecipes.slice(1)];
        const photoBefore = await begin(photoPage, language, photoIds);
        await photoPage.getByTestId('tab-menus').click();
        const image = photoPage.getByTestId('recipe-photo-image-thumbnail-JJ-E03-001');
        await expect(image).toBeVisible();
        const title = localizedRecipe(RECIPES.find(recipe => recipe.id === 'JJ-E03-001')!, t).title;
        await expect(image).toHaveAccessibleName(t('recipePhotos.imageAlt', { title }));
        await expect.poll(() => image.locator('img').evaluateAll(elements => elements.some(element => (element as HTMLImageElement).complete && (element as HTMLImageElement).naturalWidth > 0))).toBe(true);
        const firstPhotoRecipe = photoPage.getByTestId('menus-plan-recipes').getByRole('button', { name: t('menus.recipeA11y', { title }), exact: true });
        expect((await metrics(firstPhotoRecipe)).top).toBeLessThan(400);
        await expect(firstPhotoRecipe).not.toContainText('€');
        await capture(photoPage, info, 'es-v3-photo-plan');
        expect(await snapshot(photoPage)).toEqual(photoBefore);
      } finally { await context.close(); }
    }
  });

  test('Ahorro keeps the canonical summary order and distinguishes confirmed spending from checked items', async ({ page }, info) => {
    const t = createTranslator(language, resources), errors: string[] = [];
    const money = (cents: number) => new Intl.NumberFormat(LANGUAGES[language].locale, { style: 'currency', currency: 'EUR' }).format(cents / 100);
    page.on('pageerror', error => errors.push(error.message));
    const before = await begin(page, language, fiveRecipes, true);
    await page.getByTestId('tab-savings').click();
    const names = ['savings-heading', 'edit-budget', 'savings-comparison', 'savings-cta', 'savings-status'];
    const positions = await Promise.all(names.map(name => metrics(page.getByTestId(name))));
    for (let i = 1; i < positions.length; i++) expect(positions[i].top, names[i]).toBeGreaterThanOrEqual(positions[i - 1].bottom - 1);
    await expect(page.getByTestId('savings-budget-summary')).toContainText(money(6000));
    await expect(page.getByTestId('actual-spend-total')).toHaveText(money(1234));
    await expect(page.getByTestId('edit-budget')).toHaveAccessibleDescription(new RegExp(money(1234).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    await expect(page.getByTestId('known-total')).toHaveText(t('secondary.totalPending'));
    await expect(page.getByTestId('spent-total')).toHaveText(t('secondary.noEnteredPrice'));
    await expect(page.getByTestId('savings-comparison')).toContainText(t('visualSecondary.noVerifiedPrices'));
    await capture(page, info, `${language}-savings-first-view-recorded`);
    await fits(page, page.getByTestId('edit-budget')); await page.getByTestId('edit-budget').click();
    const sheet = page.getByTestId('app-sheet'); await expect(sheet).toBeVisible();
    await expect(sheet.getByRole('textbox', { name: t('app.fieldBudget'), exact: true })).toBeVisible();
    await sheet.getByRole('button', { name: t('common.close'), exact: true }).click();
    expect(await snapshot(page)).toEqual(before);
    for (const id of ['savings-cta', 'open-budget-page', 'open-history', 'open-stores', 'open-price-pilot', 'open-comparisons']) await fits(page, page.getByTestId(id));
    await capture(page, info, `${language}-savings-tools`);
    expect(await snapshot(page)).toEqual(before);
    await page.getByTestId('savings-cta').click(); await page.getByTestId('shopping-item').first().getByRole('checkbox').click();
    // Checkbox activation starts an asynchronous durable write. Observe the
    // exact persisted change before taking the snapshot used by reload checks.
    const expectedShopping = JSON.parse(before[keys.shopping]!);
    expectedShopping.state.lists[0].items.find((item: { id: string }) => item.id === 'qa-tomatoes').checked = true;
    await expect.poll(async () => JSON.parse((await snapshot(page))[keys.shopping]!)).toEqual(expectedShopping);
    const after = await snapshot(page); unchangedExcept(before, after, keys.shopping);
    await page.getByTestId('tab-savings').click();
    await expect(page.getByTestId('actual-spend-total')).toHaveText(money(1234));
    await expect(page.getByTestId('known-total')).toHaveText(t('secondary.totalPending'));
    expect(await snapshot(page)).toEqual(after);
    await page.reload(); await page.getByTestId('tab-savings').click();
    await expect(page.getByTestId('actual-spend-total')).toHaveText(money(1234));
    expect(await snapshot(page)).toEqual(after); expect(errors).toEqual([]);
    await info.attach('secondary-visual-order-and-data', { body: Buffer.from(JSON.stringify({ language, project: info.project.name,
      order: names, positions, businessDocumentsPreserved: 7, confirmedExpenseCents: 1234, budgetCents: 6000,
      fixturePrices: 'all-null', explicitQAFixture: true, physicalIPhone: false })), contentType: 'application/json' });
  });
});
