import type { Task } from '../types';

export function getTaskElapsed(t: Task): number {
  let elapsed = t.timerElapsed || 0;
  if (t.timerRunning && t.timerStartedAt) {
    elapsed += Date.now() - t.timerStartedAt;
  }
  return elapsed;
}

export function formatTime(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return (
    String(h).padStart(2, '0') +
    ':' +
    String(m).padStart(2, '0') +
    ':' +
    String(s).padStart(2, '0')
  );
}

export function formatTimeShort(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  if (h > 0) return h + 'h' + (m > 0 ? m + 'm' : '');
  if (m > 0) return m + 'm';
  return totalSec + 's';
}
