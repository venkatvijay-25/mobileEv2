import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  InfoRow,
  ScreenShell,
} from '@/src/components/primitives';
import { spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { delay } from '@/src/utils/format';

export default function StartFailureScreen() {
  const router = useRouter();
  const { actions, backupStop, selectedSite, selectedVehicle, state } = useAppState();
  const [loading, setLoading] = useState(false);
  const offlineRetry = state.offlineModeReady && selectedSite.offlineAuthModes.length > 0;
  const bestRetry =
    offlineRetry
      ? `Retry with ${selectedSite.offlineAuthModes.join(' or ')}`
      : selectedSite.supportsQr
        ? 'Retry with QR authorization'
        : 'Retry with app authorization';

  return (
    <ScreenShell
      title="Start failure recovery"
      subtitle="When charging fails to begin, the recovery flow now handles handshake retries, alternate bays, and refunds in one place.">
      <AppCard style={styles.failureCard}>
        <Badge label="Handshake failed" tone="danger" />
        <Text style={textStyles.title}>The charger never completed its start handshake.</Text>
        <Text style={textStyles.bodyMuted}>
          We keep the recovery options immediate instead of burying them in generic support menus.
        </Text>
        <InfoRow label="Current site" value={selectedSite.name} />
        <InfoRow label="Impacted bay" value={selectedSite.bayLabel} />
        <InfoRow label="Vehicle" value={selectedVehicle.name} />
        <InfoRow label="Fallback" value={backupStop.name} />
      </AppCard>

      <AppCard>
        <InfoRow label="Best retry lane" value={bestRetry} />
        <InfoRow
          label="Auto Charge"
          value={
            state.autoChargeEnabled && selectedVehicle.autoChargeLinked
              ? 'Linked and available if station supports it'
              : 'Manual auth required'
          }
        />
        <InfoRow label="Refund protection" value="Pre-auth drops automatically if the charger faults" />
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label={bestRetry}
          loading={loading}
          onPress={async () => {
            setLoading(true);
            await delay();
            actions.startSession(undefined, offlineRetry);
            setLoading(false);
            router.replace('/(tabs)/session');
          }}
        />
        <AppButton
          label="Switch to alternate bay"
          variant="secondary"
          onPress={() => {
            actions.alternateBayStart();
            router.replace('/(tabs)/session');
          }}
        />
        <AppButton
          label="Open diagnostics desk"
          variant="ghost"
          onPress={() => {
            actions.openConciergeTicket(
              'Start failure recovery',
              `Charging could not begin at ${selectedSite.name}.`
            );
            router.replace('/(tabs)/concierge');
          }}
        />
        <AppButton
          label="Move to fallback lane"
          variant="ghost"
          onPress={() => {
            actions.selectSite(backupStop.id);
            router.replace('/(tabs)/journey');
          }}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  failureCard: {
    backgroundColor: 'rgba(241, 119, 119, 0.12)',
  },
  actionStack: {
    gap: spacing.sm,
  },
});
