import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  Metric,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { fonts, palette, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';

export default function GarageScreen() {
  const router = useRouter();
  const { selectedVehicle, sites, state } = useAppState();

  return (
    <ScreenShell
      title="Garage and wallet"
      subtitle="The member account layer brings vehicles, saved places, fleet, and payments into one darker, more premium home.">
      <AppCard style={styles.heroCard}>
        <Badge label={state.membershipTier} tone="success" />
        <Text style={styles.heroTitle}>{selectedVehicle.name}</Text>
        <Text style={textStyles.bodyMuted}>
          {selectedVehicle.connector} connector * {selectedVehicle.rangeKm} km range *{' '}
          {selectedVehicle.batteryPercent}% battery
        </Text>
        <View style={styles.metricRow}>
          <Metric label="Saved places" value={`${state.savedPlaces.length}`} />
          <Metric label="Payment methods" value={`${state.paymentMethods.length}`} />
          <Metric label="Fleet vehicles" value={`${state.fleetVehicles.length}`} />
        </View>
      </AppCard>

      <SectionTitle title="Fleet lane" subtitle="A light operational layer keeps the app feeling substantial." />
      {state.fleetVehicles.map((vehicle) => (
        <AppCard key={vehicle.id}>
          <View style={styles.rowHeader}>
            <View style={styles.rowCopy}>
              <Text style={styles.rowTitle}>{vehicle.name}</Text>
              <Text style={textStyles.bodyMuted}>{vehicle.nextAssignment}</Text>
            </View>
            <Badge label={`${vehicle.liveSoc}% SOC`} tone="info" />
          </View>
        </AppCard>
      ))}

      <SectionTitle title="Saved places" />
      {state.savedPlaces.map((saved) => {
        const site = sites.find((item) => item.id === saved.siteId);
        if (!site) {
          return null;
        }

        return (
          <AppCard key={saved.siteId}>
            <View style={styles.rowHeader}>
              <View style={styles.rowCopy}>
                <Text style={styles.rowTitle}>{saved.label}</Text>
                <Text style={textStyles.bodyMuted}>
                  {site.name} * {site.city} * {site.powerLabel}
                </Text>
              </View>
              <Badge label={site.status} tone={site.status === 'Ready' ? 'success' : 'warning'} />
            </View>
          </AppCard>
        );
      })}

      <SectionTitle title="Payment stack" />
      {state.paymentMethods.map((method) => (
        <AppCard key={method.id}>
          <View style={styles.rowHeader}>
            <View style={styles.rowCopy}>
              <Text style={styles.rowTitle}>{method.label}</Text>
              <Text style={textStyles.bodyMuted}>
                {method.preferred ? 'Preferred checkout route for all premium sessions.' : 'Available in wallet.'}
              </Text>
            </View>
            <Badge label={method.type} tone={method.preferred ? 'success' : 'neutral'} />
          </View>
        </AppCard>
      ))}

      <AppCard style={styles.feedbackCard}>
        <SectionTitle title="Experience memory" />
        <Text style={styles.feedbackText}>
          {state.feedbackRating
            ? `Latest session rating: ${state.feedbackRating}/5`
            : 'No experience rating recorded yet. Finish one charging session to close the loop.'}
        </Text>
        <View style={styles.actionStack}>
          <AppButton label="Open wallet" onPress={() => router.push('/wallet')} />
          <AppButton
            label="Open concierge"
            variant="secondary"
            onPress={() => router.push('/(tabs)/concierge')}
          />
        </View>
      </AppCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: 'rgba(48, 229, 161, 0.08)',
  },
  heroTitle: {
    color: palette.text,
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 34,
    letterSpacing: -0.8,
  },
  metricRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  rowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    alignItems: 'center',
  },
  rowCopy: {
    flex: 1,
    gap: spacing.xxs,
  },
  rowTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 22,
    lineHeight: 26,
  },
  feedbackCard: {
    backgroundColor: 'rgba(214, 161, 93, 0.08)',
  },
  feedbackText: {
    color: palette.text,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
  actionStack: {
    gap: spacing.sm,
  },
});
