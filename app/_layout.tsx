import {Stack} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import ShareIntentBridge from '../src/share/bridge';
import SafeSpaceAssistant from '../src/assistant/SafeSpaceAssistant';
import {C} from '../src/theme';

export default function RootLayout(){
  return <SafeAreaProvider>
    <ShareIntentBridge />
    <StatusBar style="light"/>
    <Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:C.bg}}}>
      <Stack.Screen name="index"/>
      <Stack.Screen name="onboarding"/>
      <Stack.Screen name="(tabs)"/>
      <Stack.Screen name="incident/[id]"/>
      <Stack.Screen name="share-review" options={{presentation:'modal'}}/>
      <Stack.Screen name="review" options={{presentation:'modal'}}/>
      <Stack.Screen name="complaint" options={{presentation:'modal'}}/>
    </Stack>
    <SafeSpaceAssistant />
  </SafeAreaProvider>;
}
