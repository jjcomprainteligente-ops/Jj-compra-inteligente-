/// <reference types="node" />
import { expect, test, type Locator, type Page, type TestInfo } from '@playwright/test';
import { createTranslator } from '../../src/i18n/core';
import { resources } from '../../src/i18n/resources';
import { LANGUAGES, type Language } from '../../src/i18n/types';

const keys = ['shopping.v1', 'menus.v1', 'preferences.v1', 'local-settings.v1', 'expenses.v1', 'comparisons.v1', 'price-observations.v1']
  .map(suffix => 'jjcompraintelwgiemt.' + suffix);
const shoppingKey = keys[0], preferenceKey = keys[2];
const fixture = { version: 1, state: { activeListId: 'qa-visual', lists: [{
  id: 'qa-visual', name: 'Mi compra semanal · QA', budgetCents: 6000,
  // Explicit QA data mirrors the reference's density without inventing prices.
  items: [
    { id: 'qa-tomatoes', name: 'tomates', quantityMilli: 500000, unit: 'g', category: 'Fruta y verdura', checked: false },
    { id: 'qa-bananas', name: 'plátanos', quantityMilli: 6000, unit: 'ud', category: 'Fruta y verdura', checked: true },
    { id: 'qa-rice', name: 'arroz redondo', quantityMilli: 1000, unit: 'kg', category: 'Despensa', checked: false },
    { id: 'qa-oil', name: 'aceite de oliva', quantityMilli: 1000, unit: 'L', category: 'Despensa', checked: false },
  ].map(item => ({ ...item, note: '', unitPriceCents: null, priceKind: null })),
}] } };
const snapshot = (page: Page) => page.evaluate(names => Object.fromEntries(names.map(name => [name, localStorage.getItem(name)])), keys);
async function begin(page: Page, language: Language) {
  // A share URL can contain a temporary credential: never attach or print it.
  await page.goto(process.env.JJ_VISUAL_SHARE_URL ?? '/');
  await expect(page.getByTestId('welcome-title')).toBeVisible();
  expect(Object.values(await snapshot(page))).toEqual(Array(7).fill(null));
  // Seed once, then reload. Mutations/reloads must not silently restore the fixture.
  await page.evaluate(({ fixture, language, shoppingKey, preferenceKey }) => {
    localStorage.setItem(shoppingKey, JSON.stringify(fixture));
    localStorage.setItem(preferenceKey, JSON.stringify({ version: 1, language, welcomeCompleted: true }));
  }, { fixture, language, shoppingKey, preferenceKey });
  await page.reload();
  await expect(page.getByTestId('tab-home')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', language);
  await page.evaluate(() => document.fonts.ready);
  return snapshot(page);
}
async function metrics(locator: Locator) {
  return locator.evaluate(element => {
    const box = element.getBoundingClientRect();
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const clipping: string[] = []; let node: Node | null;
    while ((node = walker.nextNode())) {
      if (!node.textContent?.trim()) continue;
      const range = document.createRange(); range.selectNodeContents(node);
      for (const rect of range.getClientRects()) if (rect.width > 0 && rect.height > 0 &&
        (rect.left < box.left - 1 || rect.right > box.right + 1 || rect.top < box.top - 1 || rect.bottom > box.bottom + 1)) clipping.push(node.textContent);
    }
    return { top: box.top, bottom: box.bottom, left: box.left, right: box.right,
      width: box.width, height: box.height, clipping };
  });
}
async function fits(page: Page, target: Locator) {
  await target.scrollIntoViewIfNeeded();
  const box = await metrics(target);
  expect(box.width).toBeGreaterThanOrEqual(44); expect(box.height).toBeGreaterThanOrEqual(44);
  expect(box.left).toBeGreaterThanOrEqual(-1); expect(box.right).toBeLessThanOrEqual(page.viewportSize()!.width + 1);
  expect(box.clipping).toEqual([]); return box;
}
async function capture(page: Page, info: TestInfo, name: string) {
  const file = info.outputPath(name + '.png');
  await page.screenshot({ path: file, fullPage: true });
  await info.attach(name, { path: file, contentType: 'image/png' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
}
for (const language of ['es', 'en', 'de', 'fr'] as const) test.describe(language, () => {
  test.use({ locale: LANGUAGES[language].locale });
  test('Inicio keeps the approved reading order and secondary planning remains reachable without writes', async ({ page }, info) => {
    const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
    const before = await begin(page, language);
    const t = createTranslator(language, resources);
    await expect(page.getByTestId('home-actual-spend')).toHaveText(`${t('visualSecondary.actualSpending')} ${t('visualSecondary.notRecorded')}`);
    const sourceCommit = process.env.JJ_VISUAL_SOURCE_SHA;
    if (sourceCommit) expect(sourceCommit).toMatch(/^[a-f0-9]{40}$/);
    const names = ['open-search', 'home-categories', 'home-budget', 'main-cta', 'home-ideas', 'home-planning'];
    const positions = await Promise.all(names.map(name => metrics(page.getByTestId(name))));
    for (let i = 1; i < positions.length; i++) expect(positions[i].top, names[i]).toBeGreaterThanOrEqual(positions[i - 1].bottom - 1);
    await capture(page, info, `${language}-home-first-view`);
    await fits(page, page.getByTestId('main-cta'));
    const recipes = await fits(page, page.getByTestId('start-with-recipes'));
    const budget = await fits(page, page.getByTestId('start-with-budget'));
    expect(Math.abs(recipes.height - budget.height)).toBeLessThanOrEqual(1);
    await capture(page, info, `${language}-home-planning`);
    expect(await snapshot(page)).toEqual(before); expect(errors).toEqual([]);
    await info.attach('visual-reading-order', { body: Buffer.from(JSON.stringify({ language, project: info.project.name,
      sourceCommit: sourceCommit ?? null, order: names, positions, explicitQAFixture: true, physicalIPhone: false, businessDocumentsPreserved: 7 }, null, 2)), contentType: 'application/json' });
  });
  test('Mi compra leads with products and preserves edit, check, rename and reload behavior', async ({ page }, info) => {
    const t = createTranslator(language, resources), errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    const before = await begin(page, language);
    await page.getByTestId('tab-list').click();
    const rows = page.getByTestId('shopping-item'); await expect(rows).toHaveCount(4);
    const selector = page.getByRole('button', { name: t('app.chooseList'), exact: true });
    await expect(selector).toHaveAccessibleDescription(`Mi compra semanal · QA ${t('app.listCount', { count: 4 })}`);
    const first = await rows.first().boundingBox(); expect(first!.y).toBeLessThan(320);
    await capture(page, info, `${language}-list-first-view`);
    for (let i = 0; i < 4; i++) {
      const row = rows.nth(i); await fits(page, row.getByRole('checkbox'));
      await fits(page, row.getByRole('button').first());
      await fits(page, row.getByRole('button').last());
    }
    // Row edit is the first button; deletion stays separately labelled.
    const edit = rows.first().getByRole('button').first();
    await expect(edit).toHaveAccessibleDescription(`500 g · ${t('app.noPrice')}`);
    await fits(page, edit); await edit.click();
    await expect(page.getByTestId('app-sheet')).toBeVisible();
    const name = page.getByRole('textbox', { name: t('app.fieldItemName'), exact: true }); await expect(name).toBeVisible(); await name.fill('tomates QA editados');
    await page.getByTestId('save-item').click();
    await expect(rows.first()).toContainText('tomates QA editados');
    await rows.first().getByRole('checkbox').click();
    await expect(rows.first().getByRole('checkbox')).toHaveAttribute('aria-checked', 'true');
    await page.getByRole('button', { name: t('app.renameList'), exact: true }).click();
    await page.getByRole('textbox', { name: t('app.fieldListName'), exact: true }).fill('Lista QA revisada'); await page.getByTestId('save-list').click();
    await expect(page.getByRole('button', { name: t('app.chooseList'), exact: true })).toContainText('Lista QA revisada');
    const after = await snapshot(page);
    for (const key of keys.filter(key => key !== shoppingKey)) expect(after[key], key).toBe(before[key]);
    const stored = JSON.parse(after[shoppingKey]!); expect(stored.state.lists).toHaveLength(1);
    expect(stored.state.lists[0]).toMatchObject({ name: 'Lista QA revisada', budgetCents: 6000 });
    expect(stored.state.lists[0].items).toHaveLength(4);
    expect(stored.state.lists[0].items[0]).toMatchObject({ name: 'tomates QA editados', checked: true, quantityMilli: 500000, unit: 'g', unitPriceCents: null });
    await page.reload(); await page.getByTestId('tab-list').click();
    await expect(rows.first()).toContainText('tomates QA editados');
    await expect(rows.first().getByRole('checkbox')).toHaveAttribute('aria-checked', 'true');
    expect(await snapshot(page)).toEqual(after); expect(errors).toEqual([]);
  });
});
