export interface MissionMilestone {
  km: number;
  label: string;
  pct: number;
  completed: boolean;
}

/** Build 4 mission checkpoints from the user's target distance. */
export function buildMissionMilestones(
  targetKm: number,
  currentKm: number
): MissionMilestone[] {
  if (targetKm <= 0) return [];

  const steps = [
    { fraction: 0.25, name: 'First Push' },
    { fraction: 0.5, name: 'Halfway Hero' },
    { fraction: 0.75, name: 'Almost There' },
    { fraction: 1, name: 'Mission Complete' },
  ];

  return steps.map(({ fraction, name }) => {
    const km = Math.round(targetKm * fraction * 10) / 10;
    return {
      km,
      label: name,
      pct: fraction * 100,
      completed: currentKm >= km,
    };
  });
}

export function getMissionStatus(progress: number): string {
  if (progress >= 100) return 'Mission Accomplished';
  if (progress >= 75) return 'Final Stretch';
  if (progress >= 50) return 'Halfway There';
  if (progress >= 25) return 'Building Momentum';
  if (progress > 0) return 'Mission Started';
  return 'Ready to Launch';
}
