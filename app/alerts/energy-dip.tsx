import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, Badge, InfoRow, ScreenShell } from '@/src/components/primitives';
import { spacing } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatMinutes } from '@/src/utils/format';

export default function EnergyDipScreen() {
  const router = useRouter();
  const { actions, backupStop, primaryStop, state } = useAppState();

  return (
    <ScreenShell
      title="Energy dip alert"
      subtitle="If the trip starts to look risky, the app immediately explains the safer route instead of leaving the driver to recalculate mentally.">
      <AppCard style={styles.alertCard}>
        <Badge label="Route confidence changed" tone="warning" />
        <InfoRow label="Current arrival SOC" value={`${state.routePlan.predictedArrivalSoc}%`} />
        <InfoRow label="Primary lane" value={primaryStop.name} />
        <InfoRow label="Safer fallback" value={backupStop.name} />
      </AppCard>

      <AppCard>
        <InfoRow label="Primary detour" value={formatMinutes(primaryStop.etaMinutes)} />
        <InfoRow label="Fallback detour" value={formatMinutes(backupStop.etaMinutes)} />
        <InfoRow label="Fallback concierge" value={`${backupStop.conciergeEtaMinutes} min`} />
        <InfoRow label="Fallback auth" value={backupStop.offlineAuthModes.join(', ')} />
        <InfoRow label="Crowd confidence" value={`${backupStop.communityScore}/5 community score`} />
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="Switch to fallback lane"
          onPress={() => {
            actions.selectSite(backupStop.id);
            router.replace('/(tabs)/journey');
          }}
        />
        <AppButton label="Keep current lane" variant="secondary" onPress={() => router.back()} />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  alertCard: {
    backgroundColor: 'rgba(214, 161, 93, 0.12)',
  },
  actionStack: {
    gap: spacing.sm,
  },
});
