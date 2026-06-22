// src/screens/HistoryScreen.tsx
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import { useRunStore } from '../store/runStore';
import { getWeeklySummary, getWeeklyAvgPace } from '../utils/stats';
import { getMissionProgressKm, getMissionProgressPercent, getActiveMission } from '../utils/mission';
import { getRunMotivationLine } from '../utils/motivation';
import { formatTime } from '../utils/gps';
import { formatKm } from '../utils/format';
import { Colors, Spacing, Radii } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import WeeklySummaryCard from '../components/WeeklySummaryCard';
import MissionCard from '../components/MissionCard';
import Card from '../components/Card';

type Tab = 'runs' | 'missions';

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const { history, missions, activeMissionId } = useRunStore();
  const [tab, setTab] = useState<Tab>('runs');
  const weekly = useMemo(() => getWeeklySummary(history), [history]);
  const weeklyPace = useMemo(() => getWeeklyAvgPace(history), [history]);
  const activeMission = useMemo(
    () => getActiveMission(missions, activeMissionId),
    [missions, activeMissionId]
  );

  const sortedMissions = useMemo(
    () => [...missions].sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime()),
    [missions]
  );

  const subtitle = activeMission?.why
    ? `"${activeMission.why}" — your story in every run.`
    : 'Runs and mission progress — your story in every km.';

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScreenHeader badge="YOUR STORY" title="History" subtitle={subtitle} />

      <View style={styles.summaryWrap}>
        <WeeklySummaryCard
          totalKm={weekly.totalKm}
          totalRuns={weekly.totalRuns}
          avgPace={weeklyPace}
        />
      </View>

      <View style={styles.tabs}>
        <TabBtn label="Runs" active={tab === 'runs'} onPress={() => setTab('runs')} />
        <TabBtn label="Missions" active={tab === 'missions'} onPress={() => setTab('missions')} count={missions.length} />
      </View>

      {tab === 'runs' ? (
        history.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🏃</Text>
            <Text style={styles.emptyText}>No runs yet. Start your first run!</Text>
          </View>
        ) : (
          <FlatList
            data={history}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: insets.bottom + 90, paddingHorizontal: Spacing.lg }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <Card style={styles.runCard}>
                <Text style={styles.date}>
                  {format(new Date(item.startedAt), 'EEEE, MMM d, yyyy')}
                </Text>
                <Text style={styles.km}>{formatKm(item.distanceMetres)}</Text>
                <Text style={styles.timeLine}>
                  {formatTime(item.durationSeconds)} to complete · pace {item.avgPace}/km
                </Text>
                <Text style={styles.motivation}>
                  {getRunMotivationLine(item, activeMission, history)}
                </Text>
              </Card>
            )}
          />
        )
      ) : sortedMissions.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🎯</Text>
          <Text style={styles.emptyText}>No missions yet.</Text>
          <Text style={styles.emptySub}>Go to Mission tab and start your journey.</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={{ paddingBottom: insets.bottom + 90, paddingHorizontal: Spacing.lg }}
          showsVerticalScrollIndicator={false}
        >
          {sortedMissions.map((mission) => {
            const progressKm = getMissionProgressKm(history, mission);
            const progressPct = getMissionProgressPercent(history, mission);
            return (
              <MissionCard
                key={mission.id}
                mission={mission}
                progressKm={progressKm}
                progressPct={progressPct}
              />
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

function TabBtn({
  label,
  active,
  onPress,
  count,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  count?: number;
}) {
  return (
    <TouchableOpacity
      style={[styles.tabBtn, active && styles.tabBtnActive]}
      onPress={onPress}
    >
      <Text style={[styles.tabText, active && styles.tabTextActive]}>
        {label}{count != null && count > 0 ? ` (${count})` : ''}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  summaryWrap: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    backgroundColor: Colors.bg3,
    borderRadius: Radii.md,
    padding: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: Radii.sm,
  },
  tabBtnActive: { backgroundColor: Colors.bg2 },
  tabText: { fontSize: 14, fontWeight: '600', color: Colors.muted },
  tabTextActive: { color: Colors.accentDark },
  runCard: { marginBottom: Spacing.sm },
  date: { fontSize: 12, color: Colors.muted, marginBottom: Spacing.xs },
  km: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.accentDark,
    fontFamily: 'BarlowCondensed_800ExtraBold',
  },
  timeLine: { fontSize: 14, color: Colors.textSecondary, marginTop: 4 },
  motivation: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.accentDark,
    marginTop: Spacing.sm,
    fontStyle: 'italic',
  },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xl },
  emptyEmoji: { fontSize: 48, marginBottom: Spacing.md },
  emptyText: { fontSize: 16, color: Colors.text, fontWeight: '600' },
  emptySub: { fontSize: 14, color: Colors.muted, marginTop: Spacing.sm, textAlign: 'center' },
});
