import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';
import { Eyebrow, Panel, Tag } from '../../src/components';

export default function Profile() {
  return <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ padding: 22, paddingTop: 58, gap: 18 }}>
    <View><Eyebrow>YOUR SPACE</Eyebrow><Text style={{ color: C.text, fontSize: 28, fontWeight: '900' }}>Settings & privacy</Text><Text style={{ color: C.muted, fontSize: 13, marginTop: 7 }}>You should always be in control of your information.</Text></View>
    <Panel style={{ gap: 13 }}>
      <Setting icon="shield-checkmark-outline" title="Privacy first" desc="No public profiles or offender lists in this prototype." />
      <View style={{ height: 1, backgroundColor: C.line }} />
      <Setting icon="cloud-offline-outline" title="No account connected" desc="Sign-in and encrypted sync are not implemented yet." />
      <View style={{ height: 1, backgroundColor: C.line }} />
      <Setting icon="trash-outline" title="Your data, your choice" desc="Data deletion controls will be available before cloud storage launches." />
    </Panel>
    <Panel style={{ gap: 9 }}><Tag label="BUILD INFORMATION" color={C.amber} /><Text style={{ color: C.text, fontSize: 13, fontWeight: '800' }}>SafeSpace · Early prototype</Text><Text style={{ color: C.muted, fontSize: 11, lineHeight: 17 }}>Android-first development. AI review, authentication, encrypted evidence storage and complaint export are not live yet.</Text></Panel>
  </ScrollView>;
}
function Setting({ icon, title, desc }: { icon: any; title: string; desc: string }) { return <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}><Ionicons name={icon} color={C.violet} size={21} /><View style={{ flex: 1, gap: 4 }}><Text style={{ color: C.text, fontWeight: '800', fontSize: 13 }}>{title}</Text><Text style={{ color: C.muted, fontSize: 11, lineHeight: 16 }}>{desc}</Text></View></View>; }