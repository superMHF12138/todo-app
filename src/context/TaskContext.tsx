import { createContext, useContext, useCallback, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEY } from '../constants';
import type { Task, Category, Priority } from '../types';

function genId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

interface TaskContextValue {
  tasks: Task[];
  addTask: (title: string, category: Category, priority: Priority, dueDate: string) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  editTask: (id: string, title: string) => void;
  reorderTasks: (srcId: string, tgtId: string) => void;
  addSubtask: (taskId: string, title: string) => void;
  toggleSubtask: (taskId: string, subId: string) => void;
  deleteSubtask: (taskId: string, subId: string) => void;
  updateNotes: (id: string, notes: string) => void;
  startTimer: (id: string) => void;
  pauseTimer: (id: string) => void;
  resetTimer: (id: string) => void;
  importTasks: (newTasks: Task[]) => void;
  timerTick: () => void;
}

const TaskContext = createContext<TaskContextValue | null>(null);

function migrateTasks(tasks: Task[]): Task[] {
  return tasks.map((t) => ({
    ...t,
    notes: t.notes ?? '',
    timerElapsed: t.timerElapsed ?? 0,
    timerRunning: t.timerRunning ?? false,
    timerStartedAt: t.timerStartedAt ?? null,
  }));
}

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEY, []);
  const migrated = migrateTasks(tasks);

  const addTask = useCallback(
    (title: string, category: Category, priority: Priority, dueDate: string) => {
      const task: Task = {
        id: genId(),
        title,
        completed: false,
        category,
        priority,
        dueDate,
        subtasks: [],
        notes: '',
        timerElapsed: 0,
        timerRunning: false,
        timerStartedAt: null,
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [task, ...prev]);
    },
    [setTasks],
  );

  const deleteTask = useCallback(
    (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id)),
    [setTasks],
  );

  const toggleTask = useCallback(
    (id: string) =>
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))),
    [setTasks],
  );

  const editTask = useCallback(
    (id: string, title: string) =>
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t))),
    [setTasks],
  );

  const reorderTasks = useCallback(
    (srcId: string, tgtId: string) => {
      setTasks((prev) => {
        const arr = [...prev];
        const srcIdx = arr.findIndex((t) => t.id === srcId);
        const tgtIdx = arr.findIndex((t) => t.id === tgtId);
        if (srcIdx < 0 || tgtIdx < 0) return prev;
        const [item] = arr.splice(srcIdx, 1);
        arr.splice(tgtIdx, 0, item);
        return arr;
      });
    },
    [setTasks],
  );

  const addSubtask = useCallback(
    (taskId: string, title: string) =>
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId
            ? { ...t, subtasks: [...t.subtasks, { id: genId(), title, completed: false }] }
            : t,
        ),
      ),
    [setTasks],
  );

  const toggleSubtask = useCallback(
    (taskId: string, subId: string) =>
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId
            ? {
                ...t,
                subtasks: t.subtasks.map((s) =>
                  s.id === subId ? { ...s, completed: !s.completed } : s,
                ),
              }
            : t,
        ),
      ),
    [setTasks],
  );

  const deleteSubtask = useCallback(
    (taskId: string, subId: string) =>
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId ? { ...t, subtasks: t.subtasks.filter((s) => s.id !== subId) } : t,
        ),
      ),
    [setTasks],
  );

  const updateNotes = useCallback(
    (id: string, notes: string) =>
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, notes } : t))),
    [setTasks],
  );

  const startTimer = useCallback(
    (id: string) =>
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, timerRunning: true, timerStartedAt: Date.now() } : t,
        ),
      ),
    [setTasks],
  );

  const pauseTimer = useCallback(
    (id: string) =>
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id !== id || !t.timerRunning) return t;
          return {
            ...t,
            timerElapsed: t.timerElapsed + (Date.now() - (t.timerStartedAt || Date.now())),
            timerRunning: false,
            timerStartedAt: null,
          };
        }),
      ),
    [setTasks],
  );

  const resetTimer = useCallback(
    (id: string) =>
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id
            ? { ...t, timerElapsed: 0, timerRunning: false, timerStartedAt: null }
            : t,
        ),
      ),
    [setTasks],
  );

  const importTasksFn = useCallback(
    (newTasks: Task[]) => setTasks((prev) => [...migrateTasks(newTasks), ...prev]),
    [setTasks],
  );

  const timerTick = useCallback(() => {
    // Force re-render for running timers by setting tasks to same ref
    setTasks((prev) => [...prev]);
  }, [setTasks]);

  const value: TaskContextValue = {
    tasks: migrated,
    addTask,
    deleteTask,
    toggleTask,
    editTask,
    reorderTasks,
    addSubtask,
    toggleSubtask,
    deleteSubtask,
    updateNotes,
    startTimer,
    pauseTimer,
    resetTimer,
    importTasks: importTasksFn,
    timerTick,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTaskContext(): TaskContextValue {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider');
  return ctx;
}
