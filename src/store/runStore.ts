import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getMissionProgressKm } from '../utils/mission';

export interface Coordinate {
  latitude: number;
  longitude: number;
  timestamp: number;
}

export interface Lap {
  number: number;
  distanceMetres: number;
  durationSeconds: number;
  pace: string;
}

export interface RunRecord {
  id: string;
  title: string;
  startedAt: string;
  durationSeconds: number;
  distanceMetres: number;
  avgPace: string;
  route: Coordinate[];
  laps: Lap[];
}

export interface PersonalGoal {
  title: string;
  description: string;
  why: string;
  targetDistanceKm: number;
}

export interface MissionRecord extends PersonalGoal {
  id: string;
  startedAt: string;
  completedAt: string | null;
  status: 'active' | 'completed';
}

export interface FeedbackEntry {
  id: string;
  rating: number;
  text: string;
  createdAt: string;
}

export type RunStatus = 'idle' | 'running' | 'paused' | 'finished';

interface ActiveRun {
  status: RunStatus;
  startedAt: number | null;
  pausedAt: number | null;
  totalPausedMs: number;
  elapsedSeconds: number;
  distanceMetres: number;
  currentPace: string;
  avgPace: string;
  route: Coordinate[];
  laps: Lap[];
}

interface RunStore {
  active: ActiveRun;
  hasActiveRun: () => boolean;
  startRun: () => boolean;
  pauseRun: () => void;
  resumeRun: () => void;
  discardActiveRun: () => void;
  stopRun: () => RunRecord;
  syncElapsed: () => void;
  addCoordinate: (coord: Coordinate) => void;
  addDistance: (metres: number) => void;
  setPace: (current: string, avg: string) => void;

  history: RunRecord[];
  saveRun: (record: RunRecord) => void;
  deleteRun: (id: string) => void;

  dailyGoalKm: number;
  setDailyGoalKm: (km: number) => void;

  missions: MissionRecord[];
  activeMissionId: string | null;
  startMission: (goal: PersonalGoal) => void;
  checkMissionCompletion: () => void;

  /** @deprecated use missions — kept for migration */
  personalGoal: PersonalGoal | null;
  setPersonalGoal: (goal: PersonalGoal) => void;

  feedbackList: FeedbackEntry[];
  submitFeedback: (rating: number, text: string) => void;

  lastAchievementDate: string | null;
  markAchievementShown: (dateKey: string) => void;

}

const defaultActive: ActiveRun = {
  status: 'idle',
  startedAt: null,
  pausedAt: null,
  totalPausedMs: 0,
  elapsedSeconds: 0,
  distanceMetres: 0,
  currentPace: '--:--',
  avgPace: '--:--',
  route: [],
  laps: [],
};

const defaultPersonalGoal: PersonalGoal = {
  title: '',
  description: '',
  why: '',
  targetDistanceKm: 50,
};

export const useRunStore = create<RunStore>()(
  persist(
    (set, get) => ({
      active: { ...defaultActive },
      history: [],
      dailyGoalKm: 5,
      missions: [],
      activeMissionId: null,
      personalGoal: null,
      feedbackList: [],
      lastAchievementDate: null,

      hasActiveRun: () => {
        const s = get().active.status;
        return s === 'running' || s === 'paused';
      },

      startRun: () => {
        if (get().hasActiveRun()) return false;
        set({
          active: {
            ...defaultActive,
            status: 'running',
            startedAt: Date.now(),
          },
        });
        return true;
      },

      pauseRun: () =>
        set((s) => ({
          active: {
            ...s.active,
            status: 'paused',
            pausedAt: Date.now(),
            elapsedSeconds: computeElapsed(s.active),
          },
        })),

      resumeRun: () =>
        set((s) => {
          const pauseDelta = s.active.pausedAt
            ? Date.now() - s.active.pausedAt
            : 0;
          return {
            active: {
              ...s.active,
              status: 'running',
              pausedAt: null,
              totalPausedMs: s.active.totalPausedMs + pauseDelta,
            },
          };
        }),

      discardActiveRun: () => set({ active: { ...defaultActive } }),

      syncElapsed: () =>
        set((s) => ({
          active: {
            ...s.active,
            elapsedSeconds: computeElapsed(s.active),
          },
        })),

      addCoordinate: (coord) =>
        set((s) => ({
          active: { ...s.active, route: [...s.active.route, coord] },
        })),

      addDistance: (metres) =>
        set((s) => ({
          active: {
            ...s.active,
            distanceMetres: s.active.distanceMetres + metres,
          },
        })),

      setPace: (current, avg) =>
        set((s) => ({
          active: { ...s.active, currentPace: current, avgPace: avg },
        })),

      stopRun: () => {
        const active = { ...get().active, elapsedSeconds: computeElapsed(get().active) };
        const secPerKm =
          active.distanceMetres > 0
            ? (active.elapsedSeconds / active.distanceMetres) * 1000
            : 0;
        const pm = Math.floor(secPerKm / 60);
        const ps = Math.round(secPerKm % 60);
        const record: RunRecord = {
          id: Date.now().toString(),
          title: getAutoTitle(),
          startedAt: new Date(active.startedAt ?? Date.now()).toISOString(),
          durationSeconds: active.elapsedSeconds,
          distanceMetres: active.distanceMetres,
          avgPace: `${pm}:${String(ps).padStart(2, '0')}`,
          route: [],
          laps: active.laps,
        };
        set({ active: { ...defaultActive } });
        return record;
      },

      saveRun: (record) => {
        set((s) => ({ history: [record, ...s.history] }));
        get().checkMissionCompletion();
      },

      deleteRun: (id) =>
        set((s) => ({ history: s.history.filter((r) => r.id !== id) })),

      setDailyGoalKm: (km) => set({ dailyGoalKm: Math.max(0.5, km) }),

      startMission: (goal) => {
        const id = Date.now().toString();
        const mission: MissionRecord = {
          id,
          title: goal.title,
          description: goal.description,
          why: goal.why,
          targetDistanceKm: goal.targetDistanceKm,
          startedAt: new Date().toISOString(),
          completedAt: null,
          status: 'active',
        };
        set((s) => ({
          missions: [mission, ...s.missions],
          activeMissionId: id,
          personalGoal: goal,
        }));
      },

      setPersonalGoal: (goal) => get().startMission(goal),

      checkMissionCompletion: () => {
        const { missions, activeMissionId, history } = get();
        if (!activeMissionId) return;
        const mission = missions.find((m) => m.id === activeMissionId);
        if (!mission || mission.status !== 'active') return;

        const progressKm = getMissionProgressKm(history, mission);
        if (progressKm >= mission.targetDistanceKm) {
          set((s) => ({
            missions: s.missions.map((m) =>
              m.id === mission.id
                ? {
                    ...m,
                    status: 'completed' as const,
                    completedAt: new Date().toISOString(),
                  }
                : m
            ),
            activeMissionId: null,
          }));
        }
      },

      submitFeedback: (rating, text) =>
        set((s) => ({
          feedbackList: [
            {
              id: Date.now().toString(),
              rating,
              text,
              createdAt: new Date().toISOString(),
            },
            ...s.feedbackList,
          ],
        })),

      markAchievementShown: (dateKey) => set({ lastAchievementDate: dateKey }),
    }),
    {
      name: 'runx-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        history: s.history,
        dailyGoalKm: s.dailyGoalKm,
        missions: s.missions,
        activeMissionId: s.activeMissionId,
        personalGoal: s.personalGoal,
        feedbackList: s.feedbackList,
        lastAchievementDate: s.lastAchievementDate,
        active:
          s.active.status === 'running' || s.active.status === 'paused'
            ? s.active
            : defaultActive,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        if (state.personalGoal && (!state.missions || state.missions.length === 0)) {
          const id = `migrated-${Date.now()}`;
          state.missions = [
            {
              id,
              ...state.personalGoal,
              startedAt: new Date().toISOString(),
              completedAt: null,
              status: 'active',
            },
          ];
          state.activeMissionId = id;
        }
      },
    }
  )
);

export { defaultPersonalGoal };

function computeElapsed(active: ActiveRun): number {
  if (!active.startedAt) return 0;
  if (active.status === 'paused' && active.pausedAt) {
    return Math.floor(
      (active.pausedAt - active.startedAt - active.totalPausedMs) / 1000
    );
  }
  if (active.status === 'running') {
    return Math.floor(
      (Date.now() - active.startedAt - active.totalPausedMs) / 1000
    );
  }
  return active.elapsedSeconds;
}

function getAutoTitle(): string {
  const hour = new Date().getHours();
  if (hour < 9) return 'Morning Run';
  if (hour < 12) return 'Late Morning Run';
  if (hour < 14) return 'Lunchtime Run';
  if (hour < 17) return 'Afternoon Run';
  if (hour < 20) return 'Evening Run';
  return 'Night Run';
}
