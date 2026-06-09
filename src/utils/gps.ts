import { LocationObject } from 'expo-location';

const EARTH_RADIUS_M = 6371000;
const MAX_RUN_SPEED_MPS = 12; // ~43 km/h — rejects GPS jumps
const Q = 2;
const R = 16;

export function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_M * c;
}

export interface KalmanState {
  lat: number;
  lon: number;
  variance: number;
}

/** Reject very poor GPS fixes (common indoors / under trees). */
export function isAccuracyAcceptable(location: LocationObject): boolean {
  const accuracy = location.coords.accuracy;
  if (accuracy == null) return true;
  return accuracy <= 35;
}

export function kalmanUpdate(
  state: KalmanState,
  location: LocationObject,
  dt: number
): KalmanState {
  const { coords } = location;
  if (!isAccuracyAcceptable(location)) return state;

  const predictedVariance = state.variance + Q * dt;
  const measurementNoise = Math.max(R, (coords.accuracy ?? 8) ** 2);
  const K = predictedVariance / (predictedVariance + measurementNoise);

  return {
    lat: state.lat + K * (coords.latitude - state.lat),
    lon: state.lon + K * (coords.longitude - state.lon),
    variance: (1 - K) * predictedVariance,
  };
}

export function initKalman(location: LocationObject): KalmanState {
  const accuracy = location.coords.accuracy ?? 8;
  return {
    lat: location.coords.latitude,
    lon: location.coords.longitude,
    variance: accuracy ** 2,
  };
}

/** Dynamic noise gate — stricter when GPS accuracy is good. */
export function isValidMovement(
  prevLat: number,
  prevLon: number,
  newLat: number,
  newLon: number,
  dt: number,
  accuracy: number
): boolean {
  const dist = haversineDistance(prevLat, prevLon, newLat, newLon);
  const minStep = accuracy <= 8 ? 0.8 : accuracy <= 15 ? 1.2 : 2;
  if (dist < minStep) return false;

  const speed = dist / Math.max(dt, 0.5);
  if (speed > MAX_RUN_SPEED_MPS) return false;

  return true;
}

export function formatTime(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function calcPace(distanceMetres: number, elapsedSeconds: number): string {
  if (distanceMetres < 10) return '--:--';
  const secPerKm = (elapsedSeconds / distanceMetres) * 1000;
  const m = Math.floor(secPerKm / 60);
  const s = Math.round(secPerKm % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function formatDistance(metres: number): string {
  if (metres < 1000) return `${Math.round(metres)} m`;
  return (metres / 1000).toFixed(2) + ' km';
}

