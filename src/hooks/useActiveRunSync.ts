import { useEffect } from 'react';
import { useRunStore } from '../store/runStore';

/** Sync timer after app reopens with a saved paused/running session. */
export function useActiveRunSync() {
  const { active, syncElapsed } = useRunStore();

  useEffect(() => {
    if (active.status === 'running' || active.status === 'paused') {
      syncElapsed();
    }
  }, [active.status, syncElapsed]);
}
