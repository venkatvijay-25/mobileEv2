import { StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { fonts, palette, radii, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';

const quickServices = [
  {
    title: 'Handshake diagnostics',
    summary: 'Remote checks for BLE, NFC, QR, RFID, and charger handshake failures.',
  },
  {
    title: 'Instant refund desk',
    summary: 'Fast intervention if payment succeeds but charging does not.',
  },
  {
    title: 'Blocked bay or ICEing',
    summary: 'For blocked chargers, expired holds, and arrival confusion at busy sites.',
  },
  {
    title: 'Fleet escalation',
    summary: 'Corporate billing, depot queues, and telematics-linked fleet support.',
  },
];

export default function ConciergeScreen() {
  const { actions, state } = useAppState();

  return (
    <ScreenShell
      title="Support and diagnostics"
      subtitle="Support is designed around real charging failures in India, from dead-zone starts to instant refunds and fleet escalations.">
      <AppCard style={styles.heroCard}>
        <Badge label={`${state.language} support`} tone="info" />
        <Text style={styles.heroTitle}>24/7 help is available across charging, payment, and hardware diagnostics without leaving the app.</Text>
        <Text style={textStyles.bodyMuted}>
          The desk supports regional language help, accessibility-sensitive flows, remote diagnostics, and on-road escalations for consumer and fleet drivers.
        </Text>
        <AppButton
          label="Open new support ticket"
          onPress={() =>
            actions.openConciergeTicket(
              'Driver requested live support',
              'Opened directly from the diagnostics desk.'
            )
          }
        />
      </AppCard>

      <SectionTitle title="Priority services" subtitle="Fast-entry help for the most common failure modes." />
      <View style={styles.serviceGrid}>
        {quickServices.map((service) => (
          <AppCard key={service.title} style={styles.serviceCard}>
            <Text style={styles.serviceTitle}>{service.title}</Text>
            <Text style={textStyles.bodyMuted}>{service.summary}</Text>
            <AppButton
              label="Start"
              variant="secondary"
              onPress={() => actions.openConciergeTicket(service.title, service.summary)}
            />
          </AppCard>
        ))}
      </View>

      <SectionTitle title="Active desk" subtitle="Existing issues remain visible and human." />
      {state.conciergeTickets.map((ticket) => (
        <AppCard key={ticket.id}>
          <View style={styles.ticketHeader}>
            <View style={styles.ticketCopy}>
              <Text style={styles.ticketTitle}>{ticket.title}</Text>
              <Text style={textStyles.bodyMuted}>{ticket.summary}</Text>
            </View>
            <Badge
              label={ticket.status}
              tone={
                ticket.status === 'Resolved'
                  ? 'success'
                  : ticket.status === 'In progress'
                    ? 'warning'
                    : 'info'
              }
            />
          </View>
          <Text style={styles.ticketEta}>{ticket.etaLabel}</Text>
        </AppCard>
      ))}

      <AppCard style={styles.escalationCard}>
        <SectionTitle title="Support channels" subtitle="Human help stays concrete and easy to trust." />
        <View style={styles.escalationList}>
          <Text style={styles.escalationItem}>Direct support line: 1800-555-VOLT</Text>
          <Text style={styles.escalationItem}>WhatsApp help desk: under 4 minutes average response</Text>
          <Text style={styles.escalationItem}>Remote diagnostics: charger handshake checks and station telemetry triggers</Text>
          <Text style={styles.escalationItem}>Roadside escalation: dispatched inside 12 minutes average</Text>
        </View>
      </AppCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: 'rgba(108, 140, 255, 0.08)',
  },
  heroTitle: {
    color: palette.text,
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 34,
    letterSpacing: -0.9,
  },
  serviceGrid: {
    gap: spacing.sm,
  },
  serviceCard: {
    gap: spacing.md,
  },
  serviceTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 22,
    lineHeight: 26,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  ticketCopy: {
    flex: 1,
    gap: spacing.xxs,
  },
  ticketTitle: {
    color: palette.text,
    fontFamily: fonts.bodyStrong,
    fontSize: 16,
  },
  ticketEta: {
    color: palette.textSoft,
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: palette.surfaceMuted,
    alignSelf: 'flex-start',
  },
  escalationCard: {
    backgroundColor: 'rgba(214, 161, 93, 0.08)',
  },
  escalationList: {
    gap: spacing.sm,
  },
  escalationItem: {
    color: palette.text,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
});
