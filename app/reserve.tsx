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
  const { actions, selectedSite } = useAppState();
  const [loading, setLoading] = useState(false);

  return (
    <ScreenShell
      title="Reserve the bay"
      subtitle="The reserve step turns the route into a promise, which is the emotional center of this new workflow.">
      <AppCard style={styles.reserveCard}>
        <Badge label="Primary lane hold" tone="success" />
        <Text style={textStyles.title}>{selectedSite.name}</Text>
        <Text style={textStyles.bodyMuted}>
          The app now commits the experience by holding a room, a bay, and a time window.
        </Text>
        <SectionTitle title="Reservation summary" />
        <InfoRow label="Bay" value={selectedSite.bayLabel} />
        <InfoRow label="Queue" value={formatMinutes(selectedSite.waitMinutes)} />
        <InfoRow label="Energy price" value={`${formatCurrency(selectedSite.pricePerKwh)}/kWh`} />
        <InfoRow label="Concierge ETA" value={`${selectedSite.conciergeEtaMinutes} min`} />
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="Confirm reservation"
          loading={loading}
          onPress={async () => {
            setLoading(true);
            await delay();
            actions.createReservation(selectedSite.id);
            setLoading(false);
            router.push('/arrival');
          }}
        />
        <AppButton label="Back to journey" variant="secondary" onPress={() => router.back()} />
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
