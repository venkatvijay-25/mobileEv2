import { LinearGradient } from 'expo-linear-gradient';
import { usePathname, useRouter, useSegments } from 'expo-router';
import { useFocusEffect, useScrollToTop } from '@react-navigation/native';
import React, { ReactNode, useCallback, useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { fonts, gradients, palette, radii, shadows, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { clampProgress } from '@/src/utils/format';

type ScreenShellProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  scroll?: boolean;
};

export function ScreenShell({
  title,
  subtitle,
  children,
  footer,
  scroll = true,
}: ScreenShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { hydrated, state } = useAppState();
  const insets = useSafeAreaInsets();
  const segments = useSegments();
  const scrollRef = useRef<ScrollView | null>(null);
  const insideTabs = segments.includes('(tabs)');
  const bottomPadding = spacing.xxxl + insets.bottom + (insideTabs ? 108 : spacing.lg);
  const footerPadding = 188 + insets.bottom;
  const normalizedPath = pathname === '/(tabs)' ? '/' : pathname;
  const onboardingGuardActive =
    hydrated && !state.onboardingComplete && normalizedPath !== '/';

  useScrollToTop(scrollRef);

  useEffect(() => {
    if (onboardingGuardActive) {
      router.replace('/');
    }
  }, [onboardingGuardActive, router]);

  useFocusEffect(
    useCallback(() => {
      if (!scroll) {
        return undefined;
      }

      const frame = requestAnimationFrame(() => {
        scrollRef.current?.scrollTo({ x: 0, y: 0, animated: false });
      });

      return () => cancelAnimationFrame(frame);
    }, [scroll])
  );

  const content = (
    <>
      <View style={styles.header}>
        <View style={styles.eyebrowRow}>
          <View style={styles.eyebrowPill}>
            <Text style={styles.eyebrowPillText}>VoltFlow Reserve</Text>
          </View>
          <View style={styles.eyebrowGhost}>
            <Text style={styles.eyebrowGhostText}>Members only</Text>
          </View>
        </View>
        <Text style={textStyles.hero}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {children}
    </>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <View pointerEvents="none" style={styles.backdrop}>
        <LinearGradient colors={gradients.background} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.backdropFill} />
        <View style={[styles.glow, styles.glowPrimary]} />
        <View style={[styles.glow, styles.glowCobalt]} />
        <View style={[styles.glow, styles.glowAccent]} />
      </View>
      {onboardingGuardActive ? null : scroll ? (
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: footer ? footerPadding : bottomPadding },
          ]}
          showsVerticalScrollIndicator={false}>
          {content}
        </ScrollView>
      ) : (
        <View style={[styles.scrollContent, { paddingBottom: footer ? footerPadding : bottomPadding }]}>
          {content}
        </View>
      )}
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

export function AppCard({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  loading,
  disabled,
  style,
}: {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const textStyle =
    variant === 'primary'
      ? styles.buttonTextPrimary
      : variant === 'secondary'
        ? styles.buttonTextSecondary
        : styles.buttonTextGhost;

  const content = loading ? (
    <ActivityIndicator color={variant === 'ghost' ? palette.text : palette.text} />
  ) : (
    <Text style={[styles.buttonText, textStyle]}>{label}</Text>
  );

  if (variant === 'primary') {
    return (
      <Pressable disabled={disabled || loading} onPress={onPress} style={style}>
        <LinearGradient
          colors={gradients.primaryButton}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.button, styles.primaryButton, disabled && styles.disabledButton]}>
          {content}
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.button,
        variant === 'secondary' ? styles.secondaryButton : styles.ghostButton,
        disabled && styles.disabledButton,
        style,
      ]}>
      {content}
    </Pressable>
  );
}

export function Badge({
  label,
  tone = 'neutral',
}: {
  label: string;
  tone?: 'success' | 'warning' | 'danger' | 'neutral' | 'info';
}) {
  const toneStyle =
    tone === 'success'
      ? styles.badgeSuccess
      : tone === 'warning'
        ? styles.badgeWarning
        : tone === 'danger'
          ? styles.badgeDanger
          : tone === 'info'
            ? styles.badgeInfo
            : styles.badgeNeutral;

  return (
    <View style={[styles.badge, toneStyle]}>
      <Text style={styles.badgeText}>{label}</Text>
    </View>
  );
}

export function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={textStyles.sectionTitle}>{title}</Text>
      {subtitle ? <Text style={textStyles.bodyMuted}>{subtitle}</Text> : null}
    </View>
  );
}

export function InfoRow({
  label,
  value,
  valueStyle,
}: {
  label: string;
  value: string;
  valueStyle?: StyleProp<TextStyle>;
}) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, valueStyle]}>{value}</Text>
    </View>
  );
}

export function ProgressTrack({
  progress,
  leftLabel,
  rightLabel,
}: {
  progress: number;
  leftLabel?: string;
  rightLabel?: string;
}) {
  return (
    <View style={styles.progressWrap}>
      <View style={styles.progressTrack}>
        <LinearGradient
          colors={gradients.primaryButton}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.progressFill, { width: `${clampProgress(progress) * 100}%` }]}
        />
      </View>
      {(leftLabel || rightLabel) ? (
        <View style={styles.progressLabels}>
          <Text style={styles.progressLabel}>{leftLabel}</Text>
          <Text style={styles.progressLabel}>{rightLabel}</Text>
        </View>
      ) : null}
    </View>
  );
}

export function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.background,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  backdropFill: {
    ...StyleSheet.absoluteFillObject,
  },
  glow: {
    position: 'absolute',
    borderRadius: radii.pill,
  },
  glowPrimary: {
    width: 240,
    height: 240,
    top: -80,
    right: -44,
    backgroundColor: 'rgba(48, 229, 161, 0.12)',
  },
  glowCobalt: {
    width: 180,
    height: 180,
    top: 120,
    left: -70,
    backgroundColor: 'rgba(108, 140, 255, 0.1)',
  },
  glowAccent: {
    width: 230,
    height: 230,
    bottom: 120,
    right: -90,
    backgroundColor: 'rgba(214, 161, 93, 0.1)',
  },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    gap: spacing.lg,
  },
  header: {
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
  eyebrowRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  eyebrowPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.borderSoft,
  },
  eyebrowGhost: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: palette.borderSoft,
  },
  eyebrowPillText: {
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.85,
    textTransform: 'uppercase',
    color: palette.text,
  },
  eyebrowGhostText: {
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.85,
    textTransform: 'uppercase',
    color: palette.textSoft,
  },
  subtitle: {
    ...textStyles.body,
    color: palette.textMuted,
    maxWidth: '92%',
  },
  footer: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    backgroundColor: 'rgba(7, 11, 18, 0.92)',
  },
  card: {
    backgroundColor: palette.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    ...shadows.card,
  },
  button: {
    minHeight: 58,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    ...shadows.floating,
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: palette.borderStrong,
  },
  ghostButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: palette.borderSoft,
  },
  disabledButton: {
    opacity: 0.55,
  },
  buttonText: {
    fontFamily: fonts.bodyStrong,
    fontSize: 15,
    lineHeight: 20,
  },
  buttonTextPrimary: {
    color: '#04110D',
  },
  buttonTextSecondary: {
    color: palette.text,
  },
  buttonTextGhost: {
    color: palette.text,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
  },
  badgeNeutral: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  badgeSuccess: {
    backgroundColor: 'rgba(48, 229, 161, 0.16)',
  },
  badgeWarning: {
    backgroundColor: 'rgba(242, 185, 75, 0.16)',
  },
  badgeDanger: {
    backgroundColor: 'rgba(241, 119, 119, 0.16)',
  },
  badgeInfo: {
    backgroundColor: 'rgba(108, 140, 255, 0.16)',
  },
  badgeText: {
    fontFamily: fonts.labelStrong,
    fontSize: 10,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: palette.text,
  },
  sectionHeader: {
    gap: spacing.xs,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  infoLabel: {
    ...textStyles.bodyMuted,
    flex: 1,
  },
  infoValue: {
    flexShrink: 1,
    textAlign: 'right',
    color: palette.text,
    fontFamily: fonts.bodyStrong,
    fontSize: 14,
  },
  progressWrap: {
    gap: spacing.xs,
  },
  progressTrack: {
    height: 12,
    borderRadius: radii.pill,
    backgroundColor: palette.surfaceMuted,
    overflow: 'hidden',
  },
  progressFill: {
    height: 12,
    borderRadius: radii.pill,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontFamily: fonts.label,
    fontSize: 11,
    letterSpacing: 0.45,
    color: palette.textSoft,
  },
  metricCard: {
    flex: 1,
    minHeight: 96,
    backgroundColor: palette.glass,
    borderRadius: radii.md,
    padding: spacing.sm,
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: palette.borderSoft,
  },
  metricValue: {
    ...textStyles.metric,
  },
  metricLabel: {
    ...textStyles.bodyMuted,
    fontSize: 13,
  },
});
