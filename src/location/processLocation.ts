import { LocationObject } from 'expo-location';
import { useRunStore } from '../store/runStore';
import {
  haversineDistance,
  kalmanUpdate,
  initKalman,
  isValidMovement,
  calcPace,
  KalmanState,
  isAccuracyAcceptable,
} from '../utils/gps';

let kalman: KalmanState | null = null;
let lastTimestamp: number | null = null;

export function resetLocationTracker(): void {
  kalman = null;
  lastTimestamp = null;
}

export function seedLocationTracker(location: LocationObject): void {
  if (!isAccuracyAcceptable(location)) return;
  kalman = initKalman(location);
  lastTimestamp = location.timestamp;
}

export function processLocationBatch(locations: LocationObject[]): void {
  for (const location of locations) {
    processSingleLocation(location);
  }
}

function processSingleLocation(location: LocationObject): void {
  const state = useRunStore.getState();
  if (state.active.status !== 'running') return;
  if (!isAccuracyAcceptable(location)) return;

  if (!kalman || lastTimestamp === null) {
    seedLocationTracker(location);
    return;
  }

  const dt = Math.max(0.5, (location.timestamp - lastTimestamp) / 1000);
  lastTimestamp = location.timestamp;

  const smoothed = kalmanUpdate(kalman, location, dt);
  const prevLat = kalman.lat;
  const prevLon = kalman.lon;
  const accuracy = location.coords.accuracy ?? 15;

  if (
    !isValidMovement(prevLat, prevLon, smoothed.lat, smoothed.lon, dt, accuracy)
  ) {
    kalman = smoothed;
    return;
  }

  const distMetres = haversineDistance(
    prevLat,
    prevLon,
    smoothed.lat,
    smoothed.lon
  );
  kalman = smoothed;

  state.addDistance(distMetres);
  state.syncElapsed();

  const { distanceMetres, elapsedSeconds } = useRunStore.getState().active;
  const avgPace = calcPace(distanceMetres, elapsedSeconds);
  const instantPace = calcPace(distMetres, dt);
  state.setPace(instantPace, avgPace);
}
