import { Colors } from '../theme';

/** Green ramp that deepens as progress increases — "trending" fill. */
export function getTrendingProgressColor(progress: number): string {
  const pct = Math.min(100, Math.max(0, progress));
  if (pct >= 85) return Colors.accentDark;
  if (pct >= 60) return '#4CAF50';
  if (pct >= 35) return Colors.accent;
  if (pct >= 10) return '#81C784';
  return '#B2DFB2';
}
