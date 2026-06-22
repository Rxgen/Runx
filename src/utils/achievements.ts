import { format, isSameDay } from 'date-fns';
import { MissionRecord, RunRecord } from '../store/runStore';
import { buildMissionMilestones } from './milestones';
import { getMissionProgressKm } from './mission';

export interface AchievementBadge {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  date?: string;
}

export function getDailyGoalWinDays(
  history: RunRecord[],
  dailyGoalKm: number
): number {
  const byDay = new Map<string, number>();
  for (const run of history) {
    const key = format(new Date(run.startedAt), 'yyyy-MM-dd');
    byDay.set(key, (byDay.get(key) ?? 0) + run.distanceMetres / 1000);
  }
  let wins = 0;
  for (const km of byDay.values()) {
    if (km >= dailyGoalKm) wins++;
  }
  return wins;
}

export function getUnlockedMilestoneBadges(
  missions: MissionRecord[],
  history: RunRecord[]
): AchievementBadge[] {
  const badges: AchievementBadge[] = [];

  for (const mission of missions) {
    const progressKm = getMissionProgressKm(history, mission);
    const milestones = buildMissionMilestones(mission.targetDistanceKm, progressKm);
    for (const m of milestones) {
      if (!m.completed) continue;
      badges.push({
        id: `${mission.id}-${m.km}`,
        title: m.label,
        subtitle: `${m.km} km · ${mission.title}`,
        emoji: m.label === 'Mission Complete' ? '🏆' : '⭐',
      });
    }
  }

  return badges;
}

export function getCompletedMissionBadges(
  missions: MissionRecord[]
): AchievementBadge[] {
  return missions
    .filter((m) => m.status === 'completed')
    .map((m) => ({
      id: m.id,
      title: m.title,
      subtitle: m.completedAt
        ? `Finished ${format(new Date(m.completedAt), 'MMM d, yyyy')}`
        : 'Mission complete',
      emoji: '🎯',
      date: m.completedAt ?? undefined,
    }));
}

export function hadDailyGoalWinToday(
  history: RunRecord[],
  dailyGoalKm: number
): boolean {
  const todayKm = history
    .filter((r) => isSameDay(new Date(r.startedAt), new Date()))
    .reduce((s, r) => s + r.distanceMetres, 0) / 1000;
  return todayKm >= dailyGoalKm;
}
