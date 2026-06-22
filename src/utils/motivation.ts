import { MissionRecord, RunRecord } from '../store/runStore';
import { buildMissionMilestones, MissionMilestone } from './milestones';

export function buildWelcomeMessage(why?: string): string {
  if (!why?.trim()) return 'Welcome back. Your next run is waiting.';
  const trimmed = why.trim();
  const phrase = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  return `Welcome back. ${phrase} is waiting.`;
}

export function getNextMilestone(
  milestones: MissionMilestone[]
): MissionMilestone | null {
  return milestones.find((m) => !m.completed) ?? null;
}

export function getDailyGoalMissionHint(
  progressKm: number,
  targetKm: number,
  todayKm: number,
  dailyGoalKm: number
): string | null {
  if (targetKm <= 0) return null;

  const remainingToday = Math.max(0, dailyGoalKm - todayKm);
  const milestones = buildMissionMilestones(targetKm, progressKm);

  if (remainingToday === 0 && todayKm >= dailyGoalKm) {
    const next = getNextMilestone(milestones);
    if (!next) return 'Daily goal crushed. Mission accomplished!';
    return `Today's goal done — ${next.label} is next.`;
  }

  const projectedKm = progressKm + remainingToday;
  const next = getNextMilestone(milestones);
  if (!next) return null;

  if (projectedKm >= next.km) {
    return `Complete today → move to ${next.label}.`;
  }

  const gap = (next.km - projectedKm).toFixed(1);
  return `Complete today → ${gap} km from ${next.label}.`;
}

export function getRunMotivationLine(
  run: RunRecord,
  mission: MissionRecord | null,
  history: RunRecord[]
): string {
  if (!mission) return 'Every run builds momentum.';

  const missionStart = new Date(mission.startedAt).getTime();
  const runTime = new Date(run.startedAt).getTime();
  const missionRuns = history.filter(
    (r) => new Date(r.startedAt).getTime() >= missionStart
  );

  const beforeKm =
    missionRuns
      .filter((r) => new Date(r.startedAt).getTime() < runTime)
      .reduce((s, r) => s + r.distanceMetres, 0) / 1000;

  const runKm = run.distanceMetres / 1000;
  const afterKm = beforeKm + runKm;

  const afterMilestones = buildMissionMilestones(mission.targetDistanceKm, afterKm);
  const beforeMilestones = buildMissionMilestones(mission.targetDistanceKm, beforeKm);

  for (let i = 0; i < afterMilestones.length; i++) {
    if (afterMilestones[i].completed && !beforeMilestones[i].completed) {
      return `This run unlocked ${afterMilestones[i].label}.`;
    }
  }

  const next = getNextMilestone(afterMilestones);
  if (!next) return 'Mission complete — legendary.';

  const left = Math.max(0, next.km - afterKm);
  if (left < 0.1) return `Almost at ${next.label} — one more push.`;
  return `${left.toFixed(1)} km closer to ${next.label}.`;
}
