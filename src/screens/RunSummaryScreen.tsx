// src/screens/RunSummaryScreen.tsx
import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Share,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import { useRunStore } from '../store/runStore';
import { formatTime } from '../utils/gps';
import { formatKm } from '../utils/format';
import { Colors, Spacing } from '../theme';
import AppButton from '../components/AppButton';
import Card from '../components/Card';

export default function RunSummaryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { history } = useRunStore();

  const run = useMemo(() => history.find((r) => r.id === id), [history, id]);

  if (!run) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Text style={styles.muted}>Run not found.</Text>
      </View>
    );
  }

  const handleShare = async () => {
    const dist = formatKm(run.distanceMetres);
    await Share.share({
      message: `Ran ${dist} in ${formatTime(run.durationSeconds)} with RunX! Pace: ${run.avgPace}/km`,
    });
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + Spacing.xl }}
    >
      <Text style={styles.emoji}>✓</Text>
      <Text style={styles.title}>Run Complete</Text>
      <Text style={styles.date}>{format(new Date(run.startedAt), 'EEEE, MMM d · h:mm a')}</Text>

      <Text style={styles.bigDist}>{formatKm(run.distanceMetres)}</Text>
      <Text style={styles.timeForKm}>
        {formatTime(run.durationSeconds)} to complete {formatKm(run.distanceMetres)}
      </Text>

      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text style={styles.statVal}>{formatTime(run.durationSeconds)}</Text>
          <Text style={styles.statLabel}>Time</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statVal}>{run.avgPace}</Text>
          <Text style={styles.statLabel}>Pace /km</Text>
        </Card>
      </View>

      <AppButton label="Share Run" onPress={handleShare} variant="secondary" style={styles.btn} />
      <AppButton label="Back to Home" onPress={() => router.replace('/(tabs)')} style={styles.btn} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg, paddingHorizontal: Spacing.lg },
  muted: { color: Colors.muted, textAlign: 'center', marginTop: 40 },
  emoji: {
    fontSize: 48,
    textAlign: 'center',
    color: Colors.accent,
    marginTop: Spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.accentDark,
    fontFamily: 'BarlowCondensed_800ExtraBold',
    textAlign: 'center',
  },
  date: { fontSize: 14, color: Colors.muted, textAlign: 'center', marginTop: 4 },
  bigDist: {
    fontSize: 52,
    fontWeight: '800',
    color: Colors.text,
    textAlign: 'center',
    fontFamily: 'BarlowCondensed_800ExtraBold',
    marginTop: Spacing.lg,
  },
  timeForKm: {
    fontSize: 17,
    color: Colors.textSecondary,
    textAlign: 'center',
    fontWeight: '600',
    marginTop: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statsRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.lg },
  statCard: { flex: 1, alignItems: 'center' },
  statVal: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.accentDark,
    fontFamily: 'BarlowCondensed_800ExtraBold',
  },
  statLabel: { fontSize: 11, color: Colors.muted, marginTop: 4 },
  btn: { marginBottom: Spacing.sm },
});
