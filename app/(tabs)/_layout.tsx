import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';

export default function TabLayout() {
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: C.teal,
    tabBarInactiveTintColor: '#82918A',
    tabBarStyle: { backgroundColor: '#FFFEFA', borderTopColor: '#E1E6DF', borderTopWidth: 1, height: 72, paddingTop: 8, paddingBottom: 11, elevation: 0 },
    tabBarLabelStyle: { fontSize: 10, fontWeight: '700', letterSpacing: 0.1 },
    tabBarItemStyle: { paddingVertical: 1 }
  }}>
    <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'home' : 'home-outline'} color={color} size={focused ? size + 1 : size} /> }} />
    <Tabs.Screen name="vault" options={{ title: 'Evidence', tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'folder-open' : 'folder-open-outline'} color={color} size={focused ? size + 1 : size} /> }} />
    <Tabs.Screen name="learn" options={{ title: 'Learn', tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'compass' : 'compass-outline'} color={color} size={focused ? size + 1 : size} /> }} />
    <Tabs.Screen name="profile" options={{ title: 'You', tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'person-circle' : 'person-circle-outline'} color={color} size={focused ? size + 1 : size} /> }} />
  </Tabs>;
}