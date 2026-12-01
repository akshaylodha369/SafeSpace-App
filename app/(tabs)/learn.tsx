import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';
import { Eyebrow, Panel, Tag } from '../../src/components';

const lessons = [
  { icon:'key-outline', title:'Secure your accounts', desc:'Use unique passwords, turn on two-step verification and review devices signed in to your accounts.', meta:'ACCOUNT SECURITY', color:C.blue },
  { icon:'options-outline', title:'Choose your boundaries', desc:'Mute, restrict or block when useful. You can step away from a conversation without explaining yourself.', meta:'PERSONAL CONTROL', color:C.mint },
  { icon:'albums-outline', title:'Preserve useful context', desc:'Keep original screenshots, dates, profile handles and links together. Add notes about what happened before and after.', meta:'RECORD KEEPING', color:C.amber },
  { icon:'flag-outline', title:'Use platform reporting', desc:'Review the platform rules, choose the closest report category and keep a note of any confirmation you receive.', meta:'REPORTING', color:C.red }
] as const;

export default function Learn() {
  const openPortal = async () => {
    try { await Linking.openURL('https://cybercrime.gov.in/'); }
    catch { Alert.alert('Unable to open', 'Visit cybercrime.gov.in in your browser.'); }
  };
  return <ScrollView style={{ flex:1, backgroundColor:C.bg }} contentContainerStyle={{ paddingHorizontal:22, paddingTop:56, paddingBottom:36, gap:19 }}>
    <View style={{ gap:4 }}>
      <Eyebrow>THE DIGITAL SAFETY PLAYBOOK</Eyebrow>
      <Text style={{ color:C.text, fontSize:29, lineHeight:35, fontWeight:'900', letterSpacing:-0.9 }}>Know your options.</Text>
      <Text style={{ color:C.muted, fontSize:13, lineHeight:20, maxWidth:330 }}>Clear, practical steps for looking after your accounts and handling difficult online interactions.</Text>
    </View>
    <View style={{ flexDirection:'row', alignItems:'center', gap:8 }}>
      <View style={{ width:32, height:1, backgroundColor:C.teal }} />
      <Text style={{ color:C.muted, fontSize:10, fontWeight:'800', letterSpacing:1 }}>ESSENTIAL GUIDES</Text>
    </View>
    {lessons.map((item, i) => <Panel key={item.title} style={{ gap:12 }}>
      <View style={{ flexDirection:'row', alignItems:'center', gap:12 }}>
        <View style={{ width:43, height:43, borderRadius:12, backgroundColor:item.color+'14', alignItems:'center', justifyContent:'center' }}><Ionicons name={item.icon} color={item.color} size={21} /></View>
        <View style={{ flex:1, gap:4 }}><Text style={{ color:C.muted, fontSize:9, fontWeight:'800', letterSpacing:1 }}>{item.meta}</Text><Text style={{ color:C.text, fontSize:15, fontWeight:'800' }}>{item.title}</Text></View>
        <Text style={{ color:'#A2ADA7', fontSize:12, fontWeight:'800' }}>0{i+1}</Text>
      </View>
      <Text style={{ color:C.muted, fontSize:12, lineHeight:19 }}>{item.desc}</Text>
    </Panel>)}
    <Panel style={{ backgroundColor:'C.ink', borderColor:'C.ink', gap:11 }}>
      <Tag label="OFFICIAL RESOURCE · INDIA" color="'#B7DCCB'" />
      <Text style={{ color:'#FFFFFF', fontSize:18, fontWeight:'900', letterSpacing:-0.3 }}>National Cyber Crime Reporting Portal</Text>
      <Text style={{ color:''#D4E0DA'', fontSize:12, lineHeight:19 }}>For cybercrime-related complaints, visit the Government of India portal. SafeSpace is independent and cannot file a complaint on your behalf.</Text>
      <TouchableOpacity onPress={openPortal} activeOpacity={0.8} style={{ flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingTop:10, borderTopWidth:1, borderTopColor:'#FFFFFF30' }}>
        <Text style={{ color:''#B7DCCB'', fontSize:12, fontWeight:'800' }}>Open cybercrime.gov.in</Text><Ionicons name="arrow-up-right" color="'#B7DCCB'" size={18} />
      </TouchableOpacity>
    </Panel>
    <Text style={{ color:C.muted, fontSize:10, lineHeight:16 }}>If you are in immediate danger, contact local emergency services or a trusted adult. SafeSpace is not an emergency response service.</Text>
  </ScrollView>;
}