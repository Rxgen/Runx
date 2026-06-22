// src/screens/HomeScreen.tsx
import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { requestRunPermissions } from '../location/backgroundLocation';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRunStore } from '../store/runStore';
import { getTodayDistanceKm, getWeeklySummary, getWeeklyAvgPace } from '../utils/stats';
import {
  getMissionProgressPercent,
  getActiveMission,
} from '../utils/mission';
import { useActiveRunSync } from '../hooks/useActiveRunSync';
import { Colors, Spacing } from '../theme';
import HomeHeader from '../components/HomeHeader';
import ManOnMissionCard from '../components/ManOnMissionCard';
import RunInProgressCard from '../components/RunInProgressCard';
import DailyGoalCard from '../components/DailyGoalCard';
import WeeklySummaryCard from '../components/WeeklySummaryCard';
import AppButton from '../components/AppButton';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    history,
    missions,
    activeMissionId,
    startRun,
    dailyGoalKm,
    setDailyGoalKm,
    active,
    hasActiveRun,
    discardActiveRun,
  } = useRunStore();

  useActiveRunSync();

  const activeMission = useMemo(
    () => getActiveMission(missions, activeMissionId),
    [missions, activeMissionId]
  );
  const todayKm = useMemo(() => getTodayDistanceKm(history), [history]);
  const weekly = useMemo(() => getWeeklySummary(history), [history]);
  const weeklyPace = useMemo(() => getWeeklyAvgPace(history), [history]);
  const inProgress = hasActiveRun();

  const missionProgressPct = useMemo(
    () =>
      activeMission ? getMissionProgressPercent(history, activeMission) : 0,
    [history, activeMission]
  );

  const handleStartRun = async () => {
    try {
      const ok = await requestRunPermissions();
      if (!ok) return;
      const started = startRun();
      if (!started) {
        router.push('/tracking');
        return;
      }
      router.push('/tracking');
    } catch {
      Alert.alert('Could not start', 'Please enable GPS on your phone.');
    }
  };

  const handleDiscard = () => {
    Alert.alert('Discard run?', 'This run will not be saved to history.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Discard',
        style: 'destructive',
        onPress: () => discardActiveRun(),
      },
    ]);
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      showsVerticalScrollIndicator={false}
    >
      <HomeHeader />

      <View style={styles.section}>
        <ManOnMissionCard
          mission={activeMission}
          progressPct={missionProgressPct}
          subtitle={activeMission?.why || 'Every step brings you closer'}
        />
      </View>

      {inProgress ? (
        <RunInProgressCard
          distanceMetres={active.distanceMetres}
          elapsedSeconds={active.elapsedSeconds}
          avgPace={active.avgPace}
          isPaused={active.status === 'paused'}
          onResume={() => router.push('/tracking')}
          onDiscard={handleDiscard}
        />
      ) : (
        <View style={styles.startWrap}>
          <AppButton label="Start Run" onPress={handleStartRun} size="lg" />
        </View>
      )}

      <DailyGoalCard
        targetKm={dailyGoalKm}
        completedKm={todayKm}
        onSaveTarget={setDailyGoalKm}
      />

      <WeeklySummaryCard
        totalKm={weekly.totalKm}
        totalRuns={weekly.totalRuns}
        avgPace={weeklyPace}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  section: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  startWrap: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
});
