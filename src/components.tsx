import React from 'react';
import { View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { C } from './theme';

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <Text style={{ color: C.violet, fontSize: 11, fontWeight: '800', letterSpacing: 1.7, textTransform: 'uppercase', marginBottom: 9 }}>{children}</Text>;
}
export function Panel({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[{ backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 22, padding: 17 }, style]}>{children}</View>;
}
export function ActionButton({ title, onPress, secondary = false, icon }: { title: string; onPress: () => void; secondary?: boolean; icon?: React.ReactNode }) {
  return <TouchableOpacity onPress={onPress} activeOpacity={0.82} style={{ minHeight: 52, borderRadius: 16, paddingHorizontal: 17, backgroundColor: secondary ? C.surface2 : C.violet, borderWidth: secondary ? 1 : 0, borderColor: C.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
    {icon}<Text style={{ color: C.text, fontSize: 14, fontWeight: '800' }}>{title}</Text>
  </TouchableOpacity>;
}
export function Tag({ label, color = C.violet }: { label: string; color?: string }) {
  return <View style={{ alignSelf: 'flex-start', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: color + '20' }}><Text style={{ color, fontSize: 10, fontWeight: '800', letterSpacing: 0.6 }}>{label}</Text></View>;
}