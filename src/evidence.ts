import AsyncStorage from '@react-native-async-storage/async-storage';

export type EvidenceItem = {
  id: string;
  title: string;
  platform: string;
  date: string;
  url: string;
  notes: string;
  imageUri: string;
  createdAt: string;
};

const KEY = 'safespace.evidence.v1';

export async function getEvidence(): Promise<EvidenceItem[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) as EvidenceItem[] : [];
  } catch {
    return [];
  }
}

export async function saveEvidence(item: EvidenceItem): Promise<void> {
  const current = await getEvidence();
  await AsyncStorage.setItem(KEY, JSON.stringify([item, ...current]));
}

export async function deleteEvidence(id: string): Promise<void> {
  const current = await getEvidence();
  await AsyncStorage.setItem(KEY, JSON.stringify(current.filter(item => item.id !== id)));
}
