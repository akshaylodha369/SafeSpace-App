import React, { useState } from 'react';
import { ScrollView, View, Text, Image, Alert, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../src/theme';
import { Eyebrow, Panel, ActionButton, Tag } from '../src/components';

export default function Review() {
  const [image, setImage] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const choose = async () => {
    const p = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!p.granted) { Alert.alert('Permission needed', 'Allow photo access to choose a screenshot. You can also cancel at any time.'); return; }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: false, quality: 0.9 });
    if (!result.canceled && result.assets[0]) setImage(result.assets[0].uri);
  };
  return <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ padding: 22, paddingTop: 58, paddingBottom: 40, gap: 18 }}>
    <TouchableOpacity onPress={() => router.back()} style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}><Ionicons name="arrow-back" color={C.text} size={19} /><Text style={{ color: C.text, fontWeight: '700' }}>Back</Text></TouchableOpacity>
    <View><Eyebrow>INTERACTION REVIEW</Eyebrow><Text style={{ color: C.text, fontSize: 27, fontWeight: '900', letterSpacing: -0.8 }}>Let's look at the context.</Text><Text style={{ color: C.muted, fontSize: 13, lineHeight: 20, marginTop: 8 }}>Choose a screenshot you want help understanding. You stay in control of what you share.</Text></View>
    <TouchableOpacity onPress={choose} activeOpacity={0.85} style={{ minHeight: 190, borderWidth: 1.5, borderStyle: 'dashed', borderColor: C.violet, borderRadius: 23, backgroundColor: '#17172B', alignItems: 'center', justifyContent: 'center', padding: 15, gap: 11 }}>
      {image ? <Image source={{ uri: image }} style={{ width: '100%', height: 210, borderRadius: 14 }} resizeMode="contain" /> : <><View style={{ width: 54, height: 54, borderRadius: 18, backgroundColor: '#8B7CFF25', alignItems: 'center', justifyContent: 'center' }}><Ionicons name="image-outline" size={27} color={C.violet} /></View><Text style={{ color: C.text, fontWeight: '800', fontSize: 14 }}>Choose a screenshot</Text><Text style={{ color: C.muted, fontSize: 11 }}>Image stays on this device in this prototype</Text></>}
    </TouchableOpacity>
    <TouchableOpacity onPress={() => setConsent(!consent)} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
      <Ionicons name={consent ? 'checkbox' : 'square-outline'} color={consent ? C.mint : C.muted} size={21} />
      <Text style={{ color: C.muted, flex: 1, fontSize: 12, lineHeight: 18 }}>I have the right to use this screenshot and have checked that it does not contain intimate images or highly sensitive personal information.</Text>
    </TouchableOpacity>
    <ActionButton title="Continue to review" onPress={() => Alert.alert('Prototype stage', 'Screenshot selection is working. AI analysis is not connected yet; this build does not classify or upload your image.', [{ text: 'Got it' }])} />
    <Panel style={{ gap: 8 }}><Tag label="IMPORTANT" color={C.amber} /><Text style={{ color: C.text, fontSize: 13, fontWeight: '800' }}>A careful, fair review</Text><Text style={{ color: C.muted, fontSize: 12, lineHeight: 18 }}>One comment alone may not tell the whole story. Criticism, disagreement, jokes and context can matter. SafeSpace will not make legal conclusions or label someone a criminal.</Text></Panel>
    <Text style={{ color: C.muted, fontSize: 10, lineHeight: 15 }}>Do not upload intimate images, especially images involving anyone under 18. If someone may be in immediate danger, contact local emergency services.</Text>
  </ScrollView>;
}