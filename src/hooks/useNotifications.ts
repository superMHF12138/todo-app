import { useEffect, useRef } from 'react';
import type { Task } from '../types';

export function useNotifications(tasks: Task[]): void {
  const notifiedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const today = new Date().toISOString().split('T')[0];
    tasks.forEach((t) => {
      if (!t.completed && t.dueDate && t.dueDate === today && !notifiedRef.current.has(t.id)) {
        new Notification('Todo 提醒', { body: `「${t.title}」今天到期！` });
        notifiedRef.current.add(t.id);
      }
    });
  }, [tasks]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      const today = new Date().toISOString().split('T')[0];
      tasks.forEach((t) => {
        if (!t.completed && t.dueDate && t.dueDate === today && !notifiedRef.current.has(t.id)) {
          new Notification('Todo 提醒', { body: `「${t.title}」今天到期！` });
          notifiedRef.current.add(t.id);
        }
      });
    }, 60000);
    return () => clearInterval(interval);
  }, [tasks]);
}
