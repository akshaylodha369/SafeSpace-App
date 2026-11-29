import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';
import { Eyebrow, Panel, Tag } from '../../src/components';

export default function Vault() {
  return <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ padding: 22, paddingTop: 58, gap: 19 }}>
    <View><Eyebrow>YOUR PRIVATE SPACE</Eyebrow><Text style={{ color: C.text, fontSize: 28, fontWeight: '900' }}>Evidence vault</Text><Text style={{ color: C.muted, fontSize: 13, marginTop: 7 }}>A calm, organised place for the details you choose to keep.</Text></View>
    <Panel style={{ alignItems: 'center', paddingVertical: 34, gap: 12 }}>
      <View style={{ width: 60, height: 60, borderRadius: 20, backgroundColor: '#5B9BFF20', alignItems: 'center', justifyContent: 'center' }}><Ionicons name="folder-open-outline" color={C.blue} size={28} /></View>
      <Text style={{ color: C.text, fontSize: 16, fontWeight: '800' }}>Your vault is empty</Text>
      <Text style={{ color: C.muted, fontSize: 12, textAlign: 'center', lineHeight: 18 }}>When evidence storage is implemented, items you choose to save will appear here.</Text>
      <Tag label="LOCAL PROTOTYPE" color={C.amber} />
    </Panel>
    <Panel style={{ gap: 9 }}><Text style={{ color: C.text, fontSize: 14, fontWeight: '800' }}>Keep useful context</Text><Tip text="Save the original screenshot where possible." /><Tip text="Note the date, platform and surrounding context." /><Tip text="Avoid editing the only copy of your evidence." /><Tip text="Share it only with people or services you trust." /></Panel>
    <Text style={{ color: C.muted, fontSize: 10, lineHeight: 16 }}>No files are being uploaded or backed up by this prototype. Secure storage and export will be added after the privacy architecture is in place.</Text>
  </ScrollView>;
}
function Tip({ text }: { text: string }) { return <View style={{ flexDirection: 'row', gap: 9, alignItems: 'center' }}><Ionicons name="checkmark-circle" color={C.mint} size={16} /><Text style={{ color: C.muted, fontSize: 12, flex: 1 }}>{text}</Text></View>; }