// src/screens/AchievementsTabScreen.tsx
import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRunStore } from '../store/runStore';
import { getTotalDistanceKm } from '../utils/stats';
import {
  getCompletedMissionBadges,
  getDailyGoalWinDays,
  getUnlockedMilestoneBadges,
} from '../utils/achievements';
import { Colors, Spacing, Radii } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';

export default function AchievementsTabScreen() {
  const insets = useSafeAreaInsets();
  const { history, missions, dailyGoalKm } = useRunStore();

  const dailyWins = useMemo(
    () => getDailyGoalWinDays(history, dailyGoalKm),
    [history, dailyGoalKm]
  );
  const completedMissions = useMemo(
    () => getCompletedMissionBadges(missions),
    [missions]
  );
  const milestoneBadges = useMemo(
    () => getUnlockedMilestoneBadges(missions, history),
    [missions, history]
  );
  const totalKm = useMemo(() => getTotalDistanceKm(history), [history]);

  const hasAny =
    dailyWins > 0 ||
    completedMissions.length > 0 ||
    milestoneBadges.length > 0 ||
    totalKm > 0;

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader
        badge="YOUR WINS"
        title="Achievements"
        subtitle="Every km, every goal, every mission — it all counts."
      />

      <View style={styles.statsRow}>
        <StatTile label="Daily goals" value={String(dailyWins)} emoji="☀️" />
        <StatTile label="Missions done" value={String(completedMissions.length)} emoji="🎯" />
        <StatTile label="Total km" value={totalKm.toFixed(0)} emoji="🏃" />
      </View>

      {!hasAny ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🏅</Text>
          <Text style={styles.emptyTitle}>Your first win is waiting</Text>
          <Text style={styles.emptySub}>
            Start a mission, hit your daily goal, and unlock milestones along the way.
          </Text>
        </View>
      ) : (
        <>
          {completedMissions.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Completed missions</Text>
              {completedMissions.map((b) => (
                <BadgeCard key={b.id} emoji={b.emoji} title={b.title} subtitle={b.subtitle} />
              ))}
            </View>
          )}

          {milestoneBadges.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Milestones unlocked</Text>
              {milestoneBadges.map((b) => (
                <BadgeCard key={b.id} emoji={b.emoji} title={b.title} subtitle={b.subtitle} />
              ))}
            </View>
          )}

          {dailyWins > 0 && (
            <View style={styles.section}>
              <Card style={styles.dailyWinCard}>
                <Text style={styles.dailyWinEmoji}>☀️</Text>
                <View style={styles.dailyWinText}>
                  <Text style={styles.dailyWinTitle}>{dailyWins} daily goal{dailyWins === 1 ? '' : 's'} hit</Text>
                  <Text style={styles.dailyWinSub}>Consistency builds confidence.</Text>
                </View>
              </Card>
            </View>
          )}
        </>
      )}
    </ScrollView>
  );
}

function StatTile({
  label,
  value,
  emoji,
}: {
  label: string;
  value: string;
  emoji: string;
}) {
  return (
    <Card style={styles.statTile}>
      <Text style={styles.statEmoji}>{emoji}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Card>
  );
}

function BadgeCard({
  emoji,
  title,
  subtitle,
}: {
  emoji: string;
  title: string;
  subtitle: string;
}) {
  return (
    <Card style={styles.badgeCard}>
      <Text style={styles.badgeEmoji}>{emoji}</Text>
      <View style={styles.badgeInfo}>
        <Text style={styles.badgeTitle}>{title}</Text>
        <Text style={styles.badgeSub}>{subtitle}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  statTile: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  statEmoji: { fontSize: 22, marginBottom: 4 },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.accentDark,
    fontFamily: 'BarlowCondensed_800ExtraBold',
  },
  statLabel: { fontSize: 10, color: Colors.muted, fontWeight: '600', marginTop: 2 },
  section: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    letterSpacing: 0.3,
  },
  badgeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.sm,
    borderColor: Colors.accent,
    borderWidth: 1,
  },
  badgeEmoji: { fontSize: 28 },
  badgeInfo: { flex: 1 },
  badgeTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.text,
    fontFamily: 'BarlowCondensed_800ExtraBold',
  },
  badgeSub: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  dailyWinCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.accentLight,
    borderColor: Colors.accent,
    borderWidth: 1,
  },
  dailyWinEmoji: { fontSize: 32 },
  dailyWinText: { flex: 1 },
  dailyWinTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.accentDark,
  },
  dailyWinSub: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  empty: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xxl,
  },
  emptyEmoji: { fontSize: 56, marginBottom: Spacing.md },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
    textAlign: 'center',
  },
  emptySub: {
    fontSize: 14,
    color: Colors.muted,
    textAlign: 'center',
    marginTop: Spacing.sm,
    lineHeight: 20,
  },
});
