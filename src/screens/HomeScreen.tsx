// src/screens/HomeScreen.tsx
import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { requestRunPermissions } from '../location/backgroundLocation';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import { useRunStore } from '../store/runStore';
import { getTodayDistanceKm, getWeeklySummary } from '../utils/stats';
import { formatTime } from '../utils/gps';
import { formatKm } from '../utils/format';
import { useActiveRunSync } from '../hooks/useActiveRunSync';
import { Colors, Spacing } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import DailyGoalCard from '../components/DailyGoalCard';
import WeeklySummaryCard from '../components/WeeklySummaryCard';
import AppButton from '../components/AppButton';
import Card from '../components/Card';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    history,
    startRun,
    dailyGoalKm,
    active,
    hasActiveRun,
    discardActiveRun,
  } = useRunStore();

  useActiveRunSync();

  const todayKm = useMemo(() => getTodayDistanceKm(history), [history]);
  const weekly = useMemo(() => getWeeklySummary(history), [history]);
  const inProgress = hasActiveRun();

  const handleStartRun = async () => {
    if (inProgress) {
      router.push('/tracking');
      return;
    }
    try {
      const ok = await requestRunPermissions();
      if (!ok) return;
      const started = startRun();
      if (!started) {
        Alert.alert('Run in progress', 'Resume your current run or discard it first.');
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
      contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader title="RunX" subtitle="Track your run, hit your goals" />

      {inProgress && (
        <View style={styles.section}>
          <Card style={styles.resumeCard}>
            <Text style={styles.resumeBadge}>
              {active.status === 'paused' ? 'PAUSED RUN' : 'RUN IN PROGRESS'}
            </Text>
            <Text style={styles.resumeKm}>{formatKm(active.distanceMetres)}</Text>
            <Text style={styles.resumeMeta}>
              {formatTime(active.elapsedSeconds)} total · pace {active.avgPace}/km
            </Text>
            <AppButton
              label={active.status === 'paused' ? 'Resume Run' : 'Back to Run'}
              onPress={() => router.push('/tracking')}
              size="lg"
              style={{ marginTop: Spacing.md }}
            />
            <AppButton
              label="Discard Run"
              onPress={handleDiscard}
              variant="outline"
              style={{ marginTop: Spacing.sm }}
            />
          </Card>
        </View>
      )}

      <View style={styles.section}>
        <DailyGoalCard targetKm={dailyGoalKm} completedKm={todayKm} />
      </View>

      <View style={styles.section}>
        <WeeklySummaryCard
          totalKm={weekly.totalKm}
          totalRuns={weekly.totalRuns}
          avgKm={weekly.avgKm}
        />
      </View>

      {!inProgress && (
        <View style={styles.startWrap}>
          <AppButton label="Start Run" onPress={handleStartRun} size="lg" />
        </View>
      )}

      {history.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Recent Runs</Text>
          {history.slice(0, 3).map((run) => (
            <View key={run.id} style={styles.section}>
              <Card>
                <Text style={styles.runDate}>
                  {format(new Date(run.startedAt), 'EEE, MMM d')}
                </Text>
                <View style={styles.runRow}>
                  <Text style={styles.runKm}>{formatKm(run.distanceMetres)}</Text>
                  <Text style={styles.runTime}>
                    {formatTime(run.durationSeconds)} for {formatKm(run.distanceMetres)}
                  </Text>
                </View>
              </Card>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  section: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  startWrap: { paddingHorizontal: Spacing.lg, marginVertical: Spacing.lg },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  resumeCard: { borderColor: Colors.accent, borderWidth: 1.5 },
  resumeBadge: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.accentDark,
    letterSpacing: 1,
    marginBottom: Spacing.sm,
  },
  resumeKm: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.text,
    fontFamily: 'BarlowCondensed_800ExtraBold',
  },
  resumeMeta: { fontSize: 14, color: Colors.textSecondary, marginTop: 4 },
  runDate: { fontSize: 12, color: Colors.muted },
  runRow: { marginTop: Spacing.xs, gap: 4 },
  runKm: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.accentDark,
    fontFamily: 'BarlowCondensed_800ExtraBold',
  },
  runTime: { fontSize: 13, color: Colors.textSecondary },
});
