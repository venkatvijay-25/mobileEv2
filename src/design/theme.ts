import { DefaultTheme, Theme } from '@react-navigation/native';
import { TextStyle, ViewStyle } from 'react-native';

export const palette = {
  background: '#070B12',
  backgroundElevated: '#0D121C',
  surface: 'rgba(15, 21, 32, 0.92)',
  surfaceMuted: 'rgba(255, 255, 255, 0.06)',
  surfaceStrong: 'rgba(255, 255, 255, 0.12)',
  glass: 'rgba(255, 255, 255, 0.08)',
  text: '#F7F8FA',
  textMuted: '#A9B1C0',
  textSoft: '#7F8A9E',
  primary: '#30E5A1',
  primaryDeep: '#0D8B62',
  secondary: '#6C8CFF',
  accent: '#D6A15D',
  accentSoft: 'rgba(214, 161, 93, 0.18)',
  success: '#30E5A1',
  warning: '#F2B94B',
  danger: '#F17777',
  borderSoft: 'rgba(255, 255, 255, 0.08)',
  borderStrong: 'rgba(255, 255, 255, 0.16)',
  shadow: 'rgba(0, 0, 0, 0.44)',
  tabBackdrop: 'rgba(9, 13, 20, 0.96)',
};

export const gradients = {
  background: ['#071018', '#0A111B', '#06080D'],
  hero: ['#102E2A', '#0A4C3C', '#0B1221'],
  cobalt: ['#161F40', '#213A7A'],
  accent: ['#2A2014', '#493620'],
  primaryButton: ['#0E8C63', '#30E5A1'],
};

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 52,
};

export const radii = {
  sm: 12,
  md: 18,
  lg: 28,
  xl: 36,
  pill: 999,
};

export const fonts = {
  display: 'SpaceGrotesk_700Bold',
  displaySoft: 'SpaceGrotesk_500Medium',
  title: 'Manrope_800ExtraBold',
  body: 'Manrope_500Medium',
  bodyStrong: 'Manrope_700Bold',
  label: 'SpaceGrotesk_500Medium',
  labelStrong: 'SpaceGrotesk_700Bold',
};

export const textStyles: Record<string, TextStyle> = {
  hero: {
    fontFamily: fonts.display,
    fontSize: 40,
    lineHeight: 42,
    letterSpacing: -1.2,
    color: palette.text,
  },
  heroCompact: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 35,
    letterSpacing: -0.8,
    color: palette.text,
  },
  title: {
    fontFamily: fonts.title,
    fontSize: 26,
    lineHeight: 30,
    letterSpacing: -0.5,
    color: palette.text,
  },
  sectionTitle: {
    fontFamily: fonts.title,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: -0.2,
    color: palette.text,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: palette.text,
  },
  bodyMuted: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: palette.textMuted,
  },
  label: {
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: palette.textSoft,
  },
  metric: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 34,
    letterSpacing: -0.9,
    color: palette.text,
  },
};

export const shadows: Record<string, ViewStyle> = {
  card: {
    shadowColor: palette.shadow,
    shadowOpacity: 0.24,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 18 },
    elevation: 14,
  },
  floating: {
    shadowColor: palette.shadow,
    shadowOpacity: 0.32,
    shadowRadius: 36,
    shadowOffset: { width: 0, height: 22 },
    elevation: 18,
  },
};

export const navigationTheme: Theme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    background: palette.background,
    card: palette.backgroundElevated,
    text: palette.text,
    border: palette.borderSoft,
    primary: palette.primary,
    notification: palette.accent,
  },
};
