import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  InfoRow,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { fonts, palette, radii, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatCurrency, formatMinutes } from '@/src/utils/format';

export default function ReceiptScreen() {
  const router = useRouter();
  const { actions, selectedSite, sites, state } = useAppState();
  const latestSession = state.sessionHistory[0];
  const sessionSite = sites.find((site) => site.id === latestSession?.siteId) ?? selectedSite;
  const [rating, setRating] = useState(state.feedbackRating ?? 5);
  const preferredMethod =
    state.driverMode === 'Fleet'
      ? state.paymentMethods.find((method) => method.type === 'Corporate') ?? state.paymentMethods[0]
      : state.paymentMethods.find((method) => method.preferred) ?? state.paymentMethods[0];

  if (!latestSession) {
    return (
      <ScreenShell title="Receipt" subtitle="No completed session found yet.">
        <AppCard>
          <Text style={textStyles.bodyMuted}>Finish one charging session to open the receipt experience.</Text>
        </AppCard>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      title="Receipt and community feedback"
      subtitle="The session ends with a clean settlement, digital receipt, and a fast reliability signal back into the community map.">
      <AppCard style={styles.receiptCard}>
        <Badge label="Session complete" tone="success" />
        <Text style={styles.siteTitle}>{sessionSite.name}</Text>
        <Text style={textStyles.bodyMuted}>
          Billing and receipt generation finish automatically so the driver can leave without another payment step.
        </Text>
        <InfoRow label="Date" value={latestSession.dateLabel} />
        <InfoRow label="Duration" value={formatMinutes(latestSession.durationMinutes)} />
        <InfoRow label="Energy" value={`${latestSession.energyKwh.toFixed(1)} kWh`} />
        <InfoRow label="Invoice" value={latestSession.invoiceId} />
        <InfoRow label="Total" value={formatCurrency(latestSession.totalInr)} />
      </AppCard>

      <AppCard>
        <SectionTitle title="Settlement route" />
        <InfoRow label="Payment method" value={preferredMethod?.label ?? 'Primary billing method'} />
        <InfoRow
          label="Billing mode"
          value={
            preferredMethod?.type === 'UPI'
              ? 'UPI AutoPay exact debit'
              : preferredMethod?.type === 'Corporate'
                ? 'Corporate invoice'
                : 'Direct card billing'
          }
        />
        <InfoRow label="Support promise" value="Instant refund if a hardware fault had interrupted the session" />
      </AppCard>

      <AppCard>
        <SectionTitle
          title="Rate station reliability"
          subtitle="This rating helps the map stay honest about queues, uptime, and charger quality."
        />
        <View style={styles.ratingRow}>
          {[1, 2, 3, 4, 5].map((value) => {
            const active = value === rating;

            return (
              <Pressable
                key={value}
                onPress={() => setRating(value)}
                style={[styles.ratingChip, active && styles.ratingChipActive]}>
                <Text style={[styles.ratingLabel, active && styles.ratingLabelActive]}>{value}</Text>
              </Pressable>
            );
          })}
        </View>
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="Save rating and open payments"
          onPress={() => {
            actions.rateExperience(rating);
            router.replace('/wallet');
          }}
        />
        <AppButton label="Open payments now" variant="secondary" onPress={() => router.replace('/wallet')} />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  receiptCard: {
    backgroundColor: 'rgba(48, 229, 161, 0.08)',
  },
  siteTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 26,
    lineHeight: 30,
  },
  ratingRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  ratingChip: {
    width: 52,
    height: 52,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.surfaceMuted,
  },
  ratingChipActive: {
    backgroundColor: palette.primary,
    borderColor: palette.primary,
  },
  ratingLabel: {
    color: palette.text,
    fontFamily: fonts.displaySoft,
    fontSize: 18,
  },
  ratingLabelActive: {
    color: '#05110D',
  },
  actionStack: {
    gap: spacing.sm,
  },
});
