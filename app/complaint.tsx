import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, Linking, Alert, KeyboardAvoidingView, Platform, useWindowDimensions } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../src/theme';
import { Eyebrow, Panel, ActionButton, Tag, HeaderActions } from '../src/components';
import { getIncident, Incident } from '../src/data/store';
import { requestSafeSpaceAI } from '../src/ai/client';

const input = { backgroundColor: C.surface2, borderColor: C.line, borderWidth: 1, borderRadius: 10, color: C.text, paddingHorizontal: 13, paddingVertical: 12, fontSize: 13 } as const;

export default function ComplaintPrep() {
  const { id } = useLocalSearchParams<{id?:string}>();
  const [linkedIncident,setLinkedIncident] = useState<Incident|null>(null);
  const { width } = useWindowDimensions();
  const horizontal = width < 360 ? 14 : width < 600 ? 18 : 22;
  const [platform, setPlatform] = useState('');
  const [account, setAccount] = useState('');
  const [link, setLink] = useState('');
  const [when, setWhen] = useState('');
  const [details, setDetails] = useState('');
  const [steps, setSteps] = useState('');
  const [aiBusy, setAiBusy] = useState(false);
  useEffect(()=>{
    if(!id)return;
    getIncident(id).then(item=>{
      if(!item)return;
      setLinkedIncident(item);
      setPlatform(item.platform||'');
      setAccount(item.account||'');
      setDetails(item.notes||'');
      setSteps('SafeSpace record status: '+item.status);
      const firstLink=item.evidence.find(e=>e.sourceUrl)?.sourceUrl;
      if(firstLink)setLink(firstLink);
    }).catch(()=>Alert.alert('Could not load incident','You can still prepare a draft manually.'));
  },[id]);
  const draft = useMemo(() => [
    'INCIDENT SUMMARY — DRAFT FOR MY REVIEW',
    '',
    'Platform: ' + (platform || '[Add platform]'),
    'Account / profile involved: ' + (account || '[Add account handle or write unknown]'),
    'Post / profile URL: ' + (link || '[Add link if available]'),
    'Date(s) and time(s): ' + (when || '[Add approximate dates and time zone]'),
    '',
    'WHAT HAPPENED',
    details || '[Describe what happened in chronological order. Include exact words only when necessary and relevant.]',
    '',
    'STEPS ALREADY TAKEN',
    steps || '[For example: blocked, restricted, reported to platform, or not yet taken.]',
    '',
    'EVIDENCE AVAILABLE',
    linkedIncident ? (linkedIncident.evidence.length ? linkedIncident.evidence.map((e,i)=>(i+1)+'. '+e.kind+': '+e.title+(e.sourceUrl?' — '+e.sourceUrl:'')+(e.content?' — '+e.content:'')).join('\n') : '[No evidence items are linked yet.]') : '[List original screenshots, URLs, dates and any witnesses. Attach evidence separately through the official portal if appropriate.]',
    '',
    'I confirm this is my account of events to the best of my knowledge. I have not intentionally altered the original evidence.'
  ].join('\n'), [platform,account,link,when,details,steps,linkedIncident]);

  const summarizeIncidentWithAI = async () => {
    setAiBusy(true);
    try {
      const source = ['Platform: '+(platform||'Unknown'),'Account: '+(account||'Unknown'),'Link: '+(link||'Not supplied'),'When: '+(when||'Not supplied'),'Notes: '+(details||'Not supplied'),'Steps taken: '+(steps||'Not supplied')].join('\\n');
      const answer = await requestSafeSpaceAI('incident_summary',source,'/complaint');
      setDetails(answer);
    } catch (error) {
      Alert.alert('AI summary unavailable', error instanceof Error ? error.message : 'Please try again later.');
    } finally { setAiBusy(false); }
  };

  const generateWithAI = async () => {
    setAiBusy(true);
    try {
      const source = ['Platform: '+(platform||'Unknown'),'Account: '+(account||'Unknown'),'Link: '+(link||'Not supplied'),'When: '+(when||'Not supplied'),'What happened: '+(details||'Not supplied'),'Steps taken: '+(steps||'Not supplied'),'Linked evidence: '+(linkedIncident?.evidence.map(e=>e.kind+': '+e.title+' '+(e.content||'')).join('\\n')||'None')].join('\\n');
      const answer = await requestSafeSpaceAI('complaint_draft',source,'/complaint');
      setDetails(answer);
    } catch (error) {
      Alert.alert('AI drafting unavailable', error instanceof Error ? error.message : 'Please try again later.');
    } finally { setAiBusy(false); }
  };

  const openPortal = async () => {
    try { await Linking.openURL('https://cybercrime.gov.in/'); }
    catch { Alert.alert('Could not open link', 'Visit https://cybercrime.gov.in/ in your browser.'); }
  };

  return <KeyboardAvoidingView style={{ flex: 1, backgroundColor: C.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: horizontal, paddingTop: width < 600 ? 18 : 24, paddingBottom: 40, gap: 16, width: '100%', maxWidth: 1000, alignSelf: 'center' }}><HeaderActions />
      <TouchableOpacity onPress={() => router.back()} style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}><Ionicons name="arrow-back" color={C.text} size={19} /><Text style={{ color: C.text, fontWeight: '700' }}>Back</Text></TouchableOpacity>
      <View><Eyebrow>INDIA · COMPLAINT PREPARATION</Eyebrow>{linkedIncident?<Tag label={'LINKED TO: '+linkedIncident.title.toUpperCase()} color={C.mint}/>:null}<Text style={{ color: C.text, fontSize: width < 360 ? 24 : width < 600 ? 26 : 27, fontWeight: '900' }}>Organise what happened.</Text><Text style={{ color: C.muted, fontSize: 13, lineHeight: 20, marginTop: 8 }}>Prepare a factual summary you can review and edit before deciding whether to contact an official service.</Text></View>
      <Panel style={{ gap: 10 }}>
        <Text style={{ color: C.text, fontWeight: '800', fontSize: 14 }}>Incident information</Text>
        <TextInput value={platform} onChangeText={setPlatform} placeholder="Platform (Instagram, YouTube…)" placeholderTextColor={C.muted} style={input} />
        <TextInput value={account} onChangeText={setAccount} placeholder="Account handle (if known)" placeholderTextColor={C.muted} style={input} autoCapitalize="none" />
        <TextInput value={link} onChangeText={setLink} placeholder="Post or profile link" placeholderTextColor={C.muted} style={input} autoCapitalize="none" />
        <TextInput value={when} onChangeText={setWhen} placeholder="When did it happen? (approximate is okay)" placeholderTextColor={C.muted} style={input} />
        <TextInput value={details} onChangeText={setDetails} placeholder="Describe events in order. Stick to what you saw or experienced." placeholderTextColor={C.muted} multiline style={[input,{minHeight:120,textAlignVertical:'top'}]} />
        <TextInput value={steps} onChangeText={setSteps} placeholder="What steps have you already taken?" placeholderTextColor={C.muted} multiline style={[input,{minHeight:75,textAlignVertical:'top'}]} />
      </Panel>
      <View style={{ gap: 8 }}>
        <ActionButton title={aiBusy ? 'Working…' : 'Summarise incident notes with AI'} onPress={summarizeIncidentWithAI} disabled={aiBusy || !details.trim()} icon="document-text-outline" />
        <ActionButton title={aiBusy ? 'Preparing draft…' : 'Prepare factual complaint draft with AI'} onPress={generateWithAI} disabled={aiBusy || !details.trim()} icon="sparkles-outline" />
      </View>
      <Panel style={{ gap: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><Text style={{ color: C.text, fontSize: 14, fontWeight: '800' }}>Your draft</Text><Tag label="EDITABLE" color={C.mint} /></View>
        <Text selectable style={{ color: C.muted, fontSize: 12, lineHeight: 19 }}>{draft}</Text>
        <Text style={{ color: C.teal, fontSize: 11, fontWeight: '700' }}>Long-press the draft text to select and copy it.</Text>
      </Panel>
      <ActionButton title="Open National Cyber Crime Portal" onPress={openPortal} icon="open-outline" />
      <Panel style={{ gap: 7 }}><Tag label="IMPORTANT" color={C.amber} /><Text style={{ color: C.text, fontSize: 13, fontWeight: '800' }}>You stay in control</Text><Text style={{ color: C.muted, fontSize: 12, lineHeight: 18 }}>SafeSpace does not submit complaints, contact anyone or decide whether an offence occurred. Review every detail yourself. If you are under 18, consider involving a trusted adult when seeking help. For immediate danger in India, call 112. 1930 is primarily for financial cyber fraud, not a general cyberbullying helpline.</Text></Panel>
    </ScrollView>
  </KeyboardAvoidingView>;
}
