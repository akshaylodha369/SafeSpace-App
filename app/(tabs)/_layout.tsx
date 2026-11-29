import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';

export default function TabLayout() {
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: C.violet,
    tabBarInactiveTintColor: C.muted,
    tabBarStyle: { backgroundColor: '#101421', borderTopColor: C.line, height: 76, paddingTop: 9, paddingBottom: 15 },
    tabBarLabelStyle: { fontSize: 10, fontWeight: '700' }
  }}>
    <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Ionicons name="shield-checkmark" color={color} size={size} /> }} />
    <Tabs.Screen name="vault" options={{ title: 'Evidence', tabBarIcon: ({ color, size }) => <Ionicons name="folder-open" color={color} size={size} /> }} />
    <Tabs.Screen name="learn" options={{ title: 'Learn', tabBarIcon: ({ color, size }) => <Ionicons name="compass" color={color} size={size} /> }} />
    <Tabs.Screen name="profile" options={{ title: 'You', tabBarIcon: ({ color, size }) => <Ionicons name="person-circle" color={color} size={size} /> }} />
  </Tabs>;
}