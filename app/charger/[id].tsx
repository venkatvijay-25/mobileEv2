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
  const { actions, selectedVehicle, sites, state } = useAppState();

  const site = sites.find((item) => item.id === id) ?? sites[0];
  const compatible = site.compatibleModes.includes(selectedVehicle.mode);
  const autoChargeReady = site.supportsAutoCharge && state.autoChargeEnabled && selectedVehicle.autoChargeLinked;

  return (
    <ScreenShell
      title="Station readiness"
      subtitle="The detail page now combines compatibility, reliability, access methods, and pricing so drivers can commit with confidence.">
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
          <Metric label="Community" value={`${site.communityScore}/5`} />
        </View>
        <View style={styles.metricRow}>
          <Metric label="Distance" value={formatDistance(site.distanceKm)} />
          <Metric label="ETA" value={formatMinutes(site.etaMinutes)} />
          <Metric label="Queue" value={formatMinutes(site.waitMinutes)} />
        </View>
        <Text style={styles.notes}>{site.notes}</Text>
      </AppCard>

      <AppCard>
        <SectionTitle title="Compatibility and access" subtitle="Everything required to start the session, including dead-zone recovery." />
        <InfoRow label="Vehicle profile" value={selectedVehicle.name} />
        <InfoRow label="Compatibility" value={compatible ? 'Ready to host' : 'Not ideal for this profile'} />
        <InfoRow label="Connectors" value={site.connectors.join(', ')} />
        <InfoRow label="Power" value={site.powerLabel} />
        <InfoRow
          label="Auto Charge"
          value={
            autoChargeReady
              ? 'Armed for plug-and-charge'
              : site.supportsAutoCharge
                ? 'Supported after linking vehicle ID'
                : 'Manual start required'
          }
        />
        <InfoRow label="Offline auth" value={site.offlineAuthModes.join(', ')} />
        <InfoRow
          label="QR and RFID"
          value={`${site.supportsQr ? 'QR' : 'No QR'} * ${site.supportsRfid ? 'RFID ready' : 'App only'}`}
        />
        <InfoRow label="Heavy-duty routing" value={site.heavyDutyReady ? 'Depot and bus capable' : 'Passenger EV oriented'} />
      </AppCard>

      <AppCard>
        <SectionTitle title="Pricing and policies" />
        <InfoRow label="Dynamic tariff" value={site.dynamicTariffLabel} />
        <InfoRow label="Base price" value={site.pricePerKwh ? `${formatCurrency(site.pricePerKwh)}/kWh` : 'Swap-cycle billing'} />
        <InfoRow label="Idling fee" value={site.idlingFeeLabel} />
        <InfoRow label="Concierge ETA" value={`${site.conciergeEtaMinutes} min`} />
        <InfoRow label="Last verified" value={site.lastVerified} />
      </AppCard>

      <AppCard>
        <SectionTitle title="Amenities and reliability" />
        <View style={styles.amenitiesWrap}>
          {site.amenities.map((amenity) => (
            <Text key={amenity} style={styles.amenityChip}>
              {amenity}
            </Text>
          ))}
        </View>
        {site.swapInventoryLabel ? <InfoRow label="Swap inventory" value={site.swapInventoryLabel} /> : null}
        <InfoRow label="Crowd confidence" value={`${site.reliability}% uptime * ${site.communityScore}/5 community`} />
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label={site.reservable ? 'Book slot and arrival code' : 'Plan route to site'}
          onPress={() => {
            actions.selectSite(site.id);
            router.push(site.reservable ? '/reserve' : '/(tabs)/journey');
          }}
        />
        <AppButton
          label="Open route planner"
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
