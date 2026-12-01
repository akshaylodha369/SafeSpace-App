import React from 'react';
import { View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from './theme';

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <Text style={{ color: C.violet, fontSize: 10, fontWeight: '800', letterSpacing: 1.35, textTransform: 'uppercase', marginBottom: 7 }}>{children}</Text>;
}
export function Panel({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[{ backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 16, padding: 17 }, style]}>{children}</View>;
}
export function ActionButton({ title, onPress, secondary = false, icon }: { title: string; onPress: () => void; secondary?: boolean; icon?: React.ReactNode }) {
  return <TouchableOpacity accessibilityRole="button" onPress={onPress} activeOpacity={0.78} style={{ minHeight: 50, borderRadius: 12, paddingHorizontal: 17, backgroundColor: secondary ? C.surface : C.violet, borderWidth: secondary ? 1 : 0, borderColor: C.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
    {icon}<Text style={{ color: secondary ? C.text : '#FFFFFF', fontSize: 13, fontWeight: '800', letterSpacing: 0.1 }}>{title}</Text>
    {!secondary ? <Ionicons name="arrow-forward" color="#FFFFFF" size={16} /> : null}
  </TouchableOpacity>;
}
export function Tag({ label, color = C.violet }: { label: string; color?: string }) {
  return <View style={{ alignSelf: 'flex-start', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 5, backgroundColor: color + '12', borderWidth: 1, borderColor: color + '28' }}><Text style={{ color, fontSize: 9, fontWeight: '800', letterSpacing: 0.7 }}>{label}</Text></View>;
}