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
    tabBarInactiveTintColor: '#75837D',
    tabBarStyle: { backgroundColor: C.surface, borderTopColor: C.line, borderTopWidth: 1, height: 58 + Math.max(insets.bottom, 6), paddingTop: 5, paddingBottom: Math.max(insets.bottom, 6), elevation: 0 },
    tabBarLabelStyle: { fontSize: compact ? 9 : 10, fontWeight: '800', marginTop: 1 },
    tabBarItemStyle: { paddingVertical: 1, minWidth: 0, flex: 1 },
    tabBarIconStyle: { marginTop: 0 }
  }}>
    <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="review" options={{ title: 'Personal', tabBarIcon: ({ color, size }) => <Ionicons name="shield-checkmark-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="studio" options={{ title: 'Studio', tabBarIcon: ({ color, size }) => <Ionicons name="chatbubbles-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="vault" options={{ title: 'Records', tabBarIcon: ({ color, size }) => <Ionicons name="folder-open-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <Ionicons name="person-circle-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="learn" options={{ href: null }} />
  </Tabs>;
}
