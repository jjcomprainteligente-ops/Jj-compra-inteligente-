import React, { useState } from 'react';
import { Linking, Platform, StyleSheet, Text, View } from 'react-native';
import { ArrowUpRight } from 'lucide-react-native';
import type { BasketQuotedLine } from '../../domain/basketQuoteContracts';
import type { ManualBasketSplitResult } from '../../domain/manualBasketSplit';
import { publicStoreDestination } from '../../domain/stores';
import { useI18n } from '../../i18n/LanguageProvider';
import { Button, Card, Notice, Pill, Section, c, ui } from '../components/ui';
import type { ManualBasketSnapshot } from './ManualBasketComparison';

type Plan = Extract<ManualBasketSplitResult, { status: 'planned' }>;
type Side = 'first' | 'second';

export function ManualBasketSplitPlan({ plan, first, second }: {
  plan: Plan;
  first: ManualBasketSnapshot;
  second: ManualBasketSnapshot;
}) {
  const { t, formatMoney, formatNumber } = useI18n();
  const items = new Map(first.items.map((item, index) => [`item-${index}`, { name: item.name, index }]));
  const pending = plan.lines.filter(line => line.status === 'pending');
  const assigned: Record<Side, BasketQuotedLine[]> = { first: [], second: [] };
  for (const result of plan.lines) {
    if (result.status === 'assigned') assigned[result.side].push(result.line);
  }

  return <View testID="basket-split-result" style={styles.plan}>
    <Section title={t('split.title')} />
    <Card style={styles.group}>
      <Pill label={t('basket.manualBadge')} tone="yellow" />
      <Text style={ui.body}>{t('split.intro')}</Text>
      <Text testID="basket-split-coverage" accessibilityLiveRegion="polite" aria-live="polite" style={ui.strong}>{t('basket.coverage', {
        priced: formatNumber(plan.coverage.numerator), total: formatNumber(plan.coverage.denominator),
      })}</Text>
      {plan.goodsOutlayCents === null
        ? <Text style={ui.strong}>{t(plan.mode === 'none' ? 'split.none' : 'split.incomplete')}</Text>
        : <Text testID="basket-split-subtotal" style={ui.strong}>{t('split.subtotal', { price: formatMoney(plan.goodsOutlayCents) })}</Text>}
      {plan.mode === 'single-store' && <Text style={ui.note}>{t('split.singleStore')}</Text>}
      <Text style={ui.note}>{t('split.assignmentPolicy')}</Text>
      <Text style={ui.note}>{t('split.estimateOnly')}</Text>
      <Text style={ui.note}>{t('basket.rightsNote')}</Text>
    </Card>
    {pending.length > 0 && <Card style={styles.group}>
      <Text accessibilityRole="header" style={ui.strong}>{t('split.unassignedTitle')}</Text>
      {pending.map(line => <Text key={line.id} style={ui.note}>{t('split.unassignedLine', {
        product: items.get(line.id)?.name ?? line.id,
      })} {t(line.reason === 'equivalence-unreviewed' ? 'split.pending.unreviewed' : 'split.pending.noOffer')}</Text>)}
    </Card>}
    {assigned.first.length > 0 && <SplitStore side="first" store={plan.stores.first} lines={assigned.first} review={first} items={items} />}
    {assigned.second.length > 0 && <SplitStore side="second" store={plan.stores.second} lines={assigned.second} review={second} items={items} />}
  </View>;
}

function SplitStore({ side, store, lines, review, items }: {
  side: Side;
  store: Plan['stores'][Side];
  lines: readonly BasketQuotedLine[];
  review: ManualBasketSnapshot;
  items: ReadonlyMap<string, { name: string; index: number }>;
}) {
  const { t, formatMoney, formatNumber, formatQuantity, formatDate, unitLabel } = useI18n();
  const [visitError, setVisitError] = useState(false);
  const { target } = store;
  const destination = publicStoreDestination(target.formatId);
  const storeFormat = t(`localSettings.store.${target.formatId}`);
  const visit = async () => {
    if (!destination) return;
    setVisitError(false);
    try {
      if (Platform.OS === 'web') window.open(destination.url, '_blank', 'noopener,noreferrer');
      else await Linking.openURL(destination.url);
    } catch { setVisitError(true); }
  };

  const bindingsByItem = new Map(review.bindings.map(binding => [binding.itemId, binding.observationId]));
  const observationsById = new Map(review.observations.map(observation => [observation.id, observation]));
  return <Card style={styles.group}>
    <Text accessibilityRole="header" style={ui.strong}>{review.storeName}</Text>
    <Text style={ui.note}>{t('comp.format', { value: t(`basket.format.${target.formatId}`) })}</Text>
    <Text style={ui.note}>{t('comp.channel', { value: t(`basket.${target.channel}`) })} · {t('comp.postal', { value: target.postalCode })}</Text>
    <Text style={ui.note}>{t('comp.date', { date: formatDate(review.request.asOf) })}</Text>
    <Text style={ui.strong}>{t('split.storeSubtotal', { price: formatMoney(store.knownGoodsSubtotalCents) })}</Text>
    {lines.map(line => {
      const item = items.get(line.id);
      if (!item) return null;
      const observationId = bindingsByItem.get(review.items[item.index]?.id);
      const observation = observationId === undefined ? undefined : observationsById.get(observationId);
      const id = `basket-split-${side}`;
      return <View key={line.id} testID={`${id}-line-${item.index}`} style={styles.line}>
        <Text accessibilityRole="header" style={ui.strong}>{item.name}</Text>
        {observation && <>
          <Text style={ui.note}>{t('basket.observationProduct', { value: observation.product })}</Text>
          <Text style={ui.note}>{t('basket.observationBrand', { value: observation.brand })} · {t('basket.observationFormat', { value: observation.format })}</Text>
          <Text style={ui.note}>{t('basket.observationPack', {
            quantity: formatQuantity(observation.quantityMilli), unit: unitLabel(observation.unit),
          })}</Text>
          <Text style={ui.note}>{t('basket.observationDate', { date: formatDate(observation.observedOn) })} · {t('basket.observationSource', { reference: observation.sourceReference })}</Text>
        </>}
        <Text testID={`${id}-packs-${item.index}`} style={ui.body}>{t('basket.packages', { count: formatNumber(line.packages) })}</Text>
        <Text testID={`${id}-outlay-${item.index}`} style={ui.body}>{t('basket.lineOutlay', { price: formatMoney(line.goodsOutlayCents) })}</Text>
        <Text testID={`${id}-consumed-${item.index}`} style={ui.note}>{t('basket.consumed', { price: formatMoney(line.consumedCostCents) })}</Text>
        <Text testID={`${id}-leftover-${item.index}`} style={ui.note}>{t('basket.leftover', {
          quantity: formatQuantity(line.leftoverBaseMilli), unit: unitLabel(line.baseUnit),
        })}</Text>
      </View>;
    })}
    <View testID={`basket-split-${side}-note`} style={styles.line}>
      <Text accessibilityRole="header" style={ui.strong}>{t('split.storeConditions')}</Text>
      <Text style={ui.note}>{t('split.fees', { price: store.additionalCents === null ? t('basket.unknownPlaceholder') : formatMoney(store.additionalCents) })}</Text>
      <Text style={ui.note}>{t('split.minimum', { price: store.minimumGoodsCents === null ? t('basket.unknownPlaceholder') : formatMoney(store.minimumGoodsCents) })}</Text>
      {store.minimumState !== 'unused' && <Text testID={`basket-split-${side}-minimum-state`} style={ui.note}>
        {t(`split.minimumState.${store.minimumState}`)}
      </Text>}
      <Text style={ui.note}>{t('split.promotionsUnknown')}</Text>
      <Text style={ui.note}>{t('split.transportUnknown')}</Text>
    </View>
    {destination && <View style={styles.line}>
      <Text style={ui.note}>{t(`storePilot.${destination.kind}Help`)}</Text>
      <Text style={ui.note}>{t('split.external')}</Text>
      <Text style={ui.note}>{t('storePilot.noCartTransfer')}</Text>
      <Button testID={`basket-split-${side}-official-link`} secondary icon={ArrowUpRight}
        label={t(`storePilot.${destination.kind}Action`, { store: storeFormat })} onPress={() => void visit()} />
      {visitError && <Notice kind="error" title={t('storePilot.openErrorTitle')} text={t('storePilot.openError')} />}
    </View>}
  </Card>;
}

const styles = StyleSheet.create({
  plan: { marginTop: 16, gap: 14 },
  group: { gap: 10 },
  line: { gap: 6, borderTopWidth: 1, borderTopColor: c.line, paddingTop: 14 },
});
