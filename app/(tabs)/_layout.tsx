import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';

export default function TabLayout() {
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: C.violet,
    tabBarInactiveTintColor: '#77839B',
    tabBarStyle: { backgroundColor: '#0D1320', borderTopColor: '#202B40', borderTopWidth: 1, height: 82, paddingTop: 11, paddingBottom: 17, elevation: 18 },
    tabBarLabelStyle: { fontSize: 10, fontWeight: '800', letterSpacing: 0.2 },
    tabBarItemStyle: { paddingVertical: 1 }
  }}>
    <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'home' : 'home-outline'} color={color} size={focused ? size + 1 : size} /> }} />
    <Tabs.Screen name="vault" options={{ title: 'Evidence', tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'folder-open' : 'folder-open-outline'} color={color} size={focused ? size + 1 : size} /> }} />
    <Tabs.Screen name="learn" options={{ title: 'Learn', tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'compass' : 'compass-outline'} color={color} size={focused ? size + 1 : size} /> }} />
    <Tabs.Screen name="profile" options={{ title: 'You', tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'person-circle' : 'person-circle-outline'} color={color} size={focused ? size + 1 : size} /> }} />
  </Tabs>;
}