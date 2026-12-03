/// <reference types="node" />
import { expect, test, type Page, type TestInfo } from '@playwright/test';
import { createFormatters, createTranslator } from '../../src/i18n/core';
import { resources } from '../../src/i18n/resources';
import type { Language } from '../../src/i18n/types';

const prefix = 'jjcompraintelwgiemt.';
const stores = ['Comercio A ficticio QA', 'Comercio B ficticio QA'] as const;
type Probe = Window & { splitWrites: string[]; splitDepartures: string[][] };

function fixture(language: Language) {
  const observation = (id: string, store: string, product: string, quantityMilli: number,
    unit: string, priceCents: number) => ({
    id, store, product, quantityMilli, unit, priceCents, brand: 'Marca ficticia QA',
    format: 'Envase QA', quality: 'Prueba aislada QA', observedOn: '2026-12-01', sourceKind: 'manual',
    sourceReference: 'Observación sintética para pruebas, sin valor comercial', url: null,
  });
  const item = (id: string, name: string, quantityMilli: number, unit: string, checked = false) => ({
    id, name, quantityMilli, unit, category: 'Despensa', note: '', checked, unitPriceCents: null, priceKind: null,
  });
  const docs = {
    'shopping.v1': { version: 1, state: { activeListId: 'split-qa', lists: [{
      id: 'split-qa', name: 'Compra repartida QA', budgetCents: 6100,
      items: [item('rice-qa', 'Arroz QA', 750000, 'g'), item('milk-qa', 'Leche QA', 1000000, 'ml'),
        item('bread-qa', 'Pan comprado QA', 2000, 'ud', true)],
    }] } },
    'menus.v1': { version: 1, plan: { servings: 2, recipeIds: [
      'arroz-verduras', 'lentejas-casa', 'tortilla-ensalada', 'garbanzos-calabaza', 'pasta-tomate',
    ] } },
    'comparisons.v1': { version: 1, comparisons: [{ id: 'split-existing-qa', name: 'QA conservar', offers: [] }] },
    'price-observations.v1': { version: 1, observations: [
      observation('rice-a-qa', stores[0], 'Arroz QA', 500000, 'g', 250),
      observation('milk-a-qa', stores[0], 'Leche QA', 1000, 'L', 120),
      observation('rice-b-qa', stores[1], 'Arroz QA', 1000, 'kg', 400),
      observation('milk-b-qa', stores[1], 'Leche QA', 1000, 'L', 150),
    ] },
    'expenses.v1': { version: 1, data: { expenses: [{
      id: 'split-expense-qa', amountCents: 1234, date: '2026-12-01', store: stores[0],
      note: 'Gasto QA', listId: 'split-qa', listName: 'Compra repartida QA', source: 'user-confirmed',
    }] } },
    'local-settings.v1': { version: 1, preferences: { favoriteStores: ['mercadona'], inAppReminders: true } },
    'preferences.v1': { version: 1, language, welcomeCompleted: true },
  };
  return Object.fromEntries(Object.entries(docs).map(([key, data]) => [prefix + key, JSON.stringify(data, null, 2)]));
}

const snapshot = (page: Page) => page.evaluate(() => Object.fromEntries(Object.entries(localStorage)));

async function begin(page: Page, language: Language) {
  await page.clock.install({ time: new Date('2026-12-02T12:00:00.000Z') });
  try { await page.goto(process.env.JJ_BASKET_COMPARISON_SHARE_URL ?? '/'); }
  catch { throw new Error('Basket split navigation failed; protected URL omitted.'); }
  await expect(page.getByTestId('welcome-title')).toBeVisible();
  expect(await snapshot(page)).toEqual({});
  const before = fixture(language);
  await page.evaluate(seed => {
    for (const [key, value] of Object.entries(seed)) localStorage.setItem(key, value);
  }, before);
  await page.addInitScript(() => {
    const probe = window as unknown as Probe;
    probe.splitWrites = [];
    probe.splitDepartures = [];
    // Record the outbound command without opening a retailer or sending the QA list.
    window.open = (url, target, features) => {
      probe.splitDepartures.push([String(url), String(target), String(features)]);
      return null;
    };
    const { setItem, removeItem, clear } = Storage.prototype;
    Storage.prototype.setItem = function (key, value) {
      if (this === localStorage) probe.splitWrites.push(`setItem ${key}`);
      return setItem.call(this, key, value);
    };
    Storage.prototype.removeItem = function (key) {
      if (this === localStorage) probe.splitWrites.push(`removeItem ${key}`);
      return removeItem.call(this, key);
    };
    Storage.prototype.clear = function () {
      if (this === localStorage) probe.splitWrites.push('clear');
      return clear.call(this);
    };
  });
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', language);
  await expect(page.getByTestId('open-profile')).toBeVisible();
  const t = createTranslator(language, resources);
  await page.getByRole('tab', { name: t('app.tabSavings'), exact: true }).click();
  await page.getByTestId('open-price-pilot').click();
  await expect(page.getByTestId('basket-open')).toBeEnabled();
  await page.evaluate(() => document.fonts.ready);
  const errors: string[] = [], requests: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    if (/^https?:$/.test(new URL(request.url()).protocol)) requests.push(request.resourceType());
  });
  await page.context().setOffline(true);
  await page.getByTestId('basket-open').click();
  await expect(page.getByTestId('basket-binding-0')).toBeVisible();
  return { before, t, ...createFormatters(language), errors, requests };
}

async function check(page: Page, id: string) {
  const control = page.getByTestId(id);
  await control.click();
  await expect(control).toHaveAttribute('aria-checked', 'true');
}

async function review(page: Page, side: 0 | 1) {
  await page.getByTestId('basket-store').fill(stores[side]);
  await page.getByTestId(side === 0 ? 'basket-format-mercadona' : 'basket-format-lidl').click();
  await page.getByTestId('basket-channel-physical').click();
  await page.getByTestId('basket-postal').fill('38107');
  // Store A's minimum is met by the whole basket and not by this allocation. B leaves costs unknown.
  if (side === 0) {
    await page.getByTestId('basket-fees').fill('1');
    await page.getByTestId('basket-minimum').fill('3');
  }
  for (const line of [0, 1]) {
    await page.getByTestId(`basket-binding-${line}`).click();
    await page.getByTestId(`basket-observation-${side * 2 + line}`).click();
    await check(page, `basket-confirm-${line}`);
  }
  await check(page, 'basket-distinct');
  await page.getByTestId('basket-calculate').click();
  await expect(page.getByTestId('basket-result')).toBeVisible();
}

async function openSplit(page: Page) {
  await page.getByTestId('basket-compare').click();
  await expect(page.getByTestId('basket-comparison-result')).toBeVisible();
  const toggle = page.getByTestId('basket-split-open');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(page.getByTestId('basket-split-result')).toBeVisible();
  await expect(page.getByTestId('basket-split-close')).toHaveAttribute('aria-expanded', 'true');
}

async function closeSplit(page: Page) {
  await page.getByTestId('basket-split-close').click();
  await expect(page.getByTestId('basket-split-result')).toHaveCount(0);
  await expect(page.getByTestId('basket-split-open')).toHaveAttribute('aria-expanded', 'false');
}

async function capture(page: Page, info: TestInfo, id: string, name: string) {
  const anchor = page.getByTestId(id);
  await anchor.scrollIntoViewIfNeeded();
  await expect(anchor).toBeInViewport();
  const geometry = await anchor.evaluate(element => {
    const viewport = document.documentElement.clientWidth;
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const outside: string[] = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const value = node.textContent ?? '';
      for (let index = 0; index < value.length; index += 1) {
        if (/\s/.test(value[index])) continue;
        range.setStart(node, index);
        range.setEnd(node, index + 1);
        if ([...range.getClientRects()].some(rect => rect.left < -1 || rect.right > viewport + 1)) {
          outside.push(value);
          break;
        }
      }
    }
    return { horizontalOverflow: document.documentElement.scrollWidth > viewport, outside };
  });
  expect(geometry).toEqual({ horizontalOverflow: false, outside: [] });
  const path = info.outputPath(`${name}.png`);
  await page.screenshot({ path, animations: 'disabled' });
  await info.attach(name, { path, contentType: 'image/png' });
}

for (const language of ['es', 'en', 'de', 'fr'] as const satisfies readonly Language[]) {
  test(`${language} · split asks for reviewed equivalence and never records a purchase`, async ({ page }, info) => {
    const { before, t, formatMoney, formatNumber, errors, requests } = await begin(page, language);
    await review(page, 0);
    await page.getByTestId('basket-retain').click();
    await expect(page.getByTestId('basket-retained')).toBeVisible();
    await review(page, 1);
    await check(page, 'basket-stores-confirm');
    const result = page.getByTestId('basket-split-result');
    const coverage = page.getByTestId('basket-split-coverage');
    const subtotal = page.getByTestId('basket-split-subtotal');
    const expectedCoverage = (count: number) => t('basket.coverage', { priced: formatNumber(count), total: formatNumber(2) });
    const firstMilk = page.getByTestId('basket-split-first-line-1');
    const secondRice = page.getByTestId('basket-split-second-line-0');

    await openSplit(page);
    await expect(coverage).toContainText(expectedCoverage(0));
    await expect(subtotal).toHaveCount(0);
    await expect(secondRice).toHaveCount(0);
    await expect(result).toContainText(t('split.none'));
    await capture(page, info, 'basket-split-coverage', 'no-equivalence');
    await closeSplit(page);

    await check(page, 'basket-cross-confirm-0');
    await openSplit(page);
    await expect(coverage).toContainText(expectedCoverage(1));
    await expect(subtotal).toHaveCount(0);
    await expect(secondRice).toContainText('Arroz QA');
    await expect(firstMilk).toHaveCount(0);
    await expect(result).toContainText(t('split.incomplete'));
    await capture(page, info, 'basket-split-coverage', 'partial-coverage');
    await closeSplit(page);

    await check(page, 'basket-cross-confirm-1');
    await openSplit(page);
    await expect(coverage).toContainText(expectedCoverage(2));
    // Independent arithmetic: A milk costs 120¢ and B rice costs 400¢ before any fees.
    await expect(subtotal).toContainText(formatMoney(520));
    await expect(firstMilk).toContainText('Leche QA');
    await expect(firstMilk).toContainText(formatMoney(120));
    await expect(secondRice).toContainText('Arroz QA');
    await expect(page.getByTestId('basket-split-second-packs-0')).toHaveText(t('basket.packages', { count: formatNumber(1) }));
    await expect(page.getByTestId('basket-split-second-outlay-0')).toContainText(formatMoney(400));
    await expect(page.getByTestId('basket-split-second-consumed-0')).toContainText(formatMoney(300));
    await expect(page.getByTestId('basket-split-second-leftover-0')).toContainText(/250\s*g/);
    await expect(result).toContainText(t('basket.manualBadge'));
    await expect(result).toContainText(t('split.estimateOnly'));
    await expect(result).toContainText(t('storePilot.noCartTransfer'));
    await expect(page.getByTestId('basket-split-first-minimum-state')).toHaveText(t('split.minimumState.not-met'));
    await expect(page.getByTestId('basket-split-second-minimum-state')).toHaveText(t('split.minimumState.unknown'));
    const firstConditions = page.getByTestId('basket-split-first-note');
    const secondConditions = page.getByTestId('basket-split-second-note');
    await expect(firstConditions).toContainText(t('split.fees', { price: formatMoney(100) }));
    await expect(secondConditions).toContainText(t('split.fees', { price: t('basket.unknownPlaceholder') }));
    await expect(secondConditions).toContainText(t('split.promotionsUnknown'));
    await expect(secondConditions).toContainText(t('split.transportUnknown'));
    await expect(result).not.toContainText('Pan comprado QA');
    await expect(result.getByTestId('basket-payable')).toHaveCount(0);
    await capture(page, info, 'basket-split-coverage', 'complete-summary');
    await capture(page, info, 'basket-split-second-line-0', 'rice-packs-and-leftover');

    for (const id of ['basket-split-first-official-link', 'basket-split-second-official-link', 'basket-split-close']) {
      const box = await page.getByTestId(id).boundingBox();
      expect(box, `${id} must render`).not.toBeNull();
      expect(box!.width, `${id} width`).toBeGreaterThanOrEqual(44);
      expect(box!.height, `${id} height`).toBeGreaterThanOrEqual(44);
    }
    await page.getByTestId('basket-split-first-official-link').click();
    await page.getByTestId('basket-split-second-official-link').click();
    expect(await page.evaluate(() => (window as unknown as Probe).splitDepartures)).toEqual([
      ['https://www.mercadona.es/', '_blank', 'noopener,noreferrer'],
      ['https://www.lidl.es/c/descubre-nuevas-ofertas-cada-semana-folletos-lidl/s10087402', '_blank', 'noopener,noreferrer'],
    ]);

    await closeSplit(page);
    await page.getByTestId('basket-back').click();
    await page.getByTestId('basket-open').click();
    await expect(page.getByTestId('basket-binding-0')).toBeVisible();
    for (const id of ['basket-retained', 'basket-comparison-result', 'basket-split-result'])
      await expect(page.getByTestId(id)).toHaveCount(0);
    expect(await snapshot(page)).toEqual(before);
    expect(await page.evaluate(() => (window as unknown as Probe).splitWrites)).toEqual([]);
    expect(errors).toEqual([]);
    expect(requests).toEqual([]);
    await info.attach('split-order-and-documents', { body: JSON.stringify({ language, project: info.project.name,
      viewport: page.viewportSize(), coverageNumerators: [0, 1, 2], coverageDenominator: 2, completeGoodsSubtotalCents: 520,
      shoppingDocumentsPreserved: Object.keys(before).length, applicationWrites: 0, requestsWhileOffline: 0,
      retailerCommandsIntercepted: 2, nativeAppValidated: false }), contentType: 'application/json' });
  });
}
