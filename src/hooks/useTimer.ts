import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { useRunStore } from '../store/runStore';

export function useTimer() {
  const { active, syncElapsed } = useRunStore();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const onAppState = (state: AppStateStatus) => {
      if (state === 'active') syncElapsed();
    };
    const sub = AppState.addEventListener('change', onAppState);

    if (active.status === 'running') {
      activateKeepAwakeAsync();
      syncElapsed();
      intervalRef.current = setInterval(() => syncElapsed(), 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (active.status === 'paused') {
        syncElapsed();
      } else {
        deactivateKeepAwake();
      }
    }

    return () => {
      sub.remove();
      if (intervalRef.current) clearInterval(intervalRef.current);
      deactivateKeepAwake();
    };
  }, [active.status, syncElapsed]);
}
