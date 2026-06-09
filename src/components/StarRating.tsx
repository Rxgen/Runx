import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Colors, Spacing } from '../theme';

interface Props {
  value: number;
  onChange: (rating: number) => void;
}

export default function StarRating({ value, onChange }: Props) {
  return (
    <View style={styles.row}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity key={star} onPress={() => onChange(star)} style={styles.star}>
          <Text style={[styles.icon, star <= value && styles.active]}>
            {star <= value ? '★' : '☆'}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', gap: Spacing.sm },
  star: { padding: Spacing.xs },
  icon: { fontSize: 36, color: Colors.border },
  active: { color: Colors.warn },
});
