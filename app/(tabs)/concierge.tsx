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
    title: 'Payment assurance',
    summary: 'Fast intervention if payment succeeds but charging does not.',
  },
  {
    title: 'Remote start assist',
    summary: 'Specialist support when the charging handshake stalls.',
  },
  {
    title: 'Arrival help',
    summary: 'For blocked bays, expired holds, or valet handoff confusion.',
  },
  {
    title: 'Roadside escalation',
    summary: 'Escalate into on-road support when the charging plan fails entirely.',
  },
];

export default function ConciergeScreen() {
  const { actions, state } = useAppState();

  return (
    <ScreenShell
      title="Concierge desk"
      subtitle="Support is reimagined here as a premium service layer that protects the member experience.">
      <AppCard style={styles.heroCard}>
        <Badge label="White-glove support" tone="info" />
        <Text style={styles.heroTitle}>Every failure mode routes into a more elevated recovery experience.</Text>
        <Text style={textStyles.bodyMuted}>
          This version avoids the generic support-center feel. It reads more like a service desk attached to a premium club.
        </Text>
        <AppButton
          label="Open concierge ticket"
          onPress={() =>
            actions.openConciergeTicket(
              'Member requested concierge support',
              'Opened directly from the concierge desk.'
            )
          }
        />
      </AppCard>

      <SectionTitle title="Priority services" subtitle="Fast-entry support actions for the most sensitive moments." />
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
        <SectionTitle title="Escalation line" subtitle="The premium version still makes human help feel concrete." />
        <View style={styles.escalationList}>
          <Text style={styles.escalationItem}>Direct member line: 1800-555-VOLT</Text>
          <Text style={styles.escalationItem}>WhatsApp desk: under 4 minutes average response</Text>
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
