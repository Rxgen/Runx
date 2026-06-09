import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from './Card';
import { Colors, Spacing, Fonts } from '../theme';

interface Props {
  totalKm: number;
  totalRuns: number;
  avgKm: number;
}

export default function WeeklySummaryCard({ totalKm, totalRuns, avgKm }: Props) {
  return (
    <Card>
      <Text style={styles.label}>This Week</Text>
      <View style={styles.row}>
        <Stat value={totalKm.toFixed(1)} unit="km total" />
        <Stat value={String(totalRuns)} unit="runs" />
        <Stat value={avgKm.toFixed(1)} unit="avg km" />
      </View>
    </Card>
  );
}

function Stat({ value, unit }: { value: string; unit: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.val}>{value}</Text>
      <Text style={styles.unit}>{unit}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  stat: { flex: 1, alignItems: 'center' },
  val: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.accentDark,
    fontFamily: Fonts.display,
  },
  unit: { fontSize: 11, color: Colors.muted, marginTop: 2 },
});
