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
import { AppLanguage, DriverMode } from '@/src/types/app';
import { formatDistance, formatMinutes } from '@/src/utils/format';

const languages: AppLanguage[] = ['English', 'Hindi', 'Tamil', 'Kannada'];
const driverModes: DriverMode[] = ['Consumer', 'Fleet'];

export default function PulseScreen() {
  const router = useRouter();
  const { actions, selectedVehicle, sites, state, vehicles } = useAppState();

  const compatibleSites = sites.filter((site) => site.compatibleModes.includes(selectedVehicle.mode));
  const swapSite = compatibleSites.find((site) => Boolean(site.swapInventoryLabel));

  if (!state.onboardingComplete) {
    return (
      <ScreenShell
        title="Smart onboarding"
        subtitle="Fast, regional, and vehicle-aware. This first-run flow now matches the premium EV journey you outlined.">
        <View style={styles.heroFrame}>
          <LinearGradient colors={gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroGradient}>
            <Badge label="Phase 1" tone="success" />
            <Text style={styles.heroTitle}>Set up your language, your vehicle, and the charging methods that should just work.</Text>
            <Text style={styles.heroBody}>
              The app prepares Smart Garage, Fleet Mode, Auto Charge, offline BLE or NFC fallback, and payment assurance before the first session begins.
            </Text>
          </LinearGradient>
        </View>

        <AppCard>
          <SectionTitle title="Choose language" subtitle="Multi-lingual support for regional Indian users and drivers." />
          <View style={styles.selectionWrap}>
            {languages.map((language) => {
              const active = state.language === language;
              return (
                <Pressable
                  key={language}
                  onPress={() => actions.setLanguage(language)}
                  style={[styles.chip, active && styles.chipActive]}>
                  <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>{language}</Text>
                </Pressable>
              );
            })}
          </View>
        </AppCard>

        <AppCard>
          <SectionTitle title="Choose profile" subtitle="Consumer mode for personal use, Fleet mode for employer-linked billing and telematics." />
          <View style={styles.selectionColumn}>
            {driverModes.map((mode) => {
              const active = state.driverMode === mode;
              return (
                <Pressable
                  key={mode}
                  onPress={() => actions.setDriverMode(mode)}
                  style={[styles.modeCard, active && styles.modeCardActive]}>
                  <Text style={[styles.modeTitle, active && styles.modeTitleActive]}>{mode}</Text>
                  <Text style={textStyles.bodyMuted}>
                    {mode === 'Consumer'
                      ? 'Personal charging, UPI AutoPay, and a vehicle-specific Smart Garage.'
                      : `Corporate billing, telematics sync, and depot-level routing via ${state.corporateBillingLabel}.`}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </AppCard>

        <AppCard>
          <SectionTitle title="Smart Garage" subtitle="Only compatible chargers and speed bands will show later." />
          <View style={styles.selectionColumn}>
            {vehicles.map((vehicle) => {
              const active = selectedVehicle.id === vehicle.id;
              return (
                <Pressable
                  key={vehicle.id}
                  onPress={() => actions.selectVehicle(vehicle.id)}
                  style={[styles.modeCard, active && styles.modeCardActive]}>
                  <Text style={[styles.modeTitle, active && styles.modeTitleActive]}>{vehicle.name}</Text>
                  <Text style={textStyles.bodyMuted}>
                    {vehicle.connector} connector * up to {vehicle.maxChargingKw} kW * {vehicle.profileNote}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </AppCard>

        <AppCard>
          <SectionTitle title="Frictionless charging" subtitle="Prepare the features that avoid dead spots and tap-heavy flows later." />
          <View style={styles.selectionColumn}>
            <Pressable onPress={actions.toggleAutoCharge} style={[styles.modeCard, state.autoChargeEnabled && styles.modeCardActive]}>
              <Text style={[styles.modeTitle, state.autoChargeEnabled && styles.modeTitleActive]}>Auto Charge</Text>
              <Text style={textStyles.bodyMuted}>
                {state.autoChargeEnabled
                  ? `Enabled for ${selectedVehicle.name} via linked hardware ID.`
                  : 'Turn on plug-and-charge for zero-click starts.'}
              </Text>
            </Pressable>
            <Pressable onPress={actions.toggleOfflineReady} style={[styles.modeCard, state.offlineModeReady && styles.modeCardActive]}>
              <Text style={[styles.modeTitle, state.offlineModeReady && styles.modeTitleActive]}>Offline charging mode</Text>
              <Text style={textStyles.bodyMuted}>
                {state.offlineModeReady
                  ? `BLE or NFC fallback is armed for basements and low-signal corridors.`
                  : 'Enable BLE and NFC session authorization for patchy connectivity.'}
              </Text>
            </Pressable>
          </View>
        </AppCard>

        <AppCard style={styles.supportCard}>
          <SectionTitle title="Accessibility and support" />
          <Text style={textStyles.bodyMuted}>{state.accessibilityLabel}</Text>
          <Text style={textStyles.bodyMuted}>24/7 concierge diagnostics and remote session support are included in the flow.</Text>
        </AppCard>

        <AppButton label="Finish onboarding and open Pulse" onPress={actions.completeOnboarding} />
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      title="Your charging pulse"
      subtitle="Discovery is now tuned for Indian EV consumers and fleet drivers, with compatibility, trust, and wait-risk made visible upfront.">
      <View style={styles.heroFrame}>
        <LinearGradient colors={gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroGradient}>
          <View style={styles.heroTopRow}>
            <Badge label={state.membershipTier} tone="success" />
            <Text style={styles.heroMeta}>Map load target 284 ms</Text>
          </View>
          <Text style={styles.heroTitle}>See only the chargers that can actually serve this vehicle profile.</Text>
          <Text style={styles.heroBody}>
            The map layer is optimized for connector compatibility, live status, crowd reliability, and real queue pressure before the drive even starts.
          </Text>
          <View style={styles.metricRow}>
            <Metric label="Battery" value={`${selectedVehicle.batteryPercent}%`} />
            <Metric label="Range" value={`${selectedVehicle.rangeKm} km`} />
            <Metric label="Tickets" value={`${state.conciergeTickets.length}`} />
          </View>
        </LinearGradient>
      </View>

      <AppCard style={styles.mapCard}>
        <SectionTitle title="Live map legend" subtitle="Color-coded status keeps discovery simple under pressure." />
        <View style={styles.legendWrap}>
          <Text style={styles.legendChip}>Ready</Text>
          <Text style={styles.legendChip}>Tight</Text>
          <Text style={styles.legendChip}>Watchlist</Text>
          <Text style={styles.legendChip}>Filtered for {selectedVehicle.connector}</Text>
        </View>
      </AppCard>

      <AppCard style={styles.nextMoveCard}>
        <SectionTitle
          title="Recommended next move"
          subtitle="Open the route planner or jump straight into slot booking from the best live site."
        />
        <Text style={styles.nextMoveTitle}>{compatibleSites[0]?.name ?? 'Preferred charging site'}</Text>
        <Text style={textStyles.bodyMuted}>
          Closest high-confidence stop with reliability {compatibleSites[0]?.communityScore ?? 4.8}/5, washrooms, food, and low wait risk.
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

      {swapSite && (selectedVehicle.supportsSwap || state.driverMode === 'Fleet') ? (
        <AppCard style={styles.swapCard}>
          <Badge label="Swap mode" tone="info" />
          <Text style={styles.nextMoveTitle}>{swapSite.name}</Text>
          <Text style={textStyles.bodyMuted}>
            {swapSite.swapInventoryLabel} with under {swapSite.swapTurnaroundMinutes} minutes turnaround for commercial drivers and 2W users.
          </Text>
        </AppCard>
      ) : null}

      <SectionTitle title="Smart Garage" subtitle="Switching vehicles immediately changes connector filters and route logic." />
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
                <Text style={[styles.vehicleMeta, active && styles.vehicleMetaActive]}>{vehicle.maxChargingKw} kW</Text>
                <Text style={[styles.vehicleMeta, active && styles.vehicleMetaActive]}>{vehicle.supportsSwap ? 'Swap ready' : 'Plug ready'}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <SectionTitle title="Relevant charging sites" subtitle="Only charger rooms compatible with the selected vehicle are shown." />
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
            <Metric label="Wait" value={formatMinutes(site.waitMinutes)} />
          </View>
          <Text style={styles.siteNotes}>{site.notes}</Text>
          <View style={styles.metaWrap}>
            <Text style={styles.metaChip}>{site.powerLabel}</Text>
            <Text style={styles.metaChip}>{site.dynamicTariffLabel}</Text>
            <Text style={styles.metaChip}>{site.communityScore}/5 community</Text>
            <Text style={styles.metaChip}>{site.amenities.slice(0, 2).join(' * ')}</Text>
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
  selectionWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  selectionColumn: {
    gap: spacing.sm,
  },
  chip: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    backgroundColor: palette.surfaceMuted,
  },
  chipActive: {
    borderColor: palette.primary,
    backgroundColor: 'rgba(48, 229, 161, 0.14)',
  },
  chipLabel: {
    color: palette.text,
    fontFamily: fonts.bodyStrong,
    fontSize: 14,
  },
  chipLabelActive: {
    color: palette.primary,
  },
  modeCard: {
    minHeight: 72,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    padding: spacing.md,
    gap: spacing.xs,
  },
  modeCardActive: {
    borderColor: 'rgba(48, 229, 161, 0.35)',
    backgroundColor: 'rgba(48, 229, 161, 0.09)',
  },
  modeTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 20,
    lineHeight: 24,
  },
  modeTitleActive: {
    color: palette.primary,
  },
  supportCard: {
    backgroundColor: 'rgba(108, 140, 255, 0.08)',
  },
  mapCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  legendWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  legendChip: {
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
  swapCard: {
    backgroundColor: 'rgba(108, 140, 255, 0.08)',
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
