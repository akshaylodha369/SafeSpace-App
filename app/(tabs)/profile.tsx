import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';
import { Eyebrow, Panel, Tag } from '../../src/components';

const rows = [
  { icon:'shield-checkmark-outline', title:'Private by default', desc:'No public profile or public incident feed is part of this prototype.', color:C.mint },
  { icon:'phone-portrait-outline', title:'On-device records', desc:'Evidence is currently stored on this device. It is not synced to a cloud account.', color:C.blue },
  { icon:'cloud-offline-outline', title:'Cloud backup unavailable', desc:'Encrypted backup and recovery are planned, but are not live yet.', color:C.amber },
  { icon:'person-circle-outline', title:'Account not connected', desc:'Sign-in and account recovery have not been implemented.', color:C.blue }
] as const;

export default function Profile() {
  return <ScrollView style={{ flex:1, backgroundColor:C.bg }} contentContainerStyle={{ paddingHorizontal:22, paddingTop:56, paddingBottom:38, gap:20 }}>
    <View style={{ gap:4 }}>
      <Eyebrow>YOUR SETTINGS</Eyebrow>
      <Text style={{ color:C.text, fontSize:29, lineHeight:35, fontWeight:'900', letterSpacing:-0.9 }}>Your data. Your call.</Text>
      <Text style={{ color:C.muted, fontSize:13, lineHeight:20 }}>A clear view of what this version stores and what is still being built.</Text>
    </View>
    <Panel style={{ gap:0, paddingVertical:4 }}>
      {rows.map((row, i) => <View key={row.title} style={{ flexDirection:'row', gap:13, paddingVertical:15, borderBottomWidth:i===rows.length-1?0:1, borderBottomColor:C.line, alignItems:'flex-start' }}>
        <View style={{ width:38, height:38, borderRadius:11, backgroundColor:row.color+'14', alignItems:'center', justifyContent:'center' }}><Ionicons name={row.icon} color={row.color} size={19} /></View>
        <View style={{ flex:1, gap:4 }}><Text style={{ color:C.text, fontSize:13, fontWeight:'800' }}>{row.title}</Text><Text style={{ color:C.muted, fontSize:11, lineHeight:17 }}>{row.desc}</Text></View>
      </View>)}
    </Panel>
    <View style={{ gap:9 }}>
      <Eyebrow>TRANSPARENCY</Eyebrow>
      <Panel style={{ gap:9 }}>
        <View style={{ flexDirection:'row', alignItems:'center', justifyContent:'space-between' }}><Text style={{ color:C.text, fontSize:14, fontWeight:'800' }}>SafeSpace</Text><Tag label="EARLY BUILD" color={C.amber} /></View>
        <Text style={{ color:C.muted, fontSize:12, lineHeight:19 }}>This is an early prototype. AI-assisted interaction review, authentication, encrypted evidence storage, backup and complaint PDF export are not live yet.</Text>
        <View style={{ height:1, backgroundColor:C.line }} />
        <Text style={{ color:C.muted, fontSize:10, lineHeight:16 }}>Do not rely on this prototype as your only copy of important records. Keep a secure copy elsewhere until encrypted backup is available.</Text>
      </Panel>
    </View>
    <Text style={{ color:C.muted, fontSize:10, textAlign:'center' }}>Built around privacy, clarity and user control.</Text>
  </ScrollView>;
}