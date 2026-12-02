import { Tabs } from 'expo-router';
import { useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../../src/theme';

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const compact = width < 380;
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: C.teal,
    tabBarInactiveTintColor: '#8C9A94',
    tabBarStyle: {
      backgroundColor: C.surface,
      borderTopColor: C.line,
      borderTopWidth: 1,
      height: 62 + Math.max(insets.bottom, 6),
      paddingTop: 7,
      paddingBottom: Math.max(insets.bottom, 6),
      elevation: 0,
    },
    tabBarLabelStyle: { fontSize: compact ? 9 : 10, fontWeight: '800', marginTop: 2 },
    tabBarItemStyle: { paddingVertical: 1, minWidth: 0, flex: 1 },
    tabBarIconStyle: { marginTop: 0 },
  }}>
    <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="review" options={{ title: 'Review', tabBarIcon: ({ color, size }) => <Ionicons name="scan-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="vault" options={{ title: 'Records', tabBarIcon: ({ color, size }) => <Ionicons name="folder-open-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="learn" options={{ title: 'Learn', tabBarIcon: ({ color, size }) => <Ionicons name="compass-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <Ionicons name="person-circle-outline" color={color} size={size} /> }} />
  </Tabs>;
}
