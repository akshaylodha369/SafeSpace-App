import React, { useCallback, useState } from 'react';
import { ScrollView, View, Text, Image, Alert, TouchableOpacity, RefreshControl } from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';
import { Eyebrow, Panel, Tag, ActionButton } from '../../src/components';
import { deleteEvidence, getEvidence, EvidenceItem } from '../../src/evidence';

export default function Vault() {
  const [items, setItems] = useState<EvidenceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => {
    setLoading(true);
    const rows = await getEvidence();
    setItems(rows);
    setLoading(false);
  }, []);
  useFocusEffect(useCallback(() => { refresh(); }, [refresh]));

  const remove = (id: string) => Alert.alert('Delete this record?', 'This removes the saved record from this device.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: async () => { await deleteEvidence(id); refresh(); } }
  ]);

  return <ScrollView style={{ flex: 1, backgroundColor: C.bg }} refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} tintColor={C.violet} />} contentContainerStyle={{ padding: 22, paddingTop: 58, paddingBottom: 35, gap: 17 }}>
    <View><Eyebrow>YOUR PRIVATE SPACE</Eyebrow><Text style={{ color: C.text, fontSize: 28, fontWeight: '900' }}>Evidence vault</Text><Text style={{ color: C.muted, fontSize: 13, marginTop: 7 }}>Your saved records, stored on this device.</Text></View>
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><Tag label={items.length + ' SAVED RECORD' + (items.length === 1 ? '' : 'S')} color={C.mint} /><TouchableOpacity onPress={() => router.push('/review')}><Text style={{ color: C.violet, fontSize: 12, fontWeight: '800' }}>+ Add evidence</Text></TouchableOpacity></View>
    {items.length === 0 ? <Panel style={{ alignItems: 'center', paddingVertical: 34, gap: 12 }}>
      <View style={{ width: 60, height: 60, borderRadius: 20, backgroundColor: '#5B9BFF20', alignItems: 'center', justifyContent: 'center' }}><Ionicons name="folder-open-outline" color={C.blue} size={28} /></View>
      <Text style={{ color: C.text, fontSize: 16, fontWeight: '800' }}>Your vault is empty</Text>
      <Text style={{ color: C.muted, fontSize: 12, textAlign: 'center', lineHeight: 18 }}>Save a screenshot, link or incident note. It will appear here.</Text>
      <View style={{ width: '100%' }}><ActionButton title="Add an evidence record" onPress={() => router.push('/review')} /></View>
    </Panel> : items.map(item => <EvidenceCard key={item.id} item={item} onDelete={() => remove(item.id)} />)}
    <Panel style={{ gap: 9 }}><Text style={{ color: C.text, fontSize: 14, fontWeight: '800' }}>Keep useful context</Text><Tip text="Keep original screenshots where possible." /><Tip text="Record dates, platform names and links." /><Tip text="Do not edit your only copy of evidence." /><Tip text="Share records only with people or services you trust." /></Panel>
    <Text style={{ color: C.muted, fontSize: 10, lineHeight: 16 }}>Records are stored locally using app storage. This prototype does not encrypt, cloud-backup or export evidence yet. Removing the app may remove these records.</Text>
  </ScrollView>;
}

function EvidenceCard({ item, onDelete }: { item: EvidenceItem; onDelete: () => void }) {
  const date = new Date(item.createdAt).toLocaleString();
  return <Panel style={{ gap: 10 }}>
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
      <View style={{ flex: 1, gap: 5 }}><Text style={{ color: C.text, fontSize: 14, fontWeight: '800' }}>{item.title}</Text><Text style={{ color: C.muted, fontSize: 11 }}>{item.platform} · {date}</Text></View>
      <TouchableOpacity onPress={onDelete} accessibilityLabel="Delete evidence record" style={{ padding: 7 }}><Ionicons name="trash-outline" color={C.red} size={18} /></TouchableOpacity>
    </View>
    {item.imageUri ? <Image source={{ uri: item.imageUri }} style={{ width: '100%', height: 170, borderRadius: 12, backgroundColor: C.surface2 }} resizeMode="contain" /> : null}
    {item.url ? <Text selectable style={{ color: C.blue, fontSize: 11 }}>{item.url}</Text> : null}
    {item.notes ? <Text selectable style={{ color: C.muted, fontSize: 12, lineHeight: 18 }}>{item.notes}</Text> : null}
  </Panel>;
}
function Tip({ text }: { text: string }) { return <View style={{ flexDirection: 'row', gap: 9, alignItems: 'center' }}><Ionicons name="checkmark-circle" color={C.mint} size={16} /><Text style={{ color: C.muted, fontSize: 12, flex: 1 }}>{text}</Text></View>; }
