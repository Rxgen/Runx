import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatKm } from '../utils/format';
import { formatTime } from '../utils/gps';
import { Colors, Spacing, Radii } from '../theme';
import AppButton from './AppButton';

interface Props {
  distanceMetres: number;
  elapsedSeconds: number;
  avgPace: string;
  isPaused: boolean;
  onResume: () => void;
  onDiscard: () => void;
}

export default function RunInProgressCard({
  distanceMetres,
  elapsedSeconds,
  avgPace,
  isPaused,
  onResume,
  onDiscard,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.heading}>Run in progress</Text>
        <View style={styles.liveBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>{isPaused ? 'PAUSED' : 'LIVE'}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.left}>
          <Text style={styles.km}>{formatKm(distanceMetres)}</Text>
          <View style={styles.statsRow}>
            <Stat icon="time-outline" label="Duration" value={formatTime(elapsedSeconds)} />
            <Stat icon="speedometer-outline" label="Pace (min/km)" value={avgPace} />
          </View>
        </View>
        <View style={styles.pathArt}>
          <Ionicons name="location" size={18} color="rgba(255,255,255,0.7)" />
          <View style={styles.dash} />
          <View style={styles.dash} />
          <View style={styles.dash} />
          <Ionicons name="flag" size={22} color={Colors.white} />
        </View>
      </View>

      <View style={styles.actions}>
        <AppButton
          label={isPaused ? 'Resume Run' : 'Back to Run'}
          onPress={onResume}
          variant="black"
          style={styles.actionBtn}
        />
        <AppButton
          label="Discard Run"
          onPress={onDiscard}
          variant="white"
          style={styles.actionBtn}
        />
      </View>
    </View>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.stat}>
      <Ionicons name={icon} size={14} color="rgba(255,255,255,0.75)" />
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statVal}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.accent,
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  heading: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B6B',
  },
  liveText: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: 0.5,
  },
  body: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: Spacing.lg,
  },
  left: { flex: 1 },
  km: {
    fontSize: 42,
    fontWeight: '800',
    color: Colors.white,
    fontFamily: 'BarlowCondensed_800ExtraBold',
    marginBottom: Spacing.md,
  },
  statsRow: { flexDirection: 'row', gap: Spacing.lg },
  stat: { gap: 2 },
  statLabel: { fontSize: 10, color: 'rgba(255,255,255,0.7)' },
  statVal: { fontSize: 14, fontWeight: '700', color: Colors.white },
  pathArt: {
    alignItems: 'center',
    gap: 4,
    paddingBottom: 8,
    opacity: 0.9,
  },
  dash: {
    width: 2,
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.45)',
    borderRadius: 1,
  },
  actions: { flexDirection: 'row', gap: Spacing.sm },
  actionBtn: { flex: 1 },
});
