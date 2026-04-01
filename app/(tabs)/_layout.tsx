import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { fonts, palette, radii, shadows } from '@/src/design/theme';

const iconByRoute = {
  index: 'pulse',
  journey: 'trail-sign',
  session: 'flash',
  concierge: 'sparkles',
  garage: 'car-sport',
} as const;

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        sceneStyle: {
          backgroundColor: palette.background,
        },
        tabBarActiveTintColor: palette.primary,
        tabBarInactiveTintColor: palette.textSoft,
        tabBarHideOnKeyboard: true,
        tabBarLabelStyle: {
          fontFamily: fonts.labelStrong,
          fontSize: 11,
          letterSpacing: 0.55,
          marginBottom: 2,
        },
        tabBarItemStyle: {
          paddingTop: 4,
        },
        tabBarStyle: styles.tabBar,
        tabBarBackground: () => <View style={styles.tabBackground} />,
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons
            color={color}
            size={focused ? size + 2 : size}
            name={iconByRoute[route.name as keyof typeof iconByRoute] ?? 'ellipse'}
          />
        ),
      })}>
      <Tabs.Screen name="index" options={{ title: 'Pulse' }} />
      <Tabs.Screen name="journey" options={{ title: 'Journey' }} />
      <Tabs.Screen name="session" options={{ title: 'Session' }} />
      <Tabs.Screen name="concierge" options={{ title: 'Concierge' }} />
      <Tabs.Screen name="garage" options={{ title: 'Garage' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 12,
    height: 84,
    paddingTop: 10,
    paddingBottom: 10,
    borderTopWidth: 0,
    backgroundColor: 'transparent',
    elevation: 0,
  },
  tabBackground: {
    flex: 1,
    borderRadius: radii.lg,
    backgroundColor: palette.tabBackdrop,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    ...shadows.floating,
  },
});
