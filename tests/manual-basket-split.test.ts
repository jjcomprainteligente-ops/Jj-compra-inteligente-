import { describe, expect, it } from 'vitest';
import type { BasketCandidate, BasketNeed, BasketQuoteRequest, BasketTarget } from '../src/domain/basketQuoteContracts';
import type { ManualBasketComparisonInput } from '../src/domain/manualBasketComparison';
import { planManualBasketSplit, type ManualBasketSplit } from '../src/domain/manualBasketSplit';

// Synthetic arithmetic for manually reviewed observations. No commercial prices.
const firstTarget: BasketTarget = {
  storeId: 'manual-store', formatId: 'hiperdino', channel: 'physical',
  postalCode: '38001', country: 'ES', island: 'tenerife',
};
const secondTarget: BasketTarget = { ...firstTarget, formatId: 'aldi' };
const rice: BasketNeed = { id: 'rice', productKey: 'rice.white', quantityMilli: 750, unit: 'kg' };
const beans: BasketNeed = { id: 'beans', productKey: 'beans.white', quantityMilli: 3000, unit: 'ud' };
const day = '2026-12-02';

function offer(target: BasketTarget, need: BasketNeed, overrides: Partial<BasketCandidate> = {}): BasketCandidate {
  return {
    id: 'offer-' + need.id, lineId: need.id, productKey: need.productKey, target,
    packQuantityMilli: need.id === 'rice' ? 500 : 2000, unit: need.unit,
    priceCents: need.id === 'rice' ? 200 : 101, observedOn: day,
    validFrom: null, validTo: null, equivalence: 'confirmed', condition: 'unconditional', ...overrides,
  };
}

function request(target: BasketTarget, offers: BasketCandidate[], overrides: Partial<BasketQuoteRequest> = {}): BasketQuoteRequest {
  return { version: 1, basis: 'manual', asOf: day, target, offers, lines: [rice, beans],
    costs: { additionalCents: null, minimumGoodsCents: null }, ...overrides };
}

function pair(
  first = request(firstTarget, [offer(firstTarget, rice)]),
  second = request(secondTarget, [offer(secondTarget, beans)]),
  confirmedLineIds: string[] = [],
): ManualBasketComparisonInput {
  return { first, second, confirmedLineIds, differentStoresConfirmed: true };
}

function planned(value: unknown): ManualBasketSplit {
  const result = planManualBasketSplit(value);
  if (result.status !== 'planned') throw new Error(`Expected planned result, got ${result.status}`);
  return result;
}

describe('compra repartida con observaciones manuales', () => {
  it('cubre el 100 % con dos observaciones complementarias confirmadas y separa consumo, caja y sobrantes', () => {
    const result = planned(pair());
    expect(result).toMatchObject({
      mode: 'split', currency: 'EUR', priceVerification: 'NOT_VERIFIED', asOf: day,
      coverage: { status: 'complete', numerator: 2, denominator: 2 }, goodsOutlayCents: 602,
      lines: [
        { status: 'assigned', side: 'first', line: { id: 'rice', packages: 2, baseUnit: 'g',
          purchasedBaseMilli: 1_000_000, leftoverBaseMilli: 250_000, goodsOutlayCents: 400,
          consumedCost: { numerator: '300', denominator: '1' } } },
        { status: 'assigned', side: 'second', line: { id: 'beans', packages: 2, baseUnit: 'ud',
          purchasedBaseMilli: 4000, leftoverBaseMilli: 1000, goodsOutlayCents: 202,
          consumedCost: { numerator: '303', denominator: '2' }, consumedCostCents: 152 } },
      ],
      stores: {
        first: { assignedLines: 1, knownGoodsSubtotalCents: 400, additionalCents: null, minimumGoodsCents: null, minimumState: 'unknown' },
        second: { assignedLines: 1, knownGoodsSubtotalCents: 202, minimumState: 'unknown' },
      },
    });
    expect(result).not.toHaveProperty('payableTotalCents');
    expect(result).not.toHaveProperty('differenceCents');
  });

  it('no publica suma completa al 50 % aunque haya un precio manual de cero legítimo', () => {
    const first = request(firstTarget, [offer(firstTarget, rice, { priceCents: 0 })], {
      costs: { additionalCents: 0, minimumGoodsCents: 200 },
    });
    const second = request(secondTarget, []);
    expect(planned(pair(first, second))).toMatchObject({
      mode: 'single-store', goodsOutlayCents: null, coverage: { status: 'partial', numerator: 1, denominator: 2 },
      lines: [{ status: 'assigned', side: 'first', line: { goodsOutlayCents: 0 } },
        { status: 'pending', id: 'beans', reason: 'no-eligible-offer' }],
      stores: { first: { additionalCents: 0, minimumState: 'pending-coverage' }, second: { assignedLines: 0, minimumState: 'unused' } },
    });
  });

  it('expresa cobertura de 0 % sin hacer pasar el cero interno por una cesta gratuita', () => {
    expect(planned(pair(request(firstTarget, []), request(secondTarget, [])))).toMatchObject({
      mode: 'none', goodsOutlayCents: null, coverage: { status: 'none', numerator: 0, denominator: 2 },
      lines: [{ status: 'pending', id: 'rice' }, { status: 'pending', id: 'beans' }],
    });
  });

  it('revisa equivalencia cruzada por ID, compara caja y señala un mínimo incumplido por el reparto', () => {
    const first = request(firstTarget, [
      offer(firstTarget, rice, { packQuantityMilli: 1000, priceCents: 300 }),
      offer(firstTarget, beans, { priceCents: 110 }),
    ], { costs: { additionalCents: 999, minimumGoodsCents: 200 } });
    const second = request(secondTarget, [
      offer(secondTarget, beans), offer(secondTarget, rice, { packQuantityMilli: 750, priceCents: 260 }),
    ], { lines: [beans, rice], costs: { additionalCents: 0, minimumGoodsCents: 500 } });
    const missingReview = planned(pair(first, second, ['rice']));
    expect(missingReview).toMatchObject({
      mode: 'single-store', goodsOutlayCents: null, coverage: { status: 'partial', numerator: 1, denominator: 2 },
      lines: [{ status: 'assigned', side: 'second', line: { id: 'rice' } },
        { status: 'pending', id: 'beans', reason: 'equivalence-unreviewed' }],
    });
    // Both lines go to B: 260 + 202. The first shop's rice consumed cost (225)
    // is lower, but its whole-pack cost is 300. Its hypothetical fee is unused.
    const result = planned(pair(first, second, ['beans', 'rice']));
    expect(result).toMatchObject({
      mode: 'single-store', goodsOutlayCents: 462,
      stores: {
        first: { assignedLines: 0, additionalCents: 999, minimumState: 'unused' },
        second: { assignedLines: 2, knownGoodsSubtotalCents: 462, minimumGoodsCents: 500, minimumState: 'not-met' },
      },
    });
  });

  it('usa menor sobrante para importes iguales y la primera tienda si ambas medidas empatan', () => {
    const first = request(firstTarget, [offer(firstTarget, rice), offer(firstTarget, beans)]);
    const second = request(secondTarget, [
      offer(secondTarget, rice, { priceCents: 400, packQuantityMilli: 750 }), offer(secondTarget, beans),
    ], { costs: { additionalCents: 0, minimumGoodsCents: 400 } });
    expect(planned(pair(first, second, ['rice', 'beans']))).toMatchObject({
      mode: 'split', goodsOutlayCents: 602,
      lines: [{ side: 'second', line: { id: 'rice', leftoverBaseMilli: 0 } },
        { side: 'first', line: { id: 'beans', leftoverBaseMilli: 1000 } }],
      stores: { second: { minimumState: 'met', knownGoodsSubtotalCents: 400 } },
    });
  });

  it.each<Partial<BasketCandidate>>([
    { equivalence: 'unreviewed' },
    { productKey: 'rice.different' },
    { target: { ...secondTarget, postalCode: '38600' } },
    { target: { ...secondTarget, channel: 'online' } },
    { observedOn: '2026-11-24' },
    { validTo: '2026-12-01' },
    { validFrom: '2026-12-03' },
    { condition: 'conditional' },
    { priceCents: null },
  ])('excluye ofertas no elegibles aunque tengan un importe aparente inferior: %j', patch => {
    const second = request(secondTarget, [
      offer(secondTarget, beans), offer(secondTarget, rice, { priceCents: 0, ...patch }),
    ]);
    expect(planned(pair(undefined, second, ['rice']))).toMatchObject({
      mode: 'split', goodsOutlayCents: 602,
      lines: [{ side: 'first', line: { id: 'rice' } }, { side: 'second', line: { id: 'beans' } }],
    });
  });

  it.each([
    [{ target: { ...secondTarget, postalCode: '38600' } }, 'postal-code'],
    [{ target: { ...secondTarget, channel: 'online' } }, 'channel'],
    [{ asOf: '2026-12-03' }, 'day'],
    [{ basis: 'test-fixture' }, 'basis'],
  ] satisfies [Partial<BasketQuoteRequest>, string][])('exige un alcance manual común: %j', (patch, reason) => {
    expect(planManualBasketSplit(pair(undefined, request(secondTarget, [], patch)))).toEqual({ status: 'invalid-input', reason });
  });

  it('rechaza la falta de confirmación de tiendas y un mismo identificador real bajo dos formatos', () => {
    const sameFirst = { ...firstTarget, storeId: 'same-branch' };
    const sameSecond = { ...secondTarget, storeId: 'same-branch' };
    for (const value of [
      { ...pair(), differentStoresConfirmed: false },
      pair(request(sameFirst, []), request(sameSecond, [])),
    ]) expect(planManualBasketSplit(value)).toEqual({ status: 'invalid-input', reason: 'stores-unreviewed' });
  });

  it('suma con precisión y rechaza el desbordamiento de dos subtotales seguros', () => {
    const first = request(firstTarget, [
      offer(firstTarget, rice, { packQuantityMilli: 750, priceCents: Number.MAX_SAFE_INTEGER }),
    ], { costs: { additionalCents: 1, minimumGoodsCents: 0 } });
    const free = request(secondTarget, [offer(secondTarget, beans, { priceCents: 0 })]);
    expect(planned(pair(first, free)).goodsOutlayCents).toBe(Number.MAX_SAFE_INTEGER);
    expect(planManualBasketSplit(pair(first))).toEqual({ status: 'numeric-limit' });
  });

  it('no ejecuta getters y desliga los resultados de mutaciones del borrador', () => {
    let reads = 0;
    const disguised = pair();
    Object.defineProperty(disguised, 'first', { enumerable: true, get() { ++reads; return undefined; } });
    expect(planManualBasketSplit(disguised)).toEqual({ status: 'invalid-input', reason: 'shape' });
    expect(reads).toBe(0);
    const mutableTarget = { ...firstTarget };
    const first = request(mutableTarget, [offer(mutableTarget, rice)]);
    const result = planned(pair(first));
    mutableTarget.postalCode = '38600';
    expect(result.stores.first.target.postalCode).toBe('38001');
    expect(Object.isFrozen(result.stores.first.target)).toBe(true);
    expect(Object.isFrozen(result.lines)).toBe(true);
  });
});
