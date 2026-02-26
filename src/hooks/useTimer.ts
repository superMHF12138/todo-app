import { useEffect, useRef } from 'react';
import type { Task } from '../types';

export function useTimerTick(
  tasks: Task[],
  onTick: () => void,
): void {
  const intervalRef = useRef<number | null>(null);
  const hasRunning = tasks.some((t) => t.timerRunning);

  useEffect(() => {
    if (hasRunning) {
      intervalRef.current = window.setInterval(onTick, 1000);
    }
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [hasRunning, onTick]);
}
