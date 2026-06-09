import { MissionRecord, RunRecord } from '../store/runStore';
import { getGoalProgress } from './stats';

export function getMissionProgressKm(
  history: RunRecord[],
  mission: MissionRecord
): number {
  const start = new Date(mission.startedAt).getTime();
  return (
    history
      .filter((r) => new Date(r.startedAt).getTime() >= start)
      .reduce((s, r) => s + r.distanceMetres, 0) / 1000
  );
}

export function getMissionProgressPercent(
  history: RunRecord[],
  mission: MissionRecord
): number {
  const km = getMissionProgressKm(history, mission);
  return getGoalProgress(km, mission.targetDistanceKm);
}

export function getActiveMission(
  missions: MissionRecord[],
  activeMissionId: string | null
): MissionRecord | null {
  if (!activeMissionId) return null;
  return missions.find((m) => m.id === activeMissionId && m.status === 'active') ?? null;
}
