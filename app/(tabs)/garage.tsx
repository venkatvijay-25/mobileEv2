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
import { fonts, palette, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { AppLanguage, DriverMode } from '@/src/types/app';

const languages: AppLanguage[] = ['English', 'Hindi', 'Tamil', 'Kannada'];
const driverModes: DriverMode[] = ['Consumer', 'Fleet'];

export default function GarageScreen() {
  const router = useRouter();
  const { actions, selectedVehicle, sites, state, vehicles } = useAppState();

  return (
    <ScreenShell
      title="Smart garage"
      subtitle="Garage is now the control room for vehicle identity, driver mode, payment access, and fleet readiness.">
      <AppCard style={styles.heroCard}>
        <Badge label={state.driverMode} tone="success" />
        <Text style={styles.heroTitle}>{selectedVehicle.name}</Text>
        <Text style={textStyles.bodyMuted}>
          {selectedVehicle.connector} connector * {selectedVehicle.rangeKm} km range * {selectedVehicle.batteryPercent}% battery
        </Text>
        <View style={styles.metricRow}>
          <Metric label="Saved places" value={`${state.savedPlaces.length}`} />
          <Metric label="Payment methods" value={`${state.paymentMethods.length}`} />
          <Metric label="Fleet vehicles" value={`${state.fleetVehicles.length}`} />
        </View>
      </AppCard>

      <AppCard>
        <SectionTitle title="Driver profile" subtitle="Switch between consumer and fleet behavior without leaving the app." />
        <View style={styles.selectionWrap}>
          {driverModes.map((mode) => {
            const active = state.driverMode === mode;
            return (
              <Pressable key={mode} onPress={() => actions.setDriverMode(mode)} style={[styles.selector, active && styles.selectorActive]}>
                <Text style={[styles.selectorTitle, active && styles.selectorTitleActive]}>{mode}</Text>
                <Text style={textStyles.bodyMuted}>
                  {mode === 'Consumer' ? 'Personal UPI and card billing' : state.corporateBillingLabel}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </AppCard>

      <AppCard>
        <SectionTitle title="Language and accessibility" subtitle="Regional support and WCAG guardrails stay visible after onboarding too." />
        <View style={styles.languageWrap}>
          {languages.map((language) => {
            const active = state.language === language;
            return (
              <Pressable key={language} onPress={() => actions.setLanguage(language)} style={[styles.languageChip, active && styles.languageChipActive]}>
                <Text style={[styles.languageLabel, active && styles.languageLabelActive]}>{language}</Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={textStyles.bodyMuted}>{state.accessibilityLabel}</Text>
      </AppCard>

      <SectionTitle title="Vehicle roster" subtitle="Smart Garage profiles drive connector filtering, route planning, and Auto Charge eligibility." />
      {vehicles.map((vehicle) => {
        const active = vehicle.id === selectedVehicle.id;
        return (
          <Pressable key={vehicle.id} onPress={() => actions.selectVehicle(vehicle.id)} style={[styles.selector, active && styles.selectorActive]}>
            <Text style={[styles.selectorTitle, active && styles.selectorTitleActive]}>{vehicle.name}</Text>
            <Text style={textStyles.bodyMuted}>
              {vehicle.connector} * up to {vehicle.maxChargingKw} kW * {vehicle.profileNote}
            </Text>
            <Text style={styles.metaLine}>
              {vehicle.autoChargeLinked ? 'Auto Charge linked' : 'Auto Charge not linked'} * {vehicle.rfidLabel ?? 'No RFID paired'} * {vehicle.supportsSwap ? 'Swap ready' : 'Plug ready'}
            </Text>
          </Pressable>
        );
      })}

      <SectionTitle title="Fleet lane" subtitle="Operational visibility for employer-linked vehicles and corporate charging." />
      {state.fleetVehicles.map((vehicle) => (
        <AppCard key={vehicle.id}>
          <View style={styles.rowHeader}>
            <View style={styles.rowCopy}>
              <Text style={styles.rowTitle}>{vehicle.name}</Text>
              <Text style={textStyles.bodyMuted}>{vehicle.nextAssignment}</Text>
              <Text style={styles.metaLine}>{vehicle.telematicsStatus}</Text>
            </View>
            <Badge label={`${vehicle.liveSoc}% SOC`} tone="info" />
          </View>
        </AppCard>
      ))}

      <SectionTitle title="Access stack" subtitle="Fast-start tools for real charging environments." />
      <AppCard>
        <View style={styles.rowHeader}>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>Auto Charge</Text>
            <Text style={textStyles.bodyMuted}>Link vehicle identity so charging can begin as soon as the cable is plugged in.</Text>
          </View>
          <Badge label={state.autoChargeEnabled ? 'On' : 'Off'} tone={state.autoChargeEnabled ? 'success' : 'neutral'} />
        </View>
      </AppCard>
      <AppCard>
        <View style={styles.rowHeader}>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>Offline BLE and NFC</Text>
            <Text style={textStyles.bodyMuted}>Protect deep-basement and low-signal stations from broken check-in flows.</Text>
          </View>
          <Badge label={state.offlineModeReady ? 'Ready' : 'Disabled'} tone={state.offlineModeReady ? 'success' : 'warning'} />
        </View>
        <Text style={styles.metaLine}>Paired RFID: {state.pairedRfidLabel}</Text>
      </AppCard>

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
                {method.preferred ? 'Preferred exact-billing route for new sessions.' : 'Available in the payment stack.'}
              </Text>
            </View>
            <Badge
              label={method.type === 'UPI' && method.autoPayEnabled ? 'UPI AutoPay' : method.type}
              tone={method.preferred ? 'success' : 'neutral'}
            />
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
          <AppButton label="Open payments" onPress={() => router.push('/wallet')} />
          <AppButton label="Open support" variant="secondary" onPress={() => router.push('/(tabs)/concierge')} />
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
  selectionWrap: {
    gap: spacing.sm,
  },
  selector: {
    minHeight: 72,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: spacing.md,
    gap: spacing.xs,
  },
  selectorActive: {
    borderColor: 'rgba(48, 229, 161, 0.35)',
    backgroundColor: 'rgba(48, 229, 161, 0.08)',
  },
  selectorTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 20,
    lineHeight: 24,
  },
  selectorTitleActive: {
    color: palette.primary,
  },
  languageWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  languageChip: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  languageChipActive: {
    borderColor: 'rgba(48, 229, 161, 0.35)',
    backgroundColor: 'rgba(48, 229, 161, 0.08)',
  },
  languageLabel: {
    color: palette.text,
    fontFamily: fonts.bodyStrong,
    fontSize: 14,
  },
  languageLabelActive: {
    color: palette.primary,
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
  metaLine: {
    color: palette.textSoft,
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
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
