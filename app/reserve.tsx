import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  InfoRow,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { delay, formatCurrency, formatMinutes } from '@/src/utils/format';

export default function ReserveScreen() {
  const router = useRouter();
  const { actions, selectedSite, selectedVehicle, state } = useAppState();
  const [loading, setLoading] = useState(false);
  const preferredMethod =
    state.driverMode === 'Fleet'
      ? state.paymentMethods.find((method) => method.type === 'Corporate') ?? state.paymentMethods[0]
      : state.paymentMethods.find((method) => method.preferred) ?? state.paymentMethods[0];
  const reserveLabel = selectedSite.swapInventoryLabel ? 'Swap locker hold' : 'Fast-charge slot hold';

  return (
    <ScreenShell
      title="Reserve and hold"
      subtitle="Slot booking now protects the user from queues, blocked bays, and fragmented payment steps before arrival.">
      <AppCard style={styles.reserveCard}>
        <Badge label={reserveLabel} tone="success" />
        <Text style={textStyles.title}>{selectedSite.name}</Text>
        <Text style={textStyles.bodyMuted}>
          The booking secures the bay, payment route, and arrival code so the handoff at site feels calm and predictable.
        </Text>
        <SectionTitle title="Reservation summary" />
        <InfoRow label="Bay" value={selectedSite.bayLabel} />
        <InfoRow label="Vehicle" value={selectedVehicle.name} />
        <InfoRow label="Arrival window" value="15 min hold before release" />
        <InfoRow label="Queue" value={formatMinutes(selectedSite.waitMinutes)} />
        <InfoRow label="Live tariff" value={selectedSite.dynamicTariffLabel} />
        <InfoRow
          label="Base price"
          value={selectedSite.pricePerKwh ? `${formatCurrency(selectedSite.pricePerKwh)}/kWh` : 'Swap-cycle billing'}
        />
        <InfoRow label="Checkout route" value={preferredMethod?.label ?? 'Stored payment route'} />
        <InfoRow label="Concierge ETA" value={`${selectedSite.conciergeEtaMinutes} min`} />
      </AppCard>

      <AppCard>
        <SectionTitle title="Payment assurance" subtitle="The app bills the exact session amount instead of forcing prepaid wallet balances." />
        <InfoRow
          label="Billing mode"
          value={state.driverMode === 'Fleet' ? state.corporateBillingLabel : 'UPI AutoPay or direct card billing'}
        />
        <InfoRow label="Failure protection" value="Instant automated refund if the charger faults at start" />
        <InfoRow label="Arrival auth" value={selectedSite.offlineAuthModes.join(', ')} />
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="Confirm slot and arrival code"
          loading={loading}
          onPress={async () => {
            setLoading(true);
            await delay();
            actions.createReservation(selectedSite.id);
            setLoading(false);
            router.push('/arrival');
          }}
        />
        <AppButton label="Back to route planner" variant="secondary" onPress={() => router.back()} />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  reserveCard: {
    backgroundColor: 'rgba(48, 229, 161, 0.08)',
  },
  actionStack: {
    gap: spacing.sm,
  },
});
