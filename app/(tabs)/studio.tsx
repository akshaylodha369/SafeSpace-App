import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../src/theme';
import { HeaderActions, Eyebrow, Panel, ActionButton, Tag } from '../../src/components';

type Kind = 'Question' | 'Suggestion' | 'Positive' | 'Critical' | 'Needs review';
type Entry = { id: string; text: string; source: string; kind: Kind; reviewed: boolean; createdAt: string };
const KEY = 'safespace.creator-studio.feedback.v1';
const words: Partial<Record<Kind, string[]>> = {
  Question: ['how ', 'when ', 'where ', 'why ', 'what ', '?', 'can you', 'could you'],
  Suggestion: ['please make', 'you should', 'would love', 'please do', 'request', 'tutorial', 'cover ', 'make a video'],
  Positive: ['love', 'great', 'amazing', 'helpful', 'thank', 'awesome', 'best ', 'good job'],
  Critical: ['disagree', 'not useful', 'confusing', 'didn’t like', "didn't like", 'wrong', 'improve', 'disappointed']
};
function classify(text: string): Kind {
  const value = text.toLowerCase();
  for (const kind of ['Needs review', 'Question', 'Suggestion', 'Positive', 'Critical'] as Kind[]) {
    if (kind === 'Needs review') continue;
    if ((words[kind] ?? []).some(word => value.includes(word))) return kind;
  }
  return 'Needs review';
}
const kindColor = (kind: Kind) => kind === 'Positive' ? C.mint : kind === 'Suggestion' ? C.blue : kind === 'Critical' ? C.coral : kind === 'Question' ? C.teal : C.amber;

export default function CreatorStudio() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [modal, setModal] = useState(false);
  const [comment, setComment] = useState('');
  const [source, setSource] = useState('');
  const [filter, setFilter] = useState<'All' | Kind>('All');

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(KEY).then(raw => {
      if (!active) return;
      if (raw) {
        try { setEntries(JSON.parse(raw) as Entry[]); } catch { setEntries([]); }
      }
    }).catch(() => {}).finally(() => { if (active) setLoaded(true); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(entries)).catch(() => {
      Alert.alert('Could not save', 'Your device could not save this feedback right now.');
    });
  }, [entries, loaded]);

  const counts = useMemo(() => ({
    total: entries.length,
    open: entries.filter(item => !item.reviewed).length,
    requests: entries.filter(item => item.kind === 'Suggestion').length,
    questions: entries.filter(item => item.kind === 'Question').length
  }), [entries]);
  const visible = useMemo(() => entries.filter(item => filter === 'All' || item.kind === filter), [entries, filter]);

  function addEntry() {
    const clean = comment.trim();
    if (clean.length < 3) {
      Alert.alert('Add a little more context', 'Enter a comment with at least 3 characters.');
      return;
    }
    const item: Entry = {
      id: Date.now().toString(),
      text: clean,
      source: source.trim() || 'Manually added',
      kind: classify(clean),
      reviewed: false,
      createdAt: new Date().toISOString()
    };
    setEntries(current => [item, ...current]);
    setComment('');
    setSource('');
    setModal(false);
  }

  return <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ padding: 20, paddingTop: 24, paddingBottom: 110, gap: 19, width: '100%', maxWidth: 960, alignSelf: 'center' }}>
    <HeaderActions />
    <View style={{ gap: 7 }}>
      <Eyebrow>CREATOR STUDIO</Eyebrow>
      <Text style={{ color: C.text, fontSize: 31, lineHeight: 36, fontWeight: '900', letterSpacing: -1.1 }}>Understand your{"\n"}community better.</Text>
      <Text style={{ color: C.muted, fontSize: 13, lineHeight: 20 }}>A workspace for organising audience feedback, spotting requests and deciding what deserves your attention.</Text>
    </View>

    <View style={{ backgroundColor: C.ink, borderRadius: 19, padding: 19, gap: 13 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Tag label="YOUR FEEDBACK WORKSPACE" color="#B8DCD1" />
        <Ionicons name="chatbubbles-outline" color="#B8DCD1" size={22} />
      </View>
      <Text style={{ color: '#FFFFFF', fontSize: 21, fontWeight: '900', letterSpacing: -.4 }}>Turn comments into useful signals.</Text>
      <Text style={{ color: '#D5E2DC', fontSize: 12, lineHeight: 18 }}>Add comments you choose to review. SafeSpace organises them into a first-pass queue you can correct and act on.</Text>
      <ActionButton title="Add audience feedback" onPress={() => setModal(true)} icon="add-outline" />
      <Text style={{ color: '#B7C9C2', fontSize: 10, lineHeight: 15 }}>Manual input only · Saved on this device · Nothing is posted or moderated automatically</Text>
    </View>

    <View style={{ flexDirection: 'row', gap: 9 }}>
      <Metric label="COMMENTS" value={loaded ? counts.total : '—'} icon="chatbubble-ellipses-outline" />
      <Metric label="TO REVIEW" value={loaded ? counts.open : '—'} icon="time-outline" />
    </View>
    <View style={{ flexDirection: 'row', gap: 9 }}>
      <Metric label="CONTENT IDEAS" value={loaded ? counts.requests : '—'} icon="bulb-outline" />
      <Metric label="QUESTIONS" value={loaded ? counts.questions : '—'} icon="help-circle-outline" />
    </View>

    <View style={{ gap: 11 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ gap: 3 }}>
          <Text style={{ color: C.text, fontSize: 18, fontWeight: '900' }}>Feedback inbox</Text>
          <Text style={{ color: C.muted, fontSize: 11 }}>Review each item before deciding what it means.</Text>
        </View>
        <TouchableOpacity onPress={() => setModal(true)} accessibilityRole="button" style={{ backgroundColor: C.tealSoft, borderRadius: 10, padding: 10 }}>
          <Ionicons name="add" size={19} color={C.teal} />
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 7 }}>
        {(['All', 'Needs review', 'Suggestion', 'Question', 'Positive', 'Critical'] as const).map(item =>
          <TouchableOpacity key={item} onPress={() => setFilter(item)} style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, backgroundColor: filter === item ? C.ink : C.surface, borderWidth: 1, borderColor: filter === item ? C.ink : C.line }}>
            <Text style={{ color: filter === item ? '#FFFFFF' : C.muted, fontSize: 10, fontWeight: '800' }}>{item}</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
      {!loaded ? <Panel><Text style={{ color: C.muted, fontSize: 12 }}>Loading your saved feedback…</Text></Panel> :
        visible.length === 0 ? <Panel style={{ padding: 20, gap: 10 }}>
          <View style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: C.tealSoft, alignItems: 'center', justifyContent: 'center' }}><Ionicons name="mail-open-outline" size={21} color={C.teal} /></View>
          <Text style={{ color: C.text, fontSize: 16, fontWeight: '900' }}>{entries.length === 0 ? 'Your inbox is ready' : 'No items in this view'}</Text>
          <Text style={{ color: C.muted, fontSize: 12, lineHeight: 18 }}>{entries.length === 0 ? 'Add a few audience comments to start organising feedback and discovering possible content ideas.' : 'Try another filter or add more feedback.'}</Text>
          {entries.length === 0 ? <ActionButton title="Add first comment" onPress={() => setModal(true)} icon="add-outline" /> : null}
        </Panel> :
        visible.map(item => <Panel key={item.id} style={{ gap: 10 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <Tag label={item.kind.toUpperCase()} color={kindColor(item.kind)} />
            <Text style={{ color: C.muted, fontSize: 10 }}>{item.reviewed ? 'Reviewed' : 'Needs your review'}</Text>
          </View>
          <Text style={{ color: C.text, fontSize: 13, lineHeight: 20 }}>{item.text}</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <Text numberOfLines={1} style={{ color: C.muted, fontSize: 10, flex: 1 }}>{item.source} · {new Date(item.createdAt).toLocaleDateString()}</Text>
            <TouchableOpacity onPress={() => setEntries(current => current.map(entry => entry.id === item.id ? { ...entry, reviewed: !entry.reviewed } : entry))} style={{ paddingHorizontal: 10, paddingVertical: 7, borderRadius: 9, backgroundColor: item.reviewed ? C.surface2 : C.tealSoft }}>
              <Text style={{ color: item.reviewed ? C.muted : C.teal, fontSize: 10, fontWeight: '800' }}>{item.reviewed ? 'Reopen' : 'Mark reviewed'}</Text>
            </TouchableOpacity>
          </View>
        </Panel>)
      }
    </View>

    <Panel style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Ionicons name="information-circle-outline" color={C.blue} size={18} /><Text style={{ color: C.text, fontSize: 13, fontWeight: '900' }}>How sorting works</Text></View>
      <Text style={{ color: C.muted, fontSize: 11, lineHeight: 18 }}>This first version uses simple on-device keyword rules, not an AI model. Labels are suggestions, not facts about a person or their intent. Always read the full context and correct your own interpretation.</Text>
    </Panel>

    <Modal visible={modal} transparent animationType="slide" onRequestClose={() => setModal(false)}>
      <View style={{ flex: 1, backgroundColor: '#10201F88', justifyContent: 'flex-end' }}>
        <View style={{ backgroundColor: C.surface, borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 21, gap: 13 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ gap: 4 }}><Eyebrow>NEW FEEDBACK</Eyebrow><Text style={{ color: C.text, fontSize: 21, fontWeight: '900' }}>Add a comment</Text></View>
            <TouchableOpacity onPress={() => setModal(false)} accessibilityLabel="Close"><Ionicons name="close-circle-outline" color={C.muted} size={27} /></TouchableOpacity>
          </View>
          <Text style={{ color: C.muted, fontSize: 11, lineHeight: 17 }}>Only add feedback you are authorised to use. Avoid private information or sensitive personal details.</Text>
          <Text style={{ color: C.text, fontSize: 11, fontWeight: '800' }}>COMMENT</Text>
          <TextInput value={comment} onChangeText={setComment} multiline placeholder="Paste or type an audience comment…" placeholderTextColor={C.muted} textAlignVertical="top" style={{ minHeight: 110, backgroundColor: C.surface2, borderColor: C.line, borderWidth: 1, borderRadius: 11, padding: 13, color: C.text, fontSize: 13 }} />
          <Text style={{ color: C.text, fontSize: 11, fontWeight: '800' }}>SOURCE (OPTIONAL)</Text>
          <TextInput value={source} onChangeText={setSource} placeholder="e.g. Video title or post" placeholderTextColor={C.muted} style={{ minHeight: 46, backgroundColor: C.surface2, borderColor: C.line, borderWidth: 1, borderRadius: 11, paddingHorizontal: 13, color: C.text, fontSize: 13 }} />
          <ActionButton title="Save to feedback inbox" onPress={addEntry} icon="checkmark-outline" />
          <TouchableOpacity onPress={() => setModal(false)} style={{ minHeight: 40, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: C.muted, fontSize: 12, fontWeight: '700' }}>Cancel</Text></TouchableOpacity>
        </View>
      </View>
    </Modal>
  </ScrollView>;
}

function Metric({ label, value, icon }: { label: string; value: number | string; icon: React.ComponentProps<typeof Ionicons>['name'] }) {
  return <View style={{ flex: 1, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, borderRadius: 13, padding: 13, gap: 6 }}>
    <Ionicons name={icon} color={C.teal} size={18} />
    <Text style={{ color: C.text, fontSize: 23, fontWeight: '900' }}>{value}</Text>
    <Text style={{ color: C.muted, fontSize: 9, fontWeight: '800', letterSpacing: .45 }}>{label}</Text>
  </View>;
}
