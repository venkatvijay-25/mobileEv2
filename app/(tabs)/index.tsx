import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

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
import { formatCurrency, formatDistance, formatMinutes } from '@/src/utils/format';

export default function PulseScreen() {
  const router = useRouter();
  const { actions, selectedVehicle, sites, state, vehicles } = useAppState();

  const compatibleSites = sites.filter((site) => site.compatibleModes.includes(selectedVehicle.mode));

  return (
    <ScreenShell
      title="Your charging pulse"
      subtitle="A calmer, higher-status command center built to recommend the next move before the user asks for it.">
      <View style={styles.heroFrame}>
        <LinearGradient colors={gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroGradient}>
          <View style={styles.heroTopRow}>
            <Badge label={state.membershipTier} tone="success" />
            <Text style={styles.heroMeta}>Tonight route confidence 97</Text>
          </View>
          <Text style={styles.heroTitle}>Reserve the next bay before range anxiety has a chance to arrive.</Text>
          <Text style={styles.heroBody}>
            VoltFlow Reserve behaves more like a premium mobility club: charging, support, route planning, and payment assurance all sit in one polished flow.
          </Text>
          <View style={styles.metricRow}>
            <Metric label="Battery" value={`${selectedVehicle.batteryPercent}%`} />
            <Metric label="Range" value={`${selectedVehicle.rangeKm} km`} />
            <Metric label="Open tickets" value={`${state.conciergeTickets.length}`} />
          </View>
        </LinearGradient>
      </View>

      <AppCard style={styles.nextMoveCard}>
        <SectionTitle
          title="Recommended next move"
          subtitle="The app highlights one clean action path instead of five equal choices."
        />
        <Text style={styles.nextMoveTitle}>{compatibleSites[0]?.name ?? 'Preferred charging site'}</Text>
        <Text style={textStyles.bodyMuted}>
          Closest high-confidence stop with premium amenities, strong payment assurance, and fast concierge response.
        </Text>
        <View style={styles.actionRow}>
          <AppButton
            label="Open journey"
            onPress={() => router.push('/(tabs)/journey')}
            style={styles.actionButton}
          />
          <AppButton
            label="Open wallet"
            variant="secondary"
            onPress={() => router.push('/wallet')}
            style={styles.actionButton}
          />
        </View>
      </AppCard>

      <SectionTitle title="Vehicle roster" subtitle="Switch profiles and the shortlist re-ranks itself immediately." />
      <View style={styles.vehicleGrid}>
        {vehicles.map((vehicle) => {
          const active = vehicle.id === selectedVehicle.id;

          return (
            <Pressable
              key={vehicle.id}
              onPress={() => actions.selectVehicle(vehicle.id)}
              style={[styles.vehicleCard, active && styles.vehicleCardActive]}>
              <Text style={[styles.vehicleName, active && styles.vehicleNameActive]}>{vehicle.name}</Text>
              <Text style={styles.vehicleNote}>{vehicle.profileNote}</Text>
              <View style={styles.vehicleMetaRow}>
                <Text style={[styles.vehicleMeta, active && styles.vehicleMetaActive]}>{vehicle.connector}</Text>
                <Text style={[styles.vehicleMeta, active && styles.vehicleMetaActive]}>{vehicle.rangeKm} km</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <SectionTitle title="Curated charging rooms" subtitle="These are sorted for confidence, not just raw distance." />
      {compatibleSites.map((site, index) => (
        <AppCard key={site.id} style={index === 0 ? styles.featuredSiteCard : undefined}>
          <View style={styles.siteHeader}>
            <View style={styles.siteCopy}>
              <Text style={styles.siteTitle}>{site.name}</Text>
              <Text style={textStyles.bodyMuted}>
                {site.city} * {site.address}
              </Text>
            </View>
            <Badge
              label={site.status}
              tone={
                site.status === 'Ready'
                  ? 'success'
                  : site.status === 'Tight'
                    ? 'warning'
                    : 'danger'
              }
            />
          </View>
          <View style={styles.metricRow}>
            <Metric label="Distance" value={formatDistance(site.distanceKm)} />
            <Metric label="ETA" value={formatMinutes(site.etaMinutes)} />
            <Metric label="Price" value={formatCurrency(site.pricePerKwh)} />
          </View>
          <Text style={styles.siteNotes}>{site.notes}</Text>
          <View style={styles.metaWrap}>
            <Text style={styles.metaChip}>{site.powerLabel}</Text>
            <Text style={styles.metaChip}>{formatMinutes(site.waitMinutes)} queue</Text>
            <Text style={styles.metaChip}>Concierge in {site.conciergeEtaMinutes} min</Text>
          </View>
          <View style={styles.actionRow}>
            <AppButton
              label="View room"
              onPress={() => {
                actions.selectSite(site.id);
                router.push({
                  pathname: '/charger/[id]',
                  params: { id: site.id },
                });
              }}
              style={styles.actionButton}
            />
            <AppButton
              label="Plan route"
              variant="ghost"
              onPress={() => {
                actions.selectSite(site.id);
                router.push('/(tabs)/journey');
              }}
              style={styles.actionButton}
            />
          </View>
        </AppCard>
      ))}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroFrame: {
    borderRadius: radii.xl,
    overflow: 'hidden',
    shadowColor: palette.shadow,
    shadowOpacity: 0.32,
    shadowRadius: 34,
    shadowOffset: { width: 0, height: 20 },
    elevation: 18,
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
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: palette.text,
    fontFamily: fonts.display,
    fontSize: 36,
    lineHeight: 38,
    letterSpacing: -1.1,
  },
  heroBody: {
    color: palette.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
  },
  metricRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  nextMoveCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  nextMoveTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 24,
    lineHeight: 28,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
  vehicleGrid: {
    gap: spacing.sm,
  },
  vehicleCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    padding: spacing.md,
    gap: spacing.xs,
  },
  vehicleCardActive: {
    borderColor: 'rgba(48, 229, 161, 0.35)',
    backgroundColor: 'rgba(48, 229, 161, 0.09)',
  },
  vehicleName: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 22,
    lineHeight: 26,
  },
  vehicleNameActive: {
    color: palette.primary,
  },
  vehicleNote: {
    color: palette.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
  },
  vehicleMetaRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    flexWrap: 'wrap',
  },
  vehicleMeta: {
    color: palette.textSoft,
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: palette.surfaceMuted,
  },
  vehicleMetaActive: {
    color: palette.primary,
  },
  featuredSiteCard: {
    backgroundColor: 'rgba(17, 23, 35, 0.98)',
  },
  siteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  siteCopy: {
    flex: 1,
    gap: spacing.xxs,
  },
  siteTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 24,
    lineHeight: 28,
  },
  siteNotes: {
    color: palette.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
  },
  metaWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  metaChip: {
    color: palette.text,
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: palette.surfaceMuted,
  },
});
