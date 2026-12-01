import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';
import { Eyebrow, Panel, ActionButton, Tag } from '../../src/components';

export default function Home() {
  return <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ padding: 22, paddingTop: 58, paddingBottom: 34, gap: 22 }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <View><Text style={{ color: C.text, fontSize: 25, fontWeight: '900', letterSpacing: -0.8 }}>safe<Text style={{ color: C.violet }}>space</Text><Text style={{ color: C.muted, fontSize: 11 }}>  BETA</Text></Text><Text style={{ color: C.muted, fontSize: 12, marginTop: 4 }}>Your digital wellbeing, in your hands.</Text></View>
      <View style={{ width: 44, height: 44, borderRadius: 15, backgroundColor: C.surface2, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center' }}><Ionicons name="sparkles" color={C.violet} size={21} /></View>
    </View>
    <View style={{ backgroundColor: '#191B35', borderRadius: 26, padding: 21, borderWidth: 1, borderColor: '#38345F', gap: 15 }}>
      <Tag label="A CALMER INTERNET STARTS HERE" color={C.mint} />
      <Text style={{ color: C.text, fontSize: 27, lineHeight: 34, fontWeight: '900', letterSpacing: -0.8 }}>You deserve to feel safe online.</Text>
      <Text style={{ color: '#B9BCD0', fontSize: 13, lineHeight: 20 }}>Understand difficult interactions, keep your evidence organised, and explore your options — without judgement.</Text>
      <ActionButton title="Review a screenshot" onPress={() => router.push('/review')} icon={<Ionicons name="scan-outline" size={18} color={C.text} />} />
      <Text style={{ color: '#9294B5', fontSize: 10, lineHeight: 15 }}>Your choice, your evidence. Nothing is posted or reported automatically.</Text>
    </View>
    <View style={{ gap: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><Eyebrow>YOUR SAFETY TOOLKIT</Eyebrow><Text style={{ color: C.muted, fontSize: 11 }}>3 tools</Text></View>
      <Panel style={{ gap: 13 }}>
        <Tool icon="document-text-outline" title="Evidence vault" desc="Keep screenshots, notes and dates together." color={C.blue} onPress={() => router.push('/vault')} />
        <View style={{ height: 1, backgroundColor: C.line }} />
        <Tool icon="scale-outline" title="Context matters" desc="Separate criticism from targeted harassment." color={C.mint} onPress={() => router.push('/review')} />
        <View style={{ height: 1, backgroundColor: C.line }} />
        <Tool icon="document-text-outline" title="Prepare a complaint" desc="Organise facts before using official reporting channels." color={C.amber} onPress={() => router.push('/complaint')} />
        <View style={{ height: 1, backgroundColor: C.line }} />
        <Tool icon="book-outline" title="Know your options" desc="Practical steps for safer social media use." color={C.blue} onPress={() => router.push('/learn')} />
      </Panel>
    </View>
    <Panel style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
      <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: '#67E2C120', alignItems: 'center', justifyContent: 'center' }}><Ionicons name="lock-closed" color={C.mint} size={20} /></View>
      <View style={{ flex: 1, gap: 4 }}><Text style={{ color: C.text, fontWeight: '800', fontSize: 13 }}>Private by design</Text><Text style={{ color: C.muted, fontSize: 11, lineHeight: 16 }}>No public offender lists. No social password collection.</Text></View>
    </Panel>
    <Text style={{ color: '#687087', fontSize: 10, textAlign: 'center', lineHeight: 16 }}>SafeSpace is an independent safety companion, not a police or emergency service.</Text>
  </ScrollView>;
}
function Tool({ icon, title, desc, color, onPress }: { icon: any; title: string; desc: string; color: string; onPress: () => void }) {
  return <TouchableOpacity onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
    <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: color + '20', alignItems: 'center', justifyContent: 'center' }}><Ionicons name={icon} size={20} color={color} /></View>
    <View style={{ flex: 1, gap: 4 }}><Text style={{ color: C.text, fontSize: 13, fontWeight: '800' }}>{title}</Text><Text style={{ color: C.muted, fontSize: 11 }}>{desc}</Text></View>
    <Ionicons name="chevron-forward" color={C.muted} size={17} />
  </TouchableOpacity>;
}