import { Platform } from 'react-native';

export type SafeSpaceAITask =
  | 'assistant'
  | 'safety_review'
  | 'incident_summary'
  | 'complaint_draft'
  | 'proactive_check'
  | 'community_moderation'
  | 'media_safety_guidance';

export async function requestSafeSpaceAI(task: SafeSpaceAITask, prompt: string, screen = 'unknown'): Promise<string> {
  const base = Platform.OS === 'web'
    ? ''
    : (process.env.EXPO_PUBLIC_API_BASE_URL || '').replace(/\/$/, '');
  const endpoint = Platform.OS === 'web' ? '/api/assistant' : base ? base + '/api/assistant' : null;
  if (!endpoint) throw new Error('AI service URL is not configured for this build.');

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      task,
      screen,
      messages: [{ role: 'user', content: prompt.slice(0, 6000) }],
    }),
  });
  const payload = await response.json();
  if (!response.ok || typeof payload.answer !== 'string') {
    throw new Error(payload.error || 'The AI service is unavailable.');
  }
  return payload.answer.trim();
}
