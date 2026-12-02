import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';

export async function requestScreenshotAnalysis(uri: string, mimeType = 'image/jpeg'): Promise<string> {
  const base = Platform.OS === 'web' ? '' : (process.env.EXPO_PUBLIC_API_BASE_URL || '').replace(/\/$/, '');
  const endpoint = Platform.OS === 'web' ? '/api/media-analysis' : base ? base + '/api/media-analysis' : null;
  if (!endpoint) throw new Error('AI service URL is not configured for this build.');
  const imageBase64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
  if (imageBase64.length > 7_500_000) throw new Error('This image is too large. Choose a smaller screenshot.');
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageBase64, mimeType }),
  });
  const payload = await response.json();
  if (!response.ok || typeof payload.answer !== 'string') throw new Error(payload.error || 'Screenshot analysis is unavailable.');
  return payload.answer.trim();
}
