import { useEffect, useRef, useCallback } from 'react';
import { Alert } from 'react-native';
import {
  startBackgroundTracking,
  stopBackgroundTracking,
} from '../location/backgroundLocation';
import { useRunStore } from '../store/runStore';

export function useGPS() {
  const { active } = useRunStore();
  const errorShownRef = useRef(false);

  const startTracking = useCallback(async () => {
    try {
      errorShownRef.current = false;
      await startBackgroundTracking();
    } catch (err) {
      if (!errorShownRef.current) {
        errorShownRef.current = true;
        Alert.alert(
          'GPS unavailable',
          'Turn on GPS and allow location access (prefer "Allow all the time") so RunX can track your run in the background.'
        );
      }
      console.warn('RunX GPS error:', err);
    }
  }, []);

  const stopTracking = useCallback(async () => {
    try {
      await stopBackgroundTracking();
    } catch (err) {
      console.warn('RunX stop GPS error:', err);
    }
    errorShownRef.current = false;
  }, []);

  useEffect(() => {
    if (active.status === 'running') {
      startTracking();
    } else if (active.status === 'paused' || active.status === 'idle') {
      stopTracking();
    }
    return () => {
      stopBackgroundTracking().catch(() => undefined);
    };
  }, [active.status, startTracking, stopTracking]);

  return { startTracking, stopTracking };
}
