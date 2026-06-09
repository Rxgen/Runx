import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { format } from 'date-fns';
import { MissionRecord } from '../store/runStore';
import { Colors, Spacing, Radii, Fonts } from '../theme';
import ProgressBar from './ProgressBar';

interface Props {
  mission: MissionRecord;
  progressKm: number;
  progressPct: number;
  compact?: boolean;
}

export default function MissionCard({ mission, progressKm, progressPct, compact }: Props) {
  const done = mission.status === 'completed';
  const remaining = Math.max(0, mission.targetDistanceKm - progressKm);

  return (
    <View style={[styles.card, done && styles.cardDone]}>
      <View style={styles.topRow}>
        <Text style={styles.badge}>{done ? 'COMPLETED' : 'IN PROGRESS'}</Text>
        <Text style={styles.date}>
          {format(new Date(mission.startedAt), 'MMM d, yyyy')}
        </Text>
      </View>

      <Text style={styles.title}>{mission.title}</Text>

      {!compact && mission.why ? (
        <Text style={styles.why} numberOfLines={2}>"{mission.why}"</Text>
      ) : null}

      <Text style={styles.kmLine}>
        {progressKm.toFixed(1)} / {mission.targetDistanceKm} km
        {done ? ' ✓' : ` · ${remaining.toFixed(1)} km left`}
      </Text>

      <ProgressBar progress={progressPct} />
      <Text style={styles.pct}>{progressPct}% complete</Text>

      {done && mission.completedAt ? (
        <Text style={styles.completedOn}>
          Finished {format(new Date(mission.completedAt), 'MMM d, yyyy')}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bg2,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  cardDone: { borderColor: Colors.accent },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.xs },
  badge: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.accentDark,
    letterSpacing: 0.8,
  },
  date: { fontSize: 11, color: Colors.muted },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
    fontFamily: Fonts.display,
    marginBottom: Spacing.xs,
  },
  why: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: Spacing.sm,
  },
  kmLine: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.accentDark,
    marginBottom: Spacing.sm,
  },
  pct: { fontSize: 11, color: Colors.muted, textAlign: 'right', marginTop: 4 },
  completedOn: { fontSize: 12, color: Colors.accentDark, marginTop: Spacing.sm, fontWeight: '600' },
});
