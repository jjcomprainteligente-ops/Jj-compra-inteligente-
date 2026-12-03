import { quoteSingleStoreBasket } from './basketQuote';
import type { BasketQuote, BasketQuotedLine, BasketQuoteRequest } from './basketQuoteContracts';
import {
  readManualBasketComparisonInput,
  type ManualBasketComparisonInputIssue,
} from './manualBasketComparison';

type Side = 'first' | 'second';

export type ManualBasketSplitLine =
  | { readonly status: 'assigned'; readonly side: Side; readonly line: BasketQuotedLine }
  | { readonly status: 'pending'; readonly id: string; readonly reason: 'no-eligible-offer' | 'equivalence-unreviewed' };

export interface ManualBasketSplitStore {
  readonly target: BasketQuote['target'];
  readonly assignedLines: number;
  readonly knownGoodsSubtotalCents: number;
  readonly additionalCents: number | null;
  readonly minimumGoodsCents: number | null;
  readonly minimumState: 'unused' | 'unknown' | 'met' | 'not-met' | 'pending-coverage';
}

export interface ManualBasketSplit {
  readonly status: 'planned';
  readonly asOf: string;
  readonly currency: 'EUR';
  readonly priceVerification: 'NOT_VERIFIED';
  readonly coverage: BasketQuote['coverage'];
  readonly lines: readonly ManualBasketSplitLine[];
  readonly stores: Readonly<Record<Side, ManualBasketSplitStore>>;
  readonly mode: 'none' | 'single-store' | 'split';
  /** Whole-pack merchandise only. Absent until every need has an eligible assignment. */
  readonly goodsOutlayCents: number | null;
}

export type ManualBasketSplitResult = ManualBasketSplit
  | { readonly status: 'invalid-input'; readonly reason: ManualBasketComparisonInputIssue | 'postal-code' | 'stores-unreviewed' }
  | { readonly status: 'numeric-limit' };

function chooseLine(
  first: BasketQuote['lines'][number],
  second: BasketQuote['lines'][number] | undefined,
  crossReviewed: boolean,
): ManualBasketSplitLine {
  if (first.status === 'quoted' && second?.status === 'quoted') {
    if (!crossReviewed) return Object.freeze({ status: 'pending', id: first.id, reason: 'equivalence-unreviewed' });
    const secondIsLower = second.goodsOutlayCents < first.goodsOutlayCents
      || (second.goodsOutlayCents === first.goodsOutlayCents && second.leftoverBaseMilli < first.leftoverBaseMilli);
    return secondIsLower
      ? Object.freeze({ status: 'assigned', side: 'second', line: second })
      : Object.freeze({ status: 'assigned', side: 'first', line: first });
  }
  if (first.status === 'quoted') return Object.freeze({ status: 'assigned', side: 'first', line: first });
  if (second?.status === 'quoted') return Object.freeze({ status: 'assigned', side: 'second', line: second });
  return Object.freeze({ status: 'pending', id: first.id, reason: 'no-eligible-offer' });
}

function summarizeStore(
  request: BasketQuoteRequest, assignedLines: number, subtotal: bigint, complete: boolean,
): ManualBasketSplitStore {
  const { additionalCents, minimumGoodsCents } = request.costs;
  let minimumState: ManualBasketSplitStore['minimumState'] = 'unused';
  if (assignedLines > 0) {
    if (minimumGoodsCents === null) minimumState = 'unknown';
    else if (subtotal >= BigInt(minimumGoodsCents)) minimumState = 'met';
    else minimumState = complete ? 'not-met' : 'pending-coverage';
  }
  return Object.freeze({ target: request.target, assignedLines, knownGoodsSubtotalCents: Number(subtotal),
    additionalCents, minimumGoodsCents, minimumState });
}

/**
 * Assign each need intact to one store. If both stores offer a current and reviewed
 * binding, a new cross-store confirmation is required to choose between them.
 * The screen validates the declared destinations and independent observations
 * before using the same two reviews here. Their generated manual IDs are local.
 *
 * This scenario minimizes merchandise outlay over the eligible offers only.
 * It excludes fees, minimums, transport and promotions from selection, shows
 * the declared amounts separately and never estimates a payable total.
 */
export function planManualBasketSplit(input: unknown): ManualBasketSplitResult {
  const parsed = readManualBasketComparisonInput(input);
  if (parsed.status !== 'valid') return parsed;
  const { first, second, confirmedLineIds, differentStoresConfirmed } = parsed.value;
  if (first.target.postalCode !== second.target.postalCode) {
    return Object.freeze({ status: 'invalid-input', reason: 'postal-code' });
  }
  if (!differentStoresConfirmed || (first.target.storeId !== 'manual-store' && first.target.storeId === second.target.storeId)) {
    return Object.freeze({ status: 'invalid-input', reason: 'stores-unreviewed' });
  }

  // Use the existing whole-pack calculator without asking it for a payable
  // total. Preserve the originally declared constraints in store summaries.
  const goodsOnly = { additionalCents: null, minimumGoodsCents: null };
  const firstQuote = quoteSingleStoreBasket({ ...first, costs: goodsOnly });
  const secondQuote = quoteSingleStoreBasket({ ...second, costs: goodsOnly });
  if (firstQuote.status === 'numeric-limit' || secondQuote.status === 'numeric-limit') {
    return Object.freeze({ status: 'numeric-limit' });
  }
  if (firstQuote.status !== 'calculated' || secondQuote.status !== 'calculated') {
    return Object.freeze({ status: 'invalid-input', reason: 'requests' });
  }

  const reviewedIds = new Set(confirmedLineIds);
  const secondById = new Map(secondQuote.lines.map(line => [line.id, line]));
  const lines = firstQuote.lines.map(line => chooseLine(line, secondById.get(line.id), reviewedIds.has(line.id)));
  const assigned = { first: 0, second: 0 };
  const subtotals = { first: 0n, second: 0n };
  for (const result of lines) {
    if (result.status !== 'assigned') continue;
    assigned[result.side]++;
    subtotals[result.side] += BigInt(result.line.goodsOutlayCents);
  }
  const totalLines = lines.length;
  const pricedLines = assigned.first + assigned.second;
  const complete = totalLines > 0 && pricedLines === totalLines;
  const combined = subtotals.first + subtotals.second;
  if (complete && combined > BigInt(Number.MAX_SAFE_INTEGER)) return Object.freeze({ status: 'numeric-limit' });

  const coverage: BasketQuote['coverage'] = Object.freeze({
    status: totalLines === 0 ? 'empty' : pricedLines === 0 ? 'none' : complete ? 'complete' : 'partial',
    totalLines, pricedLines, numerator: pricedLines, denominator: totalLines,
  });
  const mode = pricedLines === 0 ? 'none' : assigned.first > 0 && assigned.second > 0 ? 'split' : 'single-store';
  return Object.freeze({
    status: 'planned', asOf: first.asOf, currency: 'EUR', priceVerification: 'NOT_VERIFIED',
    coverage, lines: Object.freeze(lines), mode, goodsOutlayCents: complete ? Number(combined) : null,
    stores: Object.freeze({
      first: summarizeStore(first, assigned.first, subtotals.first, complete),
      second: summarizeStore(second, assigned.second, subtotals.second, complete),
    }),
  });
}
