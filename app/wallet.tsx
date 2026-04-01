import { StyleSheet, Text } from 'react-native';

import { AppCard, Badge, InfoRow, ScreenShell, SectionTitle } from '@/src/components/primitives';
import { fonts, palette, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatCurrency, formatMinutes } from '@/src/utils/format';

export default function WalletScreen() {
  const { sites, state } = useAppState();
  const totalSpend = state.sessionHistory.reduce((sum, session) => sum + session.totalInr, 0);

  return (
    <ScreenShell
      title="Wallet and history"
      subtitle="The financial layer stays polished, legible, and emotionally calm even when refunds are involved.">
      <AppCard style={styles.summaryCard}>
        <Badge label="Wallet overview" tone="info" />
        <Text style={styles.title}>Payment assurance, history, and receipts live in one place.</Text>
        <InfoRow label="Membership tier" value={state.membershipTier} />
        <InfoRow label="Lifetime spend in app" value={formatCurrency(totalSpend)} />
        <InfoRow label="Saved methods" value={`${state.paymentMethods.length}`} />
      </AppCard>

      <AppCard>
        <SectionTitle title="Payment methods" />
        {state.paymentMethods.map((method) => (
          <InfoRow
            key={method.id}
            label={method.preferred ? `${method.label} (preferred)` : method.label}
            value={method.type}
          />
        ))}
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
            {session.refundEta ? <InfoRow label="Refund ETA" value={session.refundEta} /> : null}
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
