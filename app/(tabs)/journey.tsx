import { LinearGradient } from 'expo-linear-gradient';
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
import { fonts, gradients, palette, radii, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatDistance, formatMinutes } from '@/src/utils/format';

export default function JourneyScreen() {
  const router = useRouter();
  const { actions, backupStop, primaryStop, selectedVehicle, state } = useAppState();
  const { routePlan } = state;

  return (
    <ScreenShell
      title="Journey composer"
      subtitle="The second-gen workflow turns route planning into a premium lane decision rather than a utilitarian map step.">
      <View style={styles.heroFrame}>
        <LinearGradient colors={gradients.cobalt} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroGradient}>
          <View style={styles.heroTopRow}>
            <Badge label={routePlan.strategy} tone="info" />
            <Text style={styles.heroMeta}>{selectedVehicle.name}</Text>
          </View>
          <Text style={styles.heroTitle}>
            {routePlan.origin} to {routePlan.destination}
          </Text>
          <Text style={styles.heroBody}>
            This planner leads with service confidence, reserve recommendation, and an explicit fallback lane.
          </Text>
          <View style={styles.metricRow}>
            <Metric label="Trip" value={formatDistance(routePlan.distanceKm)} />
            <Metric label="Current SOC" value={`${routePlan.currentSoc}%`} />
            <Metric label="Arrival SOC" value={`${routePlan.predictedArrivalSoc}%`} />
          </View>
        </LinearGradient>
      </View>

      <AppCard>
        <SectionTitle title="Primary lane" subtitle="The route the app wants you to take." />
        <Text style={styles.stopTitle}>{primaryStop.name}</Text>
        <Text style={textStyles.bodyMuted}>{primaryStop.address}</Text>
        <View style={styles.metricRow}>
          <Metric label="Detour" value={formatMinutes(routePlan.stops[0]?.etaMinutes ?? primaryStop.etaMinutes)} />
          <Metric label="Arrival SOC" value={`${routePlan.stops[0]?.arrivalSoc ?? 38}%`} />
          <Metric label="Trust" value={`${primaryStop.reliability}%`} />
        </View>
        <Text style={styles.stopNotes}>{primaryStop.notes}</Text>
      </AppCard>

      <AppCard style={styles.backupCard}>
        <SectionTitle title="Fallback lane" subtitle="Visible by design so anxiety never feels hidden." />
        <Text style={styles.stopTitle}>{backupStop.name}</Text>
        <Text style={textStyles.bodyMuted}>{backupStop.address}</Text>
        <View style={styles.metricRow}>
          <Metric label="Detour" value={formatMinutes(routePlan.stops[1]?.etaMinutes ?? backupStop.etaMinutes)} />
          <Metric label="Arrival SOC" value={`${routePlan.stops[1]?.arrivalSoc ?? 20}%`} />
          <Metric label="Watchlist" value={`${backupStop.reliability}%`} />
        </View>
        <Text style={styles.stopNotes}>{backupStop.notes}</Text>
      </AppCard>

      <AppCard style={styles.timelineCard}>
        <SectionTitle title="Lane logic" />
        <View style={styles.timelineList}>
          <Text style={styles.timelineItem}>1. Confirm route to lock the primary premium site.</Text>
          <Text style={styles.timelineItem}>2. Reserve the bay so arrival feels guaranteed.</Text>
          <Text style={styles.timelineItem}>3. If energy confidence slips, pivot to the energy-dip alert.</Text>
        </View>
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="Reserve primary lane"
          onPress={() => {
            actions.selectSite(primaryStop.id);
            router.push('/reserve');
          }}
        />
        <AppButton
          label="Review energy dip"
          variant="secondary"
          onPress={() => router.push('/alerts/energy-dip')}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroFrame: {
    borderRadius: radii.xl,
    overflow: 'hidden',
  },
  heroGradient: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    alignItems: 'center',
  },
  heroMeta: {
    color: palette.textSoft,
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.75,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: palette.text,
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 36,
    letterSpacing: -1,
  },
  heroBody: {
    color: palette.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
  metricRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  stopTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 24,
    lineHeight: 28,
  },
  stopNotes: {
    color: palette.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
  },
  backupCard: {
    backgroundColor: 'rgba(214, 161, 93, 0.08)',
  },
  timelineCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  timelineList: {
    gap: spacing.sm,
  },
  timelineItem: {
    color: palette.text,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
  actionStack: {
    gap: spacing.sm,
  },
});
