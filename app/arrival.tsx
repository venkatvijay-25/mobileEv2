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
import { delay } from '@/src/utils/format';

export default function ArrivalScreen() {
  const router = useRouter();
  const { actions, selectedSite, state } = useAppState();
  const [loading, setLoading] = useState(false);
  const [arrived, setArrived] = useState(false);

  const reservation = state.reservation;

  return (
    <ScreenShell
      title="Arrival handoff"
      subtitle="This replaces the usual check-in screen with a more polished arrival transition.">
      <AppCard style={styles.arrivalCard}>
        <Badge label="Arrival in motion" tone="info" />
        <Text style={textStyles.title}>{selectedSite.name}</Text>
        <Text style={textStyles.bodyMuted}>
          The app keeps the sense of service continuity all the way from reservation into the physical bay.
        </Text>
        {reservation ? (
          <>
            <SectionTitle title="Arrival details" />
            <InfoRow label="Bay" value={reservation.bayLabel} />
            <InfoRow label="Window" value={reservation.windowLabel} />
            <InfoRow label="Code" value={reservation.arrivalCode} />
            <InfoRow label="Hold expires" value={reservation.validUntil} />
          </>
        ) : null}
      </AppCard>

      {!arrived ? (
        <View style={styles.actionStack}>
          <AppButton
            label="Mark arrival at site"
            loading={loading}
            onPress={async () => {
              setLoading(true);
              await delay(900);
              setLoading(false);
              setArrived(true);
            }}
          />
          <AppButton
            label="Open concierge"
            variant="secondary"
            onPress={() => router.push('/(tabs)/concierge')}
          />
        </View>
      ) : (
        <AppCard>
          <Badge label="At the bay" tone="success" />
          <Text style={textStyles.title}>You are now at {selectedSite.bayLabel}.</Text>
          <Text style={textStyles.bodyMuted}>
            From here the flow can start charging cleanly or branch into recovery if the handshake fails.
          </Text>
          <View style={styles.actionStack}>
            <AppButton
              label="Begin charging"
              onPress={() => {
                actions.startSession();
                router.replace('/(tabs)/session');
              }}
            />
            <AppButton
              label="Start failure flow"
              variant="secondary"
              onPress={() => router.push('/recovery/start-failure')}
            />
          </View>
        </AppCard>
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  arrivalCard: {
    backgroundColor: 'rgba(108, 140, 255, 0.08)',
  },
  actionStack: {
    gap: spacing.sm,
  },
});
