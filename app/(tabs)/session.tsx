import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  InfoRow,
  Metric,
  ProgressTrack,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { fonts, gradients, palette, radii, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatCurrency, formatMinutes } from '@/src/utils/format';

export default function SessionScreen() {
  const router = useRouter();
  const { actions, selectedSite, state } = useAppState();
  const { liveSession, reservation } = state;

  if (!liveSession) {
    return (
      <ScreenShell
        title="Session suite"
        subtitle="This tab handles the premium pre-charge handoff as well as the live charging state.">
        {reservation ? (
          <AppCard style={styles.prepCard}>
            <Badge label="Reservation active" tone="success" />
            <Text style={styles.blockTitle}>Your bay is being held at {selectedSite.name}.</Text>
            <Text style={textStyles.bodyMuted}>
              Arrival is treated as a premium handoff instead of a hidden intermediary step.
            </Text>
            <InfoRow label="Bay" value={reservation.bayLabel} />
            <InfoRow label="Window" value={reservation.windowLabel} />
            <InfoRow label="Valid until" value={reservation.validUntil} />
            <View style={styles.actionStack}>
              <AppButton label="Open arrival handoff" onPress={() => router.push('/arrival')} />
              <AppButton
                label="Open concierge"
                variant="secondary"
                onPress={() => router.push('/(tabs)/concierge')}
              />
            </View>
          </AppCard>
        ) : (
          <AppCard>
            <Badge label="No active charge" tone="neutral" />
            <Text style={styles.blockTitle}>No live charging session right now.</Text>
            <Text style={textStyles.bodyMuted}>
              Start from the Pulse tab for recommendations or go straight to the Journey composer.
            </Text>
            <View style={styles.actionStack}>
              <AppButton label="Open pulse" onPress={() => router.push('/(tabs)')} />
              <AppButton
                label="Open journey"
                variant="ghost"
                onPress={() => router.push('/(tabs)/journey')}
              />
            </View>
          </AppCard>
        )}
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      title="Live charging suite"
      subtitle="The live session is designed like a premium cockpit, not a technical dashboard.">
      <View style={styles.heroFrame}>
        <LinearGradient colors={gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroGradient}>
          <View style={styles.heroHeader}>
            <View style={styles.heroCopy}>
              <Badge label="Charging live" tone="success" />
              <Text style={styles.heroTitle}>{selectedSite.name}</Text>
              <Text style={styles.heroBody}>
                {liveSession.bayLabel} * {selectedSite.powerLabel}
              </Text>
            </View>
            <View style={styles.socOrb}>
              <Text style={styles.socValue}>{liveSession.socNow}%</Text>
              <Text style={styles.socLabel}>SOC</Text>
            </View>
          </View>
          <ProgressTrack
            progress={liveSession.progress}
            leftLabel={`${liveSession.socStart}% start`}
            rightLabel={`${liveSession.targetSoc}% target`}
          />
          <View style={styles.metricRow}>
            <Metric label="Elapsed" value={formatMinutes(liveSession.elapsedMinutes)} />
            <Metric label="Power" value={`${liveSession.powerKw} kW`} />
            <Metric label="Spend" value={formatCurrency(liveSession.costInr)} />
          </View>
        </LinearGradient>
      </View>

      <AppCard>
        <SectionTitle title="Session confidence" />
        <InfoRow label="Reliability" value={`${selectedSite.reliability}%`} />
        <InfoRow label="Concierge SLA" value={`${selectedSite.conciergeEtaMinutes} min`} />
        <InfoRow label="Connector" value={selectedSite.connectors.join(', ')} />
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="Finish and open receipt"
          onPress={() => {
            actions.finishSession();
            router.push('/receipt');
          }}
        />
        <AppButton
          label="Report an issue"
          variant="secondary"
          onPress={() => {
            actions.openConciergeTicket(
              'Live session concern',
              `Driver requested help during a live session at ${selectedSite.name}.`
            );
            router.push('/(tabs)/concierge');
          }}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  prepCard: {
    backgroundColor: 'rgba(48, 229, 161, 0.08)',
  },
  blockTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 24,
    lineHeight: 28,
  },
  heroFrame: {
    borderRadius: radii.xl,
    overflow: 'hidden',
  },
  heroGradient: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  heroHeader: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  heroCopy: {
    flex: 1,
    gap: spacing.xs,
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
  },
  socOrb: {
    width: 112,
    height: 112,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: palette.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xxs,
  },
  socValue: {
    color: palette.text,
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 32,
  },
  socLabel: {
    color: palette.textSoft,
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  metricRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionStack: {
    gap: spacing.sm,
  },
});
