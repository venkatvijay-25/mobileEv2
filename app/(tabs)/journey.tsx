import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  InfoRow,
  Metric,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { fonts, gradients, palette, radii, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatDistance, formatMinutes } from '@/src/utils/format';

export default function JourneyScreen() {
  const router = useRouter();
  const { actions, backupStop, primaryStop, selectedVehicle, sites, state } = useAppState();
  const { routePlan } = state;
  const routeStops = routePlan.stops.map((stop) => ({
    ...stop,
    site: sites.find((site) => site.id === stop.siteId),
  }));
  const heavyDutySites = sites.filter(
    (site) => site.heavyDutyReady && site.compatibleModes.includes(selectedVehicle.mode)
  );
  const swapSite = sites.find(
    (site) => Boolean(site.swapInventoryLabel) && site.compatibleModes.includes(selectedVehicle.mode)
  );

  return (
    <ScreenShell
      title="Intelligent route planning"
      subtitle="Highway routing now balances SOC, charger compatibility, queue risk, and a clean fallback before the user commits to the drive.">
      <View style={styles.heroFrame}>
        <LinearGradient colors={gradients.cobalt} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroGradient}>
          <View style={styles.heroTopRow}>
            <Badge label={routePlan.strategy} tone="info" />
            <Text style={styles.heroMeta}>
              {selectedVehicle.name} * {state.driverMode} * {state.language}
            </Text>
          </View>
          <Text style={styles.heroTitle}>
            {routePlan.origin} to {routePlan.destination}
          </Text>
          <Text style={styles.heroBody}>
            The planner inserts only compatible charging stops, scores them for trust, and protects the user with a fallback lane if reliability or SOC dips.
          </Text>
          <View style={styles.metricRow}>
            <Metric label="Trip" value={formatDistance(routePlan.distanceKm)} />
            <Metric label="Current SOC" value={`${routePlan.currentSoc}%`} />
            <Metric label="Arrival SOC" value={`${routePlan.predictedArrivalSoc}%`} />
          </View>
        </LinearGradient>
      </View>

      <AppCard>
        <SectionTitle title="Trip logic" subtitle="The route is tuned for confidence, not just the shortest detour." />
        <InfoRow label="Vehicle filter" value={`${selectedVehicle.connector} up to ${selectedVehicle.maxChargingKw} kW`} />
        <InfoRow label="Reserve recommendation" value={primaryStop.reservable ? 'Book a 15 min arrival window' : 'Walk-in only'} />
        <InfoRow label="Live queue check" value={`${primaryStop.waitMinutes} min wait at the primary stop`} />
        <InfoRow label="Offline fallback" value={state.offlineModeReady ? 'BLE and NFC authorization armed' : 'Cellular-first start flow'} />
      </AppCard>

      <AppCard>
        <SectionTitle title="Primary lane" subtitle="The main stop the app wants to hold for you." />
        <Text style={styles.stopTitle}>{primaryStop.name}</Text>
        <Text style={textStyles.bodyMuted}>{primaryStop.address}</Text>
        <View style={styles.metricRow}>
          <Metric label="Detour" value={formatMinutes(routePlan.stops[0]?.etaMinutes ?? primaryStop.etaMinutes)} />
          <Metric label="Arrival SOC" value={`${routePlan.stops[0]?.arrivalSoc ?? 38}%`} />
          <Metric label="Trust" value={`${primaryStop.communityScore}/5`} />
        </View>
        <InfoRow label="Dynamic tariff" value={primaryStop.dynamicTariffLabel} />
        <InfoRow label="Idling policy" value={primaryStop.idlingFeeLabel} />
        <InfoRow label="Amenity edge" value={primaryStop.amenities.slice(0, 3).join(', ')} />
        <Text style={styles.stopNotes}>{primaryStop.notes}</Text>
      </AppCard>

      <AppCard style={styles.backupCard}>
        <SectionTitle title="Fallback lane" subtitle="Visible by design so anxiety never hides inside the planner." />
        <Text style={styles.stopTitle}>{backupStop.name}</Text>
        <Text style={textStyles.bodyMuted}>{backupStop.address}</Text>
        <View style={styles.metricRow}>
          <Metric label="Detour" value={formatMinutes(routePlan.stops[1]?.etaMinutes ?? backupStop.etaMinutes)} />
          <Metric label="Arrival SOC" value={`${routePlan.stops[1]?.arrivalSoc ?? 20}%`} />
          <Metric label="Watchlist" value={`${backupStop.communityScore}/5`} />
        </View>
        <InfoRow label="Offline options" value={backupStop.offlineAuthModes.join(', ')} />
        <InfoRow label="Wait buffer" value={`${backupStop.waitMinutes} min live queue`} />
        <Text style={styles.stopNotes}>{backupStop.notes}</Text>
      </AppCard>

      <AppCard style={styles.timelineCard}>
        <SectionTitle title="Route steps" subtitle="Every stop stays legible when the user is already on the move." />
        <View style={styles.timelineList}>
          {routeStops.map((stop, index) => (
            <Text key={stop.siteId} style={styles.timelineItem}>
              {index + 1}. {stop.laneLabel}: {stop.site?.name ?? stop.siteId} * {formatMinutes(stop.etaMinutes)} * arrival SOC {stop.arrivalSoc}%
              {stop.reserveRecommended ? ' * reserve advised' : ''}
            </Text>
          ))}
        </View>
      </AppCard>

      {swapSite && (selectedVehicle.supportsSwap || state.driverMode === 'Fleet') ? (
        <AppCard style={styles.swapCard}>
          <SectionTitle title="Swap option" subtitle="For 2W, 3W, or fast fleet turnover when waiting is unacceptable." />
          <Text style={styles.stopTitle}>{swapSite.name}</Text>
          <Text style={textStyles.bodyMuted}>
            {swapSite.swapInventoryLabel} with an estimated turnaround under {swapSite.swapTurnaroundMinutes} minutes.
          </Text>
          <InfoRow label="Auth methods" value={swapSite.offlineAuthModes.join(', ')} />
          <InfoRow label="Billing" value={swapSite.dynamicTariffLabel} />
        </AppCard>
      ) : null}

      {state.driverMode === 'Fleet' ? (
        <AppCard style={styles.fleetCard}>
          <SectionTitle title="Fleet corridor" subtitle="Heavy-duty depots and corporate-ready bays stay visible for commercial routing." />
          {heavyDutySites.map((site) => (
            <Text key={site.id} style={styles.timelineItem}>
              {site.name} * {site.powerLabel} * {site.dynamicTariffLabel}
            </Text>
          ))}
        </AppCard>
      ) : null}

      <View style={styles.actionStack}>
        <AppButton
          label="Reserve primary bay"
          onPress={() => {
            actions.selectSite(primaryStop.id);
            router.push('/reserve');
          }}
        />
        <AppButton
          label="Review energy fallback"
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
  swapCard: {
    backgroundColor: 'rgba(108, 140, 255, 0.08)',
  },
  fleetCard: {
    backgroundColor: 'rgba(48, 229, 161, 0.08)',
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
