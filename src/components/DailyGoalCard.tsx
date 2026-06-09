import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from './Card';
import ProgressBar from './ProgressBar';
import { Colors, Spacing, Fonts } from '../theme';

interface Props {
  targetKm: number;
  completedKm: number;
}

export default function DailyGoalCard({ targetKm, completedKm }: Props) {
  const remaining = Math.max(0, targetKm - completedKm);
  const progress = targetKm > 0 ? (completedKm / targetKm) * 100 : 0;
  const done = completedKm >= targetKm;

  return (
    <Card>
      <Text style={styles.label}>Daily Goal</Text>
      <View style={styles.row}>
        <View>
          <Text style={styles.big}>{completedKm.toFixed(1)}</Text>
          <Text style={styles.unit}>km done</Text>
        </View>
        <View style={styles.divider} />
        <View>
          <Text style={[styles.big, done && styles.done]}>{remaining.toFixed(1)}</Text>
          <Text style={styles.unit}>{done ? 'goal hit!' : 'km left'}</Text>
        </View>
        <View style={styles.divider} />
        <View>
          <Text style={styles.big}>{targetKm.toFixed(1)}</Text>
          <Text style={styles.unit}>target</Text>
        </View>
      </View>
      <ProgressBar progress={progress} />
      <Text style={styles.pct}>{Math.round(progress)}% complete</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  big: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.accentDark,
    fontFamily: Fonts.display,
  },
  done: { color: Colors.accent },
  unit: { fontSize: 11, color: Colors.muted, marginTop: 2 },
  divider: { width: 1, backgroundColor: Colors.border },
  pct: {
    fontSize: 12,
    color: Colors.muted,
    marginTop: Spacing.sm,
    textAlign: 'right',
  },
});
