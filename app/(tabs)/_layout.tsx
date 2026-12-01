import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';

export default function TabLayout() {
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: C.violet,
    tabBarInactiveTintColor: '#82918A',
    tabBarStyle: { backgroundColor: '#FFFFFF', borderTopColor: '#E1E6DF', borderTopWidth: 1, height: 76, paddingTop: 9, paddingBottom: 13, elevation: 8 },
    tabBarLabelStyle: { fontSize: 10, fontWeight: '700', letterSpacing: 0.1 },
    tabBarItemStyle: { paddingVertical: 1 }
  }}>
    <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'home' : 'home-outline'} color={color} size={focused ? size + 1 : size} /> }} />
    <Tabs.Screen name="vault" options={{ title: 'Evidence', tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'folder-open' : 'folder-open-outline'} color={color} size={focused ? size + 1 : size} /> }} />
    <Tabs.Screen name="learn" options={{ title: 'Learn', tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'compass' : 'compass-outline'} color={color} size={focused ? size + 1 : size} /> }} />
    <Tabs.Screen name="profile" options={{ title: 'You', tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'person-circle' : 'person-circle-outline'} color={color} size={focused ? size + 1 : size} /> }} />
  </Tabs>;
}