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
  const { actions, selectedSite, selectedVehicle, state } = useAppState();
  const [loading, setLoading] = useState(false);
  const [arrived, setArrived] = useState(false);

  const reservation = state.reservation;
  const autoChargeReady = state.autoChargeEnabled && selectedSite.supportsAutoCharge && selectedVehicle.autoChargeLinked;

  return (
    <ScreenShell
      title="Arrival and authentication"
      subtitle="The app now assumes real-world dead zones and blocked basements, so the start flow stays resilient even without signal.">
      <AppCard style={styles.arrivalCard}>
        <Badge label={arrived ? 'At the charger' : 'Approaching station'} tone="info" />
        <Text style={textStyles.title}>{selectedSite.name}</Text>
        <Text style={textStyles.bodyMuted}>
          The arrival handoff blends reservation, offline authorization, and Auto Charge so the user does not need to improvise at the bay.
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
        <SectionTitle title="Access stack" />
        <InfoRow label="Auto Charge" value={autoChargeReady ? 'Ready on plug-in' : 'Manual start lane'} />
        <InfoRow label="Offline mode" value={state.offlineModeReady ? selectedSite.offlineAuthModes.join(', ') : 'Disabled'} />
        <InfoRow
          label="Quick access"
          value={`${selectedSite.supportsQr ? 'QR scanner' : 'No QR'} * ${selectedSite.supportsRfid ? 'RFID tap' : 'App only'}`}
        />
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
          <AppButton label="Open support" variant="secondary" onPress={() => router.push('/(tabs)/concierge')} />
        </View>
      ) : (
        <AppCard>
          <Badge label="Authentication ready" tone="success" />
          <Text style={textStyles.title}>You are now at {selectedSite.bayLabel}.</Text>
          <Text style={textStyles.bodyMuted}>
            Choose the fastest handshake available. If cellular service drops, BLE or NFC carries the start flow.
          </Text>
          <InfoRow label="Signal protection" value={state.offlineModeReady ? 'Offline handshake armed' : 'Network required'} />
          <InfoRow
            label="Best start route"
            value={autoChargeReady ? 'Plug in to start automatically' : `Use ${selectedSite.offlineAuthModes[0] ?? 'app auth'} or QR`}
          />
          <View style={styles.actionStack}>
            <AppButton
              label={autoChargeReady ? 'Plug in and Auto Charge' : 'Authorize and begin charging'}
              onPress={() => {
                actions.startSession();
                router.replace('/(tabs)/session');
              }}
            />
            <AppButton
              label="Use BLE or NFC fallback"
              variant="secondary"
              onPress={() => {
                actions.startSession(undefined, true);
                router.replace('/(tabs)/session');
              }}
            />
            <AppButton
              label="Start failure recovery"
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
