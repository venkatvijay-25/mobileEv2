import { StyleSheet, Text } from 'react-native';

import { AppButton, AppCard, Badge, InfoRow, ScreenShell, SectionTitle } from '@/src/components/primitives';
import { fonts, palette, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatCurrency, formatMinutes } from '@/src/utils/format';

export default function WalletScreen() {
  const { actions, sites, state } = useAppState();
  const totalSpend = state.sessionHistory.reduce((sum, session) => sum + session.totalInr, 0);
  const pendingRefund = state.sessionHistory.find((session) => session.status === 'Refund pending');

  return (
    <ScreenShell
      title="Payments and receipts"
      subtitle="Billing is now UPI-first, exact-amount, and refund-safe so users do not need to juggle locked wallet balances.">
      <AppCard style={styles.summaryCard}>
        <Badge label="Direct billing" tone="info" />
        <Text style={styles.title}>UPI AutoPay, cards, and corporate invoicing settle the exact session amount automatically.</Text>
        <InfoRow label="Membership tier" value={state.membershipTier} />
        <InfoRow label="Lifetime spend in app" value={formatCurrency(totalSpend)} />
        <InfoRow label="Saved methods" value={`${state.paymentMethods.length}`} />
        <InfoRow
          label="Corporate route"
          value={state.driverMode === 'Fleet' ? state.corporateBillingLabel : 'Optional for fleet accounts'}
        />
      </AppCard>

      <AppCard>
        <SectionTitle title="Payment stack" subtitle="Every method is ready for exact-billing instead of prepaid loading." />
        {state.paymentMethods.map((method) => (
          <InfoRow
            key={method.id}
            label={method.preferred ? `${method.label} (preferred)` : method.label}
            value={
              method.type === 'UPI' && method.autoPayEnabled
                ? 'UPI AutoPay'
                : method.type === 'Corporate'
                  ? 'Corporate invoice route'
                  : method.type
            }
          />
        ))}
      </AppCard>

      <AppCard>
        <SectionTitle title="Pricing rules" />
        <InfoRow label="Tariffs" value="Dynamic by station, time of day, and vehicle lane" />
        <InfoRow label="Idling fees" value="Applied after target SOC to reduce charger hogging" />
        <InfoRow label="Refund engine" value={pendingRefund ? pendingRefund.refundEta ?? 'In progress' : 'No active refund right now'} />
      </AppCard>

      <SectionTitle title="Session ledger" />
      {state.sessionHistory.map((session) => {
        const site = sites.find((item) => item.id === session.siteId);

        return (
          <AppCard key={session.id}>
            <Text style={styles.entryTitle}>{site?.name ?? 'Unknown site'}</Text>
            <Text style={textStyles.bodyMuted}>{session.dateLabel}</Text>
            <InfoRow label="Duration" value={formatMinutes(session.durationMinutes)} />
            <InfoRow label="Energy" value={`${session.energyKwh.toFixed(1)} kWh`} />
            <InfoRow label="Total" value={formatCurrency(session.totalInr)} />
            <InfoRow label="Status" value={session.status} />
            <InfoRow
              label="Billing route"
              value={
                session.status === 'Completed'
                  ? 'Captured automatically'
                  : session.status === 'Refund pending'
                    ? 'Auto refund in progress'
                    : 'Pre-auth released'
              }
            />
            {session.refundEta ? <InfoRow label="Refund ETA" value={session.refundEta} /> : null}
            {session.status === 'Refund pending' ? (
              <AppButton
                label="Refresh refund ETA"
                variant="secondary"
                onPress={() => actions.retryFailedPayment(session.id)}
              />
            ) : null}
          </AppCard>
        );
      })}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  summaryCard: {
    backgroundColor: 'rgba(108, 140, 255, 0.08)',
  },
  title: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 24,
    lineHeight: 28,
  },
  entryTitle: {
    color: palette.text,
    fontFamily: fonts.bodyStrong,
    fontSize: 16,
  },
});
