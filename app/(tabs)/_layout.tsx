import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';

export default function TabLayout() {
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: C.teal,
    tabBarInactiveTintColor: '#75837D',
    tabBarStyle: { backgroundColor: C.surface, borderTopColor: C.line, borderTopWidth: 1, height: 72, paddingTop: 8, paddingBottom: 10, elevation: 0 },
    tabBarLabelStyle: { fontSize: 10, fontWeight: '800' },
    tabBarItemStyle: { paddingVertical: 1 }
  }}>
    <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="review" options={{ title: 'Personal', tabBarIcon: ({ color, size }) => <Ionicons name="shield-checkmark-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="studio" options={{ title: 'Studio', tabBarIcon: ({ color, size }) => <Ionicons name="chatbubbles-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="vault" options={{ title: 'Records', tabBarIcon: ({ color, size }) => <Ionicons name="folder-open-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <Ionicons name="person-circle-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="learn" options={{ href: null }} />
  </Tabs>;
}
