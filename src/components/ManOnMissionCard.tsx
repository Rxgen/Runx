import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MissionRecord } from '../store/runStore';
import { Colors, Spacing, Radii, Shadow } from '../theme';
import Card from './Card';

interface Props {
  mission: MissionRecord | null;
  progressPct: number;
  subtitle?: string;
}

export default function ManOnMissionCard({ mission, progressPct, subtitle }: Props) {
  const router = useRouter();
  const pct = Math.min(100, Math.max(0, progressPct));
  const thumbLeft = `${Math.max(4, Math.min(92, pct))}%` as `${number}%`;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => router.push('/(tabs)/journey')}
    >
      <Card style={styles.card}>
        <Text style={styles.title}>Man on Mission</Text>
        <Text style={styles.sub}>
          {subtitle || mission?.why || 'Every step brings you closer'}
        </Text>

        <View style={styles.trackWrap}>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${pct}%` }]} />
            <View style={[styles.thumb, { left: thumbLeft }]}>
              <Ionicons name="walk" size={16} color={Colors.white} />
            </View>
          </View>
          <View style={styles.flagWrap}>
            <Ionicons name="flag" size={22} color={Colors.accent} />
          </View>
        </View>

        <Text style={styles.pctLine}>
          <Text style={styles.pctNum}>{pct}%</Text> of mission completed
        </Text>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bg2,
    ...Shadow.card,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 4,
  },
  sub: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  trackWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  track: {
    flex: 1,
    height: 10,
    backgroundColor: Colors.bg3,
    borderRadius: Radii.full,
    position: 'relative',
    justifyContent: 'center',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: Colors.accent,
    borderRadius: Radii.full,
  },
  thumb: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -15,
    top: -10,
    borderWidth: 2,
    borderColor: Colors.white,
    ...Shadow.card,
  },
  flagWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pctLine: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  pctNum: {
    color: Colors.accent,
    fontWeight: '800',
  },
});
