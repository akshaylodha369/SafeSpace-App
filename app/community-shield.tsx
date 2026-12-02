import React, { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { C } from '../src/theme';
import { Screen, HeaderActions, Field, ActionButton, Panel, Tag } from '../src/components';
import { requestSafeSpaceAI } from '../src/ai/client';

export default function CommunityShieldScreen() {
  const [content, setContent] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState('');
  const review = async () => {
    if (!content.trim()) return;
    setBusy(true);
    setResult('');
    try {
      const answer = await requestSafeSpaceAI('community_moderation', 'Review this user-submitted community post or comment.\n\n' + content, '/community-shield');
      setResult(answer);
    } catch (error) {
      Alert.alert('Community review unavailable', error instanceof Error ? error.message : 'Please try again later.');
    } finally { setBusy(false); }
  };
  return <Screen>
    <HeaderActions />
    <View style={{ gap: 6 }}>
      <Text style={{ color: C.teal, fontSize: 10, fontWeight: '900', letterSpacing: 1.5 }}>COMMUNITY SAFETY · USER-INITIATED</Text>
      <Text style={{ color: C.text, fontSize: 29, fontWeight: '900' }}>Community Shield</Text>
      <Text style={{ color: C.muted, fontSize: 12, lineHeight: 18 }}>Review a post or comment for possible targeted abuse, threats, spam or exposed personal information.</Text>
    </View>
    <Panel style={{ gap: 12 }}>
      <Tag label="NO AUTOMATIC ENFORCEMENT" color={C.cyan} />
      <Field label="Post or comment text" value={content} onChangeText={setContent} placeholder="Paste only content you are allowed to review…" multiline />
      <ActionButton title={busy ? 'Reviewing content…' : 'Review with AI'} onPress={review} disabled={busy || !content.trim()} icon="shield-checkmark-outline" />
    </Panel>
    {result ? <Panel style={{ gap: 9 }}>
      <Tag label="AI MODERATION SUGGESTION" color={C.amber} />
      <Text selectable style={{ color: C.text, fontSize: 12, lineHeight: 19 }}>{result}</Text>
      <Text style={{ color: C.muted, fontSize: 10, lineHeight: 15 }}>This is a recommendation, not a verdict. A human moderator should review context before taking action.</Text>
    </Panel> : null}
  </Screen>;
}
