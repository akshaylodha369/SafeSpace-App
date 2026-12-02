import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';

export async function requestScreenshotAnalysis(uri: string, mimeType = 'image/jpeg'): Promise<string> {
  const base = Platform.OS === 'web' ? '' : (process.env.EXPO_PUBLIC_API_BASE_URL || '').replace(/\/$/, '');
  const endpoint = Platform.OS === 'web' ? '/api/media-analysis' : base ? base + '/api/media-analysis' : null;
  if (!endpoint) throw new Error('AI service URL is not configured for this build.');
  let imageBase64: string;
  if (Platform.OS === 'web') {
    const file = await fetch(uri).then(response => { if (!response.ok) throw new Error('Could not read the selected image.'); return response.blob(); });
    imageBase64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
      reader.onerror = () => reject(new Error('Could not prepare the selected image.'));
      reader.readAsDataURL(file);
    });
    mimeType = file.type || mimeType;
  } else {
    imageBase64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
  }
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
