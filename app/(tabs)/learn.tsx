import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';
import { Eyebrow, Panel, Tag } from '../../src/components';

const lessons = [
  ['lock-closed-outline','Protect your account','Use a unique password, enable two-step verification, and review active sessions.'],
  ['hand-left-outline','Set boundaries','Restrict, mute or block accounts when that helps you feel safer. You do not owe strangers a reply.'],
  ['document-text-outline','Keep useful records','Preserve dates, account handles, links and context. Keep originals where possible.'],
  ['flag-outline','Report thoughtfully','Use the platform’s own reporting tools. Review the details before submitting a report.']
] as const;
export default function Learn() {
  return <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ padding: 22, paddingTop: 58, paddingBottom: 35, gap: 17 }}>
    <View><Eyebrow>SMALL STEPS, MORE CONTROL</Eyebrow><Text style={{ color: C.text, fontSize: 28, fontWeight: '900' }}>Digital safety guide</Text><Text style={{ color: C.muted, fontSize: 13, marginTop: 7, lineHeight: 19 }}>Practical habits that can make online spaces feel more manageable.</Text></View>
    {lessons.map(([icon,title,desc], i) => <Panel key={title} style={{ flexDirection: 'row', gap: 13, alignItems: 'flex-start' }}>
      <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: '#8B7CFF20', alignItems: 'center', justifyContent: 'center' }}><Ionicons name={icon} color={C.violet} size={20} /></View>
      <View style={{ flex: 1, gap: 6 }}><Text style={{ color: C.text, fontSize: 14, fontWeight: '800' }}>{String(i+1).padStart(2,'0')}  {title}</Text><Text style={{ color: C.muted, fontSize: 12, lineHeight: 18 }}>{desc}</Text></View>
    </Panel>)}
    <Panel style={{ gap: 9 }}><Tag label="INDIA" color={C.mint} /><Text style={{ color: C.text, fontSize: 14, fontWeight: '800' }}>Official reporting channel</Text><Text style={{ color: C.muted, fontSize: 12, lineHeight: 18 }}>For cybercrime-related complaints, you can visit the Government of India’s National Cyber Crime Reporting Portal. SafeSpace is independent and cannot submit a complaint for you.</Text><Text style={{ color: C.blue, fontSize: 12, fontWeight: '800' }}>cybercrime.gov.in</Text></Panel>
    <Text style={{ color: C.muted, fontSize: 10, lineHeight: 16 }}>If you are in immediate danger, contact local emergency services or a trusted adult. This app is not an emergency response service.</Text>
  </ScrollView>;
}