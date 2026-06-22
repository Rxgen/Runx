import { isSameDay, startOfWeek, endOfWeek, isWithinInterval } from 'date-fns';
import { RunRecord } from '../store/runStore';

export function getTodayRuns(history: RunRecord[]): RunRecord[] {
  const today = new Date();
  return history.filter((r) => isSameDay(new Date(r.startedAt), today));
}

export function getTodayDistanceKm(history: RunRecord[]): number {
  return getTodayRuns(history).reduce((s, r) => s + r.distanceMetres, 0) / 1000;
}

export function getWeeklyRuns(history: RunRecord[]): RunRecord[] {
  const now = new Date();
  const start = startOfWeek(now, { weekStartsOn: 1 });
  const end = endOfWeek(now, { weekStartsOn: 1 });
  return history.filter((r) =>
    isWithinInterval(new Date(r.startedAt), { start, end })
  );
}

export function getWeeklySummary(history: RunRecord[]) {
  const runs = getWeeklyRuns(history);
  const totalKm = runs.reduce((s, r) => s + r.distanceMetres, 0) / 1000;
  const totalRuns = runs.length;
  const avgKm = totalRuns > 0 ? totalKm / totalRuns : 0;
  return { totalKm, totalRuns, avgKm };
}

export function getTotalDistanceKm(history: RunRecord[]): number {
  return history.reduce((s, r) => s + r.distanceMetres, 0) / 1000;
}

export function getWeeklyAvgPace(history: RunRecord[]): string {
  const runs = getWeeklyRuns(history);
  if (runs.length === 0) return '0:00';
  const totalSec = runs.reduce((s, r) => s + r.durationSeconds, 0);
  const totalM = runs.reduce((s, r) => s + r.distanceMetres, 0);
  if (totalM < 100) return '0:00';
  const secPerKm = (totalSec / totalM) * 1000;
  const m = Math.floor(secPerKm / 60);
  const sec = Math.round(secPerKm % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
}

export function getGoalProgress(currentKm: number, targetKm: number): number {
  if (targetKm <= 0) return 0;
  return Math.min(100, Math.round((currentKm / targetKm) * 100));
}
