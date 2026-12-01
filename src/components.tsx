import React from 'react';
import { View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C, shadow } from './theme';

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <Text style={{ color: C.violet, fontSize: 10, fontWeight: '900', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8 }}>{children}</Text>;
}
export function Panel({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[{ backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 20, padding: 17, ...shadow }, style]}>{children}</View>;
}
export function ActionButton({ title, onPress, secondary = false, icon }: { title: string; onPress: () => void; secondary?: boolean; icon?: React.ReactNode }) {
  return <TouchableOpacity onPress={onPress} activeOpacity={0.82} style={{ minHeight: 52, borderRadius: 14, paddingHorizontal: 18, backgroundColor: secondary ? C.surface2 : C.violet, borderWidth: secondary ? 1 : 0, borderColor: C.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
    {icon}<Text style={{ color: secondary ? C.text : '#FFFFFF', fontSize: 14, fontWeight: '800', letterSpacing: 0.1 }}>{title}</Text>
    {!secondary ? <Ionicons name="arrow-forward" color="#FFFFFF" size={17} /> : null}
  </TouchableOpacity>;
}
export function Tag({ label, color = C.violet }: { label: string; color?: string }) {
  return <View style={{ alignSelf: 'flex-start', borderRadius: 7, paddingHorizontal: 9, paddingVertical: 6, backgroundColor: color + '14', borderWidth: 1, borderColor: color + '30' }}><Text style={{ color, fontSize: 9, fontWeight: '900', letterSpacing: 0.8 }}>{label}</Text></View>;
}