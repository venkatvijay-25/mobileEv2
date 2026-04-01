import { useLocalSearchParams, useRouter } from 'expo-router';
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
import { fonts, palette, radii, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatCurrency, formatDistance, formatMinutes } from '@/src/utils/format';

export default function ChargerDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { actions, selectedVehicle, sites } = useAppState();

  const site = sites.find((item) => item.id === id) ?? sites[0];
  const compatible = site.compatibleModes.includes(selectedVehicle.mode);

  return (
    <ScreenShell
      title="Charging room"
      subtitle="This detail view is meant to feel like selecting a premium room, not just a plug.">
      <AppCard style={styles.heroCard}>
        <View style={styles.headerRow}>
          <View style={styles.headerCopy}>
            <Badge
              label={site.status}
              tone={site.status === 'Ready' ? 'success' : site.status === 'Tight' ? 'warning' : 'danger'}
            />
            <Text style={styles.siteTitle}>{site.name}</Text>
            <Text style={textStyles.bodyMuted}>
              {site.district} * {site.address}
            </Text>
          </View>
          <Metric label="Trust" value={`${site.reliability}%`} />
        </View>
        <View style={styles.metricRow}>
          <Metric label="Distance" value={formatDistance(site.distanceKm)} />
          <Metric label="ETA" value={formatMinutes(site.etaMinutes)} />
          <Metric label="Queue" value={formatMinutes(site.waitMinutes)} />
        </View>
      </AppCard>

      <AppCard>
        <SectionTitle title="Compatibility and pricing" />
        <InfoRow label="Vehicle profile" value={selectedVehicle.name} />
        <InfoRow label="Compatibility" value={compatible ? 'Ready to host' : 'Not ideal for this profile'} />
        <InfoRow label="Connectors" value={site.connectors.join(', ')} />
        <InfoRow label="Power" value={site.powerLabel} />
        <InfoRow label="Energy price" value={`${formatCurrency(site.pricePerKwh)}/kWh`} />
        <InfoRow label="Concierge ETA" value={`${site.conciergeEtaMinutes} min`} />
      </AppCard>

      <AppCard>
        <SectionTitle title="Room notes and amenities" />
        <View style={styles.amenitiesWrap}>
          {site.amenities.map((amenity) => (
            <Text key={amenity} style={styles.amenityChip}>
              {amenity}
            </Text>
          ))}
        </View>
        <Text style={styles.notes}>{site.notes}</Text>
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label={site.reservable ? 'Reserve this room' : 'Send to journey'}
          onPress={() => {
            actions.selectSite(site.id);
            router.push(site.reservable ? '/reserve' : '/(tabs)/journey');
          }}
        />
        <AppButton
          label="Open journey"
          variant="secondary"
          onPress={() => {
            actions.selectSite(site.id);
            router.push('/(tabs)/journey');
          }}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: 'rgba(108, 140, 255, 0.08)',
  },
  headerRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  headerCopy: {
    flex: 1,
    gap: spacing.xs,
  },
  siteTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 26,
    lineHeight: 30,
  },
  metricRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  amenitiesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  amenityChip: {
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
  notes: {
    color: palette.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
  },
  actionStack: {
    gap: spacing.sm,
  },
});
