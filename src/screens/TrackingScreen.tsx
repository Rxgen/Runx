// src/screens/TrackingScreen.tsx
import React, { useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Vibration,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import { useRunStore } from '../store/runStore';
import { useGPS } from '../hooks/useGPS';
import { useTimer } from '../hooks/useTimer';
import { getTodayDistanceKm } from '../utils/stats';
import { formatTime } from '../utils/gps';
import { Colors, Spacing, Radii } from '../theme';
import AppButton from '../components/AppButton';
import { formatKm } from '../utils/format';
import { useActiveRunSync } from '../hooks/useActiveRunSync';

export default function TrackingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    active,
    hasActiveRun,
    pauseRun,
    resumeRun,
    stopRun,
    saveRun,
    dailyGoalKm,
    lastAchievementDate,
    markAchievementShown,
  } = useRunStore();

  useEffect(() => {
    if (!hasActiveRun()) {
      router.replace('/');
    }
  }, [hasActiveRun, router]);

  useGPS();
  useTimer();
  useActiveRunSync();

  const isPaused = active.status === 'paused';

  const handlePauseResume = useCallback(() => {
    Vibration.vibrate(50);
    if (active.status === 'running') pauseRun();
    else resumeRun();
  }, [active.status, pauseRun, resumeRun]);

  const handleStop = useCallback(() => {
    Alert.alert('End Run?', 'Save and finish your run?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Finish',
        style: 'destructive',
        onPress: () => {
          Vibration.vibrate(100);
          const record = stopRun();
          saveRun(record);

          const todayKey = format(new Date(), 'yyyy-MM-dd');
          const todayKm = getTodayDistanceKm(useRunStore.getState().history);
          const goalMet = todayKm >= dailyGoalKm;
          const notShownYet = lastAchievementDate !== todayKey;

          if (goalMet && notShownYet) {
            markAchievementShown(todayKey);
            router.replace('/achievement');
          } else {
            router.replace({ pathname: '/run-summary', params: { id: record.id } });
          }
        },
      },
    ]);
  }, [
    stopRun,
    saveRun,
    dailyGoalKm,
    lastAchievementDate,
    markAchievementShown,
    router,
  ]);

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom + Spacing.md }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Live Run</Text>
        <View style={[styles.badge, isPaused && styles.badgePaused]}>
          <Text style={styles.badgeText}>{isPaused ? 'Paused' : 'Running'}</Text>
        </View>
      </View>

      <View style={styles.distanceHero}>
        <Text style={styles.distanceVal}>{formatKm(active.distanceMetres)}</Text>
        {active.distanceMetres >= 100 && (
          <Text style={styles.timeForKm}>
            {formatTime(active.elapsedSeconds)} to cover {formatKm(active.distanceMetres)}
          </Text>
        )}
      </View>

      <Text style={styles.timer}>{formatTime(active.elapsedSeconds)}</Text>
      <Text style={styles.timerLabel}>elapsed time</Text>

      <View style={styles.paceCard}>
        <Text style={styles.paceLabel}>Average pace</Text>
        <Text style={styles.paceVal}>{active.avgPace} /km</Text>
      </View>

      <Text style={styles.bgHint}>
        Keep GPS on. A notification will show while your run tracks in the background.
      </Text>

      <View style={styles.controls}>
        <AppButton
          label={isPaused ? 'Resume' : 'Pause'}
          onPress={handlePauseResume}
          variant="secondary"
          size="lg"
          style={styles.ctrlBtn}
        />
        <AppButton
          label="Stop Run"
          onPress={handleStop}
          variant="danger"
          size="lg"
          style={styles.ctrlBtn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
    fontFamily: 'BarlowCondensed_800ExtraBold',
  },
  badge: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: Radii.full,
  },
  badgePaused: { backgroundColor: Colors.muted },
  badgeText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  distanceHero: {
    alignItems: 'center',
    marginTop: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  distanceVal: {
    fontSize: 56,
    fontWeight: '800',
    color: Colors.accentDark,
    fontFamily: 'BarlowCondensed_800ExtraBold',
  },
  timeForKm: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
    fontWeight: '600',
  },
  timer: {
    fontSize: 40,
    fontWeight: '800',
    color: Colors.text,
    textAlign: 'center',
    fontFamily: 'BarlowCondensed_800ExtraBold',
  },
  timerLabel: {
    fontSize: 13,
    color: Colors.muted,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  paceCard: {
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.bg2,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  paceLabel: { fontSize: 12, color: Colors.muted, marginBottom: 4 },
  paceVal: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.text,
    fontFamily: 'BarlowCondensed_800ExtraBold',
  },
  bgHint: {
    fontSize: 12,
    color: Colors.muted,
    textAlign: 'center',
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    lineHeight: 18,
  },
  controls: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  ctrlBtn: { width: '100%' },
});
