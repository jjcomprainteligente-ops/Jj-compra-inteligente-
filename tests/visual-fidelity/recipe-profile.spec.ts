/// <reference types="node" />
import { expect, test, type Locator, type Page, type TestInfo } from '@playwright/test';
import { RECIPES } from '../../src/data/recipes';
import { recipeMessages } from '../../src/i18n/catalogs/recipes';
import { v3RecipeMessages } from '../../src/i18n/catalogs/recipesV3';
import { createTranslator } from '../../src/i18n/core';
import { resources } from '../../src/i18n/resources';
import { LANGUAGES, type Language } from '../../src/i18n/types';

const keys = Object.fromEntries(['shopping', 'menus', 'preferences', 'local-settings', 'expenses', 'comparisons', 'price-observations']
  .map(name => [name, `jjcompraintelwgiemt.${name}.v1`]));
const storageKeys = Object.values(keys);
type Snapshot = Record<string, string | null>;
const snapshot = (page: Page): Promise<Snapshot> => page.evaluate(names => Object.fromEntries(names.map(name => [name, localStorage.getItem(name)])), storageKeys);
const recipeIds = ['JJ-E03-001', 'arroz-verduras', 'JJ-E03-004', 'tortilla-ensalada', 'pasta-tomate'];

// Only explicit, isolated QA documents. Catalogue recipes are public culinary
// sources; these local lists, expenses and observations are never runtime seeds.
function fixtures(language: Language): Snapshot {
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
    [keys.menus]: JSON.stringify({ version: 1, plan: { servings: 2, recipeIds } }),
    [keys.preferences]: JSON.stringify({ version: 1, language, welcomeCompleted: true }),
    [keys['local-settings']]: JSON.stringify({ version: 1, preferences: { favoriteStores: ['hiperdino'], inAppReminders: true } }),
    [keys.expenses]: JSON.stringify({ version: 1, data: { expenses: [{ id: 'qa-expense', amountCents: 1234,
      date: '2026-11-24', store: 'Comercio ficticio QA', note: 'Registro ficticio aislado',
      listId: 'qa-visual', listName: 'Mi compra semanal · QA', source: 'user-confirmed' }] } }),
    [keys.comparisons]: JSON.stringify({ version: 1, comparisons: [{ id: 'qa-comparison', name: 'Comparación ficticia QA', offers: [] }] }),
    [keys['price-observations']]: JSON.stringify({ version: 1, observations: [{ id: 'qa-observation', product: 'Producto ficticio QA',
      brand: 'Marca ficticia QA', format: 'Bolsa', quality: 'Calidad de prueba', store: 'Comercio ficticio QA',
      quantityMilli: 1000, unit: 'kg', priceCents: 250, observedOn: '2026-11-24', sourceKind: 'manual',
      sourceReference: 'Observación ficticia aislada de QA', url: null }] }),
  };
}
async function begin(page: Page, language: Language) {
  await page.goto(process.env.JJ_VISUAL_SHARE_URL ?? '/');
  await expect(page.getByTestId('welcome-title')).toBeVisible();
  expect(Object.values(await snapshot(page))).toEqual(Array(7).fill(null));
  const data = fixtures(language);
  await page.evaluate(entries => { for (const [key, raw] of Object.entries(entries)) if (raw !== null) localStorage.setItem(key, raw); }, data);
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
      const outside = (rect: DOMRect) => rect.width > 0 && rect.height > 0 &&
        (rect.left < box.left - 1 || rect.right > box.right + 1 || rect.top < box.top - 1 || rect.bottom > box.bottom + 1);
      if (!Array.from(range.getClientRects()).some(outside)) continue;
      // WebKit can include collapsed end-of-line whitespace beyond a text box.
      // Keep the 1px bound strict for visible glyphs; an invisible space is not
      // clipped text and must not hide a genuine overflowing letter.
      let clipped = false;
      for (let index = 0; index < node.textContent.length && !clipped; index++) {
        if (!node.textContent[index].trim()) continue;
        const glyph = document.createRange(); glyph.setStart(node, index); glyph.setEnd(node, index + 1);
        clipped = Array.from(glyph.getClientRects()).some(outside);
      }
      if (clipped) clipping.push(node.textContent);
    }
    return { top: box.top, bottom: box.bottom, left: box.left, right: box.right, width: box.width, height: box.height, clipping };
  });
}
async function fits(page: Page, locator: Locator, touch = true) {
  await locator.scrollIntoViewIfNeeded();
  const box = await metrics(locator);
  if (touch) { expect(box.width).toBeGreaterThanOrEqual(44); expect(box.height).toBeGreaterThanOrEqual(44); }
  expect(box.left).toBeGreaterThanOrEqual(-1); expect(box.right).toBeLessThanOrEqual(page.viewportSize()!.width + 1);
  expect(box.clipping).toEqual([]);
  return box;
}
async function capture(page: Page, info: TestInfo, name: string) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const file = info.outputPath(name + '.png');
  await page.screenshot({ path: file, fullPage: false });
  await info.attach(name, { path: file, contentType: 'image/png' });
}

// Independent display oracle: public source/catalogue records plus fixed expected
// quantities for 1, 2 and 12 people. Never call scaleRecipe/localizedRecipe here.
const quantityOracle: Record<string, Record<number, number[]>> = {
  'JJ-E03-001': {
    1: [41667, 25000, 1000, 7500, 667, 167],
    2: [83333, 50000, 1000, 15000, 1333, 333],
    12: [500000, 300000, 2000, 90000, 8000, 2000],
  },
  'arroz-verduras': {
    1: [80000, 100000, 75000, 50000, 10000, 200000],
    2: [160000, 200000, 150000, 100000, 20000, 400000],
    12: [960000, 1200000, 900000, 600000, 120000, 2400000],
  },
};
function recipeOracle(id: string, language: Language) {
  const source = RECIPES.find(recipe => recipe.id === id)!;
  const v3 = id.startsWith('JJ-'), prefix = v3 ? `recipesV83.${id}` : `recipes.${id}`;
  const catalog: Record<string, string> = v3 ? v3RecipeMessages[language] : recipeMessages[language];
  const legacyIngredients = ['rice', 'courgette', 'carrot', 'onion', 'oliveOil', 'water'];
  return { source, title: catalog[prefix + '.title'],
    names: source.ingredients.map((_, index) => catalog[v3 ? `${prefix}.ingredient.${index}` : `recipes.ingredient.${legacyIngredients[index]}`]),
    notes: source.ingredients.map((ingredient, index) => ingredient.note ? catalog[v3 ? `${prefix}.ingredientNote.${index}` : 'recipes.note.water'] : ''),
    steps: source.steps.map((_, index) => catalog[`${prefix}.step.${index}`]),
    allergen: catalog[prefix + '.allergen'],
    unmeasured: source.unmeasuredIngredients?.map((ingredient, index) => ({ name: catalog[`${prefix}.unmeasured.${index}`],
      note: ingredient.note ? catalog[`${prefix}.unmeasuredNote.${index}`] : '' })) ?? [],
    editorial: source.editorialNotes?.map((_, index) => catalog[`${prefix}.editorial.${index}`]) ?? [],
  };
}
async function assertIngredients(page: Page, id: string, language: Language, servings: number) {
  const expected = recipeOracle(id, language), t = createTranslator(language, resources);
  const section = page.getByTestId('recipe-detail-ingredients');
  const quantities = quantityOracle[id]?.[servings];
  for (const [index, name] of expected.names.entries()) {
    const row = section.getByText(name, { exact: true }).locator('..');
    await expect(row).toHaveCount(1);
    if (quantities) {
      const quantity = new Intl.NumberFormat(LANGUAGES[language].locale, { maximumFractionDigits: 3, useGrouping: false }).format(quantities[index] / 1000);
      await expect(row).toContainText(`${quantity} ${expected.source.ingredients[index].unit === 'ud' ? t('common.unit.ud') : expected.source.ingredients[index].unit}`);
    }
    if (expected.notes[index]) await expect(row).toContainText(expected.notes[index]);
  }
  const roundingCount = id === 'JJ-E03-001' && servings !== 12 ? 4 : 0;
  if (quantities) await expect(section.getByText(t('menus.roundNoteLong'), { exact: true })).toHaveCount(roundingCount);
  await expect(section.getByTestId('recipe-unmeasured-ingredient')).toHaveCount(expected.unmeasured.length);
  for (const ingredient of expected.unmeasured) {
    const row = section.getByTestId('recipe-unmeasured-ingredient').filter({ hasText: ingredient.name });
    await expect(row).toContainText(t('catalogV83Ui.toTaste'));
    if (ingredient.note) await expect(row).toContainText(ingredient.note);
  }
}
async function assertSafety(page: Page, id: string, language: Language) {
  const expected = recipeOracle(id, language);
  for (const step of expected.steps) await expect(page.getByTestId('recipe-detail-steps')).toContainText(step);
  await expect(page.getByTestId('recipe-detail-safety')).toContainText(expected.allergen);
  for (const note of expected.editorial) await expect(page.getByTestId('recipe-editorial-notes')).toContainText(note);
}
async function openRecipe(page: Page, id: string, language: Language) {
  const t = createTranslator(language, resources), expected = recipeOracle(id, language);
  await page.getByTestId('tab-menus').click();
  await page.getByTestId('menus-plan-recipes').getByRole('button', { name: t('menus.recipeA11y', { title: expected.title }), exact: true }).click();
  await expect(page.getByTestId('recipe-detail-summary')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}

for (const language of ['es', 'en', 'de', 'fr'] as const) test.describe(language, () => {
  test.use({ locale: LANGUAGES[language].locale });
  for (const id of ['JJ-E03-001', 'arroz-verduras']) test(`${id} leads with servings and every ingredient before its complete photo and preserves local review`, async ({ page }, info) => {
    const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
    const before = await begin(page, language), expected = recipeOracle(id, language), t = createTranslator(language, resources);
    await openRecipe(page, id, language);
    const panel = page.getByTestId('menu-sheet');
    const names = ['recipe-detail-summary', 'recipe-detail-servings', 'recipe-detail-ingredients',
      ...(id === 'JJ-E03-001' ? ['recipe-detail-photo'] : []), 'recipe-detail-steps', 'recipe-detail-safety'];
    const positions = await Promise.all(names.map(name => metrics(page.getByTestId(name))));
    for (let index = 1; index < positions.length; index++) expect(positions[index].top, names[index]).toBeGreaterThanOrEqual(positions[index - 1].bottom - 1);
    const firstIngredient = await metrics(page.getByTestId('recipe-detail-ingredients').getByText(expected.names[0], { exact: true }));
    expect(firstIngredient.top).toBeLessThan(535);
    await expect(page.getByTestId('recipe-servings')).toHaveText('2');
    await expect(page.getByTestId('recipe-detail-summary')).toContainText(String(expected.source.minutes));
    await capture(page, info, `${language}-${id}-first-view`);
    await fits(page, page.getByTestId('recipe-detail-summary'), false);
    await fits(page, page.getByTestId('recipe-detail-servings'), false);
    const decrease = panel.getByRole('button', { name: t('flow.reduceServings'), exact: true });
    const increase = panel.getByRole('button', { name: t('flow.increaseServings'), exact: true });
    await fits(page, decrease); await fits(page, increase);
    const review = panel.getByRole('button', { name: t('menus.reviewRecipe'), exact: true });
    await fits(page, review); await expect(review.locator('svg')).toHaveCount(0);
    await assertIngredients(page, id, language, 2); await assertSafety(page, id, language);
    if (id === 'JJ-E03-001') {
      const photo = page.getByTestId('recipe-photo-image-detail-' + id);
      await photo.scrollIntoViewIfNeeded();
      await expect(photo).toHaveAccessibleName(t('recipePhotos.imageAlt', { title: expected.title }));
      await expect.poll(() => photo.locator('img').evaluateAll(elements => elements.some(element => (element as HTMLImageElement).complete && (element as HTMLImageElement).naturalWidth > 0 && (element as HTMLImageElement).naturalHeight > 0))).toBe(true);
      const image = await photo.evaluate(element => ({
        // RN Web paints its image on a descendant background; the hidden img
        // retains the actual decoded resource dimensions.
        fits: [element, ...Array.from(element.querySelectorAll('*'))].map(node => ({
          background: getComputedStyle(node).backgroundSize, object: getComputedStyle(node).objectFit })),
        natural: Array.from(element.querySelectorAll('img')).map(image => [image.naturalWidth, image.naturalHeight]),
      }));
      expect(image.fits.some(fit => fit.background === 'contain' || fit.object === 'contain')).toBe(true);
      expect(image.natural).toContainEqual([960, 640]);
      await expect(page.getByTestId('recipe-photo-fallback-detail-' + id)).toHaveCount(0);
      await capture(page, info, `${language}-${id}-complete-photo`);
    } else await expect(page.getByTestId('recipe-detail-photo')).toHaveCount(0);
    await page.getByTestId('recipe-detail-safety').scrollIntoViewIfNeeded();
    await capture(page, info, `${language}-${id}-steps-and-safety`);
    await decrease.click(); await expect(page.getByTestId('recipe-servings')).toHaveText('1'); await expect(decrease).toBeDisabled();
    await assertIngredients(page, id, language, 1);
    for (let count = 2; count <= 12; count++) { await increase.click(); await expect(page.getByTestId('recipe-servings')).toHaveText(String(count)); }
    await expect(increase).toBeDisabled(); await assertIngredients(page, id, language, 12);
    expect(await snapshot(page)).toEqual(before);
    await review.click(); await expect(panel.getByTestId('confirm-ingredients')).toBeVisible();
    expect(await snapshot(page)).toEqual(before);
    await panel.getByRole('button', { name: t('menus.cancelProposal'), exact: true }).click();
    await panel.getByRole('button', { name: t('menus.continueReview'), exact: true }).click();
    await expect(panel.getByTestId('confirm-ingredients')).toBeVisible();
    await panel.getByTestId('flow-back').click();
    await panel.getByRole('button', { name: t('menus.cancelWithoutAdd'), exact: true }).click();
    await expect(panel).toHaveCount(0); expect(await snapshot(page)).toEqual(before);
    // The V3 scene also covers a declared, unmeasured ingredient and its note.
    if (id === 'JJ-E03-001') {
      await openRecipe(page, 'JJ-E03-004', language); await assertIngredients(page, 'JJ-E03-004', language, 2);
      await assertSafety(page, 'JJ-E03-004', language); await panel.getByTestId('flow-back').click();
      await expect(page.getByTestId('menus-plan-recipes')).toBeVisible();
    }
    await openRecipe(page, id, language); await panel.getByTestId('flow-back').click();
    await expect(page.getByTestId('menus-plan-recipes')).toBeVisible();
    await openRecipe(page, id, language);
    const destination = ({ es: 'home', en: 'list', de: 'savings', fr: 'menus' } as const)[language];
    await panel.getByTestId('flow-tab-' + destination).click();
    await expect(panel).toHaveCount(0); await expect(page.getByTestId('tab-' + destination)).toHaveAttribute('aria-selected', 'true');
    expect(await snapshot(page)).toEqual(before);
    await page.reload(); await expect(page.getByTestId('tab-home')).toBeVisible();
    expect(await snapshot(page)).toEqual(before); expect(errors).toEqual([]);
    await info.attach('recipe-order-and-documents', { body: Buffer.from(JSON.stringify({ language, project: info.project.name,
      id, names, positions, firstIngredient, businessDocumentsPreserved: 7, explicitQAFixture: true, physicalIPhone: false })), contentType: 'application/json' });
  });

  test('Perfil leads with five local actions, describes real sources and preserves seven documents through language and back navigation', async ({ page }, info) => {
    const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
    const before = await begin(page, language), t = createTranslator(language, resources);
    const money = new Intl.NumberFormat(LANGUAGES[language].locale, { style: 'currency', currency: 'EUR' }).format(60);
    await page.getByTestId('tab-savings').click(); await page.getByTestId('open-profile').click();
    const primary = page.getByTestId('profile-primary-actions'), family = page.getByTestId('profile-family');
    const preferences = page.getByTestId('profile-preferences');
    const rows = primary.getByRole('button'); await expect(rows).toHaveCount(5);
    const labels = ['visualSecondary.localMode', 'visualSecondary.myHousehold', 'secondary.weeklyBudget', 'shell.stores', 'secondary.privacy'];
    const subtitles = [t('visualSecondary.noAccountOrSync'), t('visualSecondary.householdSubtitle'), `${money} · Mi compra semanal · QA`, t('shell.storesHelp'), t('privacy.profileSubtitle')];
    const positions = await Promise.all(Array.from({ length: 5 }, (_, index) => metrics(rows.nth(index))));
    for (let index = 0; index < labels.length; index++) {
      await expect(rows.nth(index)).toHaveAccessibleName(t(labels[index]));
      await expect(rows.nth(index)).toHaveAccessibleDescription(subtitles[index]);
      await expect(rows.nth(index)).toHaveAttribute('aria-describedby', /\S+/);
      if (index) expect(positions[index].top).toBeGreaterThanOrEqual(positions[index - 1].bottom);
    }
    const sections = await Promise.all([primary, family, preferences, page.getByTestId('profile-summary')].map(metrics));
    for (let index = 1; index < sections.length; index++) expect(sections[index].top).toBeGreaterThanOrEqual(sections[index - 1].bottom - 1);
    const tabs = await page.getByRole('tablist').boundingBox(); expect(tabs).not.toBeNull();
    expect(positions[4].bottom).toBeLessThanOrEqual(tabs!.y + 1);
    await expect(family).toContainText(t('visualSecondary.comingLater'));
    await expect(page.getByTestId('language-settings')).toHaveAccessibleDescription(`${LANGUAGES[language].name} · ${t('common.manualSource')}`);
    await capture(page, info, `${language}-profile-first-view`);
    for (const row of await rows.all()) await fits(page, row);
    for (const row of await preferences.getByRole('button').all()) await fits(page, row);
    await expect(page.getByTestId('profile-summary')).toContainText(t('secondary.productCountMany', { count: 4 }));
    await capture(page, info, `${language}-profile-preferences`);
    expect(await snapshot(page)).toEqual(before);
    for (const [label, title, body] of [
      ['visualSecondary.localMode', 'secondary.localLists', 'secondary.localNotice'],
      ['visualSecondary.myHousehold', 'secondary.sharePermissionTitle', 'secondary.sharePermissionInfo'],
    ]) {
      await primary.getByRole('button', { name: t(label), exact: true }).click();
      const sheet = page.getByTestId('app-sheet'); await expect(sheet).toContainText(t(title)); await expect(sheet).toContainText(t(body));
      await sheet.getByRole('button', { name: t('common.close'), exact: true }).click();
      expect(await snapshot(page)).toEqual(before);
    }
    for (const [id, title] of [['profile-budget', 'shell.budget'], ['profile-stores', 'shell.stores'], ['profile-notifications', 'shell.notifications']]) {
      await page.getByTestId(id).click(); await expect(page.getByTestId('screen-title')).toHaveText(t(title));
      expect(await snapshot(page)).toEqual(before); await page.getByTestId('open-profile').click();
    }
    await page.getByTestId('profile-privacy').click(); await expect(page.getByTestId('privacy-screen')).toBeVisible();
    await page.getByTestId('privacy-delete-shopping').click();
    const deletion = page.getByTestId('privacy-delete-dialog'); await expect(deletion).toBeVisible();
    await deletion.getByTestId('privacy-delete-review-next').click();
    await expect(deletion.getByTestId('privacy-delete-confirm')).toBeDisabled();
    await deletion.getByTestId('privacy-delete-cancel').click(); await expect(deletion).toHaveCount(0);
    expect(await snapshot(page)).toEqual(before);
    await page.getByTestId('subpage-back').click(); await expect(primary).toBeVisible();
    await page.getByTestId('profile-back').click(); await expect(page.getByTestId('tab-savings')).toHaveAttribute('aria-selected', 'true');
    expect(await snapshot(page)).toEqual(before);
    await page.getByTestId('open-profile').click(); await page.getByTestId('language-settings').click();
    const nextLanguage = language === 'en' ? 'de' : 'en';
    await page.getByTestId('language-' + nextLanguage).click();
    await expect.poll(async () => JSON.parse((await snapshot(page))[keys.preferences]!)).toEqual({ version: 1, language: nextLanguage, welcomeCompleted: true });
    await expect(page.locator('html')).toHaveAttribute('lang', nextLanguage);
    const afterLanguage = await snapshot(page); unchangedExcept(before, afterLanguage, keys.preferences);
    await page.getByTestId('language-back').click(); await expect(primary).toBeVisible();
    await page.getByTestId('profile-back').click(); await expect(page.getByTestId('tab-savings')).toHaveAttribute('aria-selected', 'true');
    await page.reload(); await page.getByTestId('tab-list').click();
    const nextT = createTranslator(nextLanguage, resources), firstItem = page.getByTestId('shopping-item').first();
    await firstItem.getByRole('button').first().click();
    await page.getByRole('textbox', { name: nextT('app.fieldQuantity'), exact: true }).fill('600');
    await page.getByTestId('save-item').click();
    const expectedShopping = JSON.parse(before[keys.shopping]!); expectedShopping.state.lists[0].items[0].quantityMilli = 600000;
    await expect.poll(async () => JSON.parse((await snapshot(page))[keys.shopping]!)).toEqual(expectedShopping);
    await firstItem.getByRole('checkbox').click(); expectedShopping.state.lists[0].items[0].checked = true;
    await expect.poll(async () => JSON.parse((await snapshot(page))[keys.shopping]!)).toEqual(expectedShopping);
    const afterShopping = await snapshot(page); unchangedExcept(afterLanguage, afterShopping, keys.shopping);
    await page.getByTestId('open-profile').click(); await expect(primary).toBeVisible();
    await page.getByTestId('profile-back').click(); await expect(page.getByTestId('tab-list')).toHaveAttribute('aria-selected', 'true');
    expect(await snapshot(page)).toEqual(afterShopping);
    await page.reload(); await page.getByTestId('tab-list').click();
    await expect(firstItem.getByRole('checkbox')).toHaveAttribute('aria-checked', 'true');
    await expect(firstItem).toContainText('600 g'); expect(await snapshot(page)).toEqual(afterShopping); expect(errors).toEqual([]);
    await info.attach('profile-order-and-documents', { body: Buffer.from(JSON.stringify({ language, project: info.project.name,
      labels, positions, coreActions: 5, businessDocumentsPreserved: 7, explicitQAFixture: true, physicalIPhone: false })), contentType: 'application/json' });
  });
});
