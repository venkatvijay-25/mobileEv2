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
  const { actions, backupStop, selectedSite } = useAppState();
  const [loading, setLoading] = useState(false);

  return (
    <ScreenShell
      title="Start failure recovery"
      subtitle="This is the premium recovery lane for handshake failures and blocked session starts.">
      <AppCard style={styles.failureCard}>
        <Badge label="Handshake failed" tone="danger" />
        <Text style={textStyles.title}>The charger never completed its start handshake.</Text>
        <Text style={textStyles.bodyMuted}>
          We keep the recovery options clean and immediate instead of burying them behind support menus.
        </Text>
        <InfoRow label="Current site" value={selectedSite.name} />
        <InfoRow label="Impacted bay" value={selectedSite.bayLabel} />
        <InfoRow label="Fallback" value={backupStop.name} />
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="Retry start"
          loading={loading}
          onPress={async () => {
            setLoading(true);
            await delay();
            actions.startSession();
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
          label="Open concierge"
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
