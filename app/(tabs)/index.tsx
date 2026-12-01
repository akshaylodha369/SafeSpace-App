import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';
import { Eyebrow, Panel, ActionButton, Tag } from '../../src/components';

export default function Home() {
  return <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ paddingHorizontal: 21, paddingTop: 54, paddingBottom: 34, gap: 22 }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <View style={{ gap: 3 }}>
        <Text style={{ color: C.text, fontSize: 27, fontWeight: '900', letterSpacing: -1 }}>SafeSpace</Text>
        <Text style={{ color: C.muted, fontSize: 12 }}>Your digital life, with more control.</Text>
      </View>
      <View style={{ width: 43, height: 43, borderRadius: 14, backgroundColor: C.tealSoft, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="shield-checkmark" color={C.teal} size={22} />
      </View>
    </View>

    <View style={{ backgroundColor: 'C.ink', borderRadius: 19, padding: 22, gap: 14, overflow: 'hidden' }}>
      <View style={{ position: 'absolute', width: 180, height: 180, borderRadius: 90, borderWidth: 1, borderColor: '#A8C9B6', opacity: 0.22, right: -60, top: -65 }} />
      <View style={{ position: 'absolute', width: 115, height: 115, borderRadius: 58, borderWidth: 1, borderColor: '#A8C9B6', opacity: 0.16, right: -25, top: -30 }} />
      <Tag label="YOUR DIGITAL SAFETY COMPANION" color="'#B7DCCB'" />
      <Text style={{ color: '#FFFFFF', fontSize: 29, lineHeight: 35, fontWeight: '900', letterSpacing: -1 }}>Feel more in control online.</Text>
      <Text style={{ color: ''#D4E0DA'', fontSize: 13, lineHeight: 20 }}>Make sense of difficult interactions, keep important records organised and understand your options — at your pace.</Text>
      <ActionButton title="Review an interaction" onPress={() => router.push('/review')} icon={<Ionicons name="scan-outline" size={18} color="#FFFFFF" />} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
        <Ionicons name="lock-closed" color="'#B7DCCB'" size={13} />
        <Text style={{ color: ''#C4D8CF'', fontSize: 10, flex: 1 }}>Nothing is posted or reported automatically.</Text>
      </View>
    </View>

    <View style={{ gap: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Eyebrow>YOUR SAFETY TOOLKIT</Eyebrow>
        <Text style={{ color: C.muted, fontSize: 11 }}>Explore tools</Text>
      </View>
      <Panel style={{ padding: 7, gap: 0 }}>
        <Tool icon="folder-open-outline" title="Evidence vault" desc="Screenshots, links and notes, organised." color={C.blue} onPress={() => router.push('/vault')} />
        <Tool icon="chatbubbles-outline" title="Interaction review" desc="Keep context alongside the words." color={C.teal} onPress={() => router.push('/review')} />
        <Tool icon="document-text-outline" title="Complaint assistant" desc="Prepare a factual summary before reporting." color={C.amber} onPress={() => router.push('/complaint')} />
        <Tool icon="book-outline" title="Digital safety academy" desc="Practical guidance for safer accounts." color={C.mint} onPress={() => router.push('/learn')} last />
      </Panel>
    </View>

    <View style={{ gap: 11 }}>
      <Eyebrow>BUILT AROUND YOUR CONTROL</Eyebrow>
      <View style={{ flexDirection: 'row', gap: 11 }}>
        <MiniCard icon="lock-closed-outline" title="Private by design" desc="Your records stay on this device in this prototype." color={C.mint} />
        <MiniCard icon="scale-outline" title="Context matters" desc="No automatic labels or legal verdicts." color={C.blue} />
      </View>
    </View>
    <Text style={{ color: '#84918B', fontSize: 10, textAlign: 'center', lineHeight: 16 }}>SafeSpace is an independent safety companion, not a police or emergency service.</Text>
  </ScrollView>;
}
function Tool({ icon, title, desc, color, onPress, last = false }: { icon: any; title: string; desc: string; color: string; onPress: () => void; last?: boolean }) {
  return <TouchableOpacity onPress={onPress} activeOpacity={0.72} style={{ flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 11, paddingVertical: 14, borderBottomWidth: last ? 0 : 1, borderBottomColor: C.line }}>
    <View style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: color + '15', alignItems: 'center', justifyContent: 'center' }}><Ionicons name={icon} size={20} color={color} /></View>
    <View style={{ flex: 1, gap: 4 }}><Text style={{ color: C.text, fontSize: 13, fontWeight: '800' }}>{title}</Text><Text style={{ color: C.muted, fontSize: 11 }}>{desc}</Text></View>
    <Ionicons name="chevron-forward" color="#8B9891" size={17} />
  </TouchableOpacity>;
}
function MiniCard({ icon, title, desc, color }: { icon: any; title: string; desc: string; color: string }) {
  return <View style={{ flex: 1, backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 13, padding: 14, gap: 7 }}>
    <Ionicons name={icon} size={19} color={color} />
    <Text style={{ color: C.text, fontWeight: '900', fontSize: 12 }}>{title}</Text>
    <Text style={{ color: C.muted, fontSize: 10, lineHeight: 15 }}>{desc}</Text>
  </View>;
}