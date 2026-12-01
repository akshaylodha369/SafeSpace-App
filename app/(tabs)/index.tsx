import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';
import { Eyebrow, Panel, ActionButton, Tag } from '../../src/components';

export default function Home() {
  return <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 56, paddingBottom: 34, gap: 23 }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <View>
        <Text style={{ color: C.text, fontSize: 27, fontWeight: '900', letterSpacing: -1.2 }}>safe<Text style={{ color: C.violet }}>space</Text><Text style={{ color: C.muted, fontSize: 10, letterSpacing: 1 }}>  BETA</Text></Text>
        <Text style={{ color: C.muted, fontSize: 12, marginTop: 5 }}>A little more control over your online world.</Text>
      </View>
      <View style={{ width: 46, height: 46, borderRadius: 16, backgroundColor: '#1C2140', borderWidth: 1, borderColor: '#38345F', alignItems: 'center', justifyContent: 'center' }}><Ionicons name="shield-checkmark" color={C.violet} size={23} /></View>
    </View>
    <View style={{ backgroundColor: '#171A32', borderRadius: 28, padding: 22, borderWidth: 1, borderColor: '#39365F', overflow: 'hidden', gap: 15 }}>
      <View style={{ position: 'absolute', width: 190, height: 190, borderRadius: 95, backgroundColor: '#7568E8', opacity: 0.10, right: -65, top: -78 }} />
      <View style={{ position: 'absolute', width: 115, height: 115, borderRadius: 58, borderWidth: 1, borderColor: '#8278E8', opacity: 0.28, right: -25, top: -20 }} />
      <Tag label="YOUR DIGITAL SAFETY COMPANION" color={C.mint} />
      <Text style={{ color: C.text, fontSize: 29, lineHeight: 35, fontWeight: '900', letterSpacing: -1 }}>Feel safer in your digital world.</Text>
      <Text style={{ color: '#B7C0D4', fontSize: 13, lineHeight: 21 }}>Understand difficult interactions, keep important records organised, and explore your next steps — at your pace.</Text>
      <ActionButton title="Review a screenshot" onPress={() => router.push('/review')} icon={<Ionicons name="scan-outline" size={18} color={C.text} />} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}><Ionicons name="lock-closed" color={C.mint} size={13} /><Text style={{ color: '#A1A9C1', fontSize: 10, flex: 1 }}>Nothing is posted or reported automatically.</Text></View>
    </View>
    <View style={{ gap: 13 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><Eyebrow>YOUR SAFETY TOOLKIT</Eyebrow><Text style={{ color: C.muted, fontSize: 11 }}>4 helpful tools</Text></View>
      <Panel style={{ padding: 15, gap: 2 }}>
        <Tool icon="folder-open-outline" title="Evidence vault" desc="Screenshots, notes and dates in one place." color={C.blue} onPress={() => router.push('/vault')} />
        <Tool icon="git-compare-outline" title="Context matters" desc="Look at the full interaction, not one word." color={C.mint} onPress={() => router.push('/review')} />
        <Tool icon="document-text-outline" title="Prepare a complaint" desc="Organise facts before official reporting." color={C.amber} onPress={() => router.push('/complaint')} />
        <Tool icon="book-outline" title="Know your options" desc="Practical steps for safer social media." color={C.violet} onPress={() => router.push('/learn')} />
      </Panel>
    </View>
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <MiniCard icon="shield-checkmark-outline" title="Private first" desc="You stay in control." color={C.mint} />
      <MiniCard icon="heart-outline" title="No judgement" desc="Support at your pace." color={C.violet} />
    </View>
    <Text style={{ color: '#68758D', fontSize: 10, textAlign: 'center', lineHeight: 16 }}>SafeSpace is an independent safety companion, not a police or emergency service.</Text>
  </ScrollView>;
}
function Tool({ icon, title, desc, color, onPress }: { icon: any; title: string; desc: string; color: string; onPress: () => void }) {
  return <TouchableOpacity onPress={onPress} activeOpacity={0.72} style={{ flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: C.line }}>
    <View style={{ width: 44, height: 44, borderRadius: 15, backgroundColor: color + '18', borderWidth: 1, borderColor: color + '30', alignItems: 'center', justifyContent: 'center' }}><Ionicons name={icon} size={20} color={color} /></View>
    <View style={{ flex: 1, gap: 4 }}><Text style={{ color: C.text, fontSize: 13, fontWeight: '800' }}>{title}</Text><Text style={{ color: C.muted, fontSize: 11 }}>{desc}</Text></View>
    <Ionicons name="chevron-forward" color="#68758D" size={17} />
  </TouchableOpacity>;
}
function MiniCard({ icon, title, desc, color }: { icon: any; title: string; desc: string; color: string }) {
  return <View style={{ flex: 1, backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 20, padding: 14, gap: 7 }}>
    <Ionicons name={icon} size={19} color={color} /><Text style={{ color: C.text, fontWeight: '900', fontSize: 12 }}>{title}</Text><Text style={{ color: C.muted, fontSize: 10 }}>{desc}</Text>
  </View>;
}