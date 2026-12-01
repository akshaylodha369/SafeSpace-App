import React, { useState } from 'react';
import { ScrollView, View, Text, Image, Alert, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../src/theme';
import { Eyebrow, Panel, ActionButton, Tag } from '../src/components';
import { saveEvidence } from '../src/evidence';

const field = { backgroundColor: C.surface2, borderColor: C.line, borderWidth: 1, borderRadius: 13, color: C.text, paddingHorizontal: 13, paddingVertical: 12, fontSize: 13 } as const;

export default function Review() {
  const [image, setImage] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [url, setUrl] = useState('');
  const [comment, setComment] = useState('');
  const [context, setContext] = useState('');
  const [saving, setSaving] = useState(false);

  const choose = async () => {
    const p = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!p.granted) { Alert.alert('Permission needed', 'Allow photo access to choose a screenshot. You can also cancel at any time.'); return; }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: false, quality: 0.9 });
    if (!result.canceled && result.assets[0]) setImage(result.assets[0].uri);
  };

  const save = async () => {
    if (!consent) { Alert.alert('Please confirm', 'Confirm that you have the right to keep this material and that it contains no intimate imagery.'); return; }
    if (!title.trim() && !comment.trim() && !image) { Alert.alert('Add some details', 'Choose a screenshot or add a short description before saving.'); return; }
    setSaving(true);
    try {
      await saveEvidence({
        id: Date.now().toString(),
        title: title.trim() || 'Saved interaction',
        platform: platform.trim() || 'Not specified',
        date: new Date().toISOString(),
        url: url.trim(),
        notes: [comment.trim() ? 'Comment: ' + comment.trim() : '', context.trim() ? 'Context: ' + context.trim() : ''].filter(Boolean).join('\n\n'),
        imageUri: image || '',
        createdAt: new Date().toISOString()
      });
      Alert.alert('Saved to your device', 'This item is now listed in your Evidence Vault on this device.', [{ text: 'Open vault', onPress: () => router.replace('/(tabs)/vault') }]);
    } catch {
      Alert.alert('Could not save', 'Your device could not save this item. Please try again.');
    } finally { setSaving(false); }
  };

  return <KeyboardAvoidingView style={{ flex: 1, backgroundColor: C.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 22, paddingTop: 58, paddingBottom: 45, gap: 16 }}>
      <TouchableOpacity onPress={() => router.back()} style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}><Ionicons name="arrow-back" color={C.text} size={19} /><Text style={{ color: C.text, fontWeight: '700' }}>Back</Text></TouchableOpacity>
      <View><Eyebrow>INTERACTION REVIEW & EVIDENCE</Eyebrow><Text style={{ color: C.text, fontSize: 27, fontWeight: '900', letterSpacing: -0.8 }}>Save the full context.</Text><Text style={{ color: C.muted, fontSize: 13, lineHeight: 20, marginTop: 8 }}>Add the details you may need later. Saving keeps a record on this device; it does not submit a report.</Text></View>
      <TouchableOpacity onPress={choose} activeOpacity={0.85} style={{ minHeight: 150, borderWidth: 1.5, borderStyle: 'dashed', borderColor: C.violet, borderRadius: 20, backgroundColor: '#17172B', alignItems: 'center', justifyContent: 'center', padding: 13, gap: 10 }}>
        {image ? <Image source={{ uri: image }} style={{ width: '100%', height: 190, borderRadius: 13 }} resizeMode="contain" /> : <><Ionicons name="image-outline" size={28} color={C.violet} /><Text style={{ color: C.text, fontWeight: '800' }}>Choose screenshot (optional)</Text><Text style={{ color: C.muted, fontSize: 11 }}>Choose an image from this device</Text></>}
      </TouchableOpacity>
      <Panel style={{ gap: 11 }}>
        <Text style={{ color: C.text, fontSize: 14, fontWeight: '800' }}>Incident details</Text>
        <TextInput value={title} onChangeText={setTitle} placeholder="Title (e.g. Repeated comments)" placeholderTextColor={C.muted} style={field} />
        <TextInput value={platform} onChangeText={setPlatform} placeholder="Platform" placeholderTextColor={C.muted} style={field} />
        <TextInput value={url} onChangeText={setUrl} placeholder="Post or profile link (optional)" placeholderTextColor={C.muted} autoCapitalize="none" keyboardType="url" style={field} />
        <Text style={{ color: C.muted, fontSize: 11, fontWeight: '700' }}>COMMENT OR MESSAGE (OPTIONAL)</Text>
        <TextInput value={comment} onChangeText={setComment} placeholder="Paste the relevant text here" placeholderTextColor={C.muted} multiline style={[field, { minHeight: 88, textAlignVertical: 'top' }]} />
        <Text style={{ color: C.muted, fontSize: 11, fontWeight: '700' }}>WHAT HAPPENED AROUND IT?</Text>
        <TextInput value={context} onChangeText={setContext} placeholder="Add dates, repeated behaviour, replies or other context" placeholderTextColor={C.muted} multiline style={[field, { minHeight: 88, textAlignVertical: 'top' }]} />
      </Panel>
      <TouchableOpacity onPress={() => setConsent(!consent)} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
        <Ionicons name={consent ? 'checkbox' : 'square-outline'} color={consent ? C.mint : C.muted} size={21} />
        <Text style={{ color: C.muted, flex: 1, fontSize: 12, lineHeight: 18 }}>I have the right to keep this material and confirm it does not contain intimate images. I understand this information is saved locally on this device.</Text>
      </TouchableOpacity>
      <ActionButton title={saving ? 'Saving…' : 'Save to Evidence Vault'} onPress={save} />
      <Panel style={{ gap: 8 }}><Tag label="FAIRNESS FIRST" color={C.amber} /><Text style={{ color: C.text, fontSize: 13, fontWeight: '800' }}>Context matters</Text><Text style={{ color: C.muted, fontSize: 12, lineHeight: 18 }}>Criticism, disagreement, jokes and targeted harassment are not the same. This version stores your notes but does not yet run AI classification or make legal conclusions.</Text></Panel>
      <Text style={{ color: C.muted, fontSize: 10, lineHeight: 15 }}>Local records are not encrypted or backed up in this prototype. Do not save intimate images or highly sensitive personal information.</Text>
    </ScrollView>
  </KeyboardAvoidingView>;
}
