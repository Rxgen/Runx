import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Card from './Card';
import { Colors, Spacing, Radii, Fonts } from '../theme';

interface Props {
  totalKm: number;
  totalRuns: number;
  avgPace: string;
}

export default function WeeklySummaryCard({ totalKm, totalRuns, avgPace }: Props) {
  const router = useRouter();

  return (
    <View style={styles.outer}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="calendar-outline" size={20} color={Colors.accent} />
          <Text style={styles.title}>This week</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/(tabs)/history')}>
          <Text style={styles.link}>View Details ›</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tiles}>
        <MiniTile
          icon="analytics-outline"
          value={`${totalKm.toFixed(1)}`}
          unit="km done"
        />
        <MiniTile
          icon="walk-outline"
          value={String(totalRuns)}
          unit="runs"
        />
        <MiniTile
          icon="speedometer-outline"
          value={avgPace}
          unit="avg pace"
        />
      </View>
    </View>
  );
}

function MiniTile({
  icon,
  value,
  unit,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  unit: string;
}) {
  return (
    <Card style={styles.tile} elevated>
      <Ionicons name={icon} size={22} color={Colors.accent} />
      <Text style={styles.val}>{value}</Text>
      <Text style={styles.unit}>{unit}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  outer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  title: { fontSize: 17, fontWeight: '800', color: Colors.text },
  link: { fontSize: 13, fontWeight: '700', color: Colors.accent },
  tiles: { flexDirection: 'row', gap: Spacing.sm },
  tile: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
    minHeight: 100,
    justifyContent: 'center',
  },
  val: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
    fontFamily: Fonts.display,
    marginTop: 6,
  },
  unit: { fontSize: 10, color: Colors.muted, marginTop: 2, fontWeight: '600' },
});
