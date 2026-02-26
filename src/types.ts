export type Priority = 'high' | 'medium' | 'low';
export type Category = 'work' | 'personal' | 'study' | 'other';
export type FilterStatus = '' | 'active' | 'completed';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: Category;
  priority: Priority;
  dueDate: string;
  subtasks: Subtask[];
  notes: string;
  timerElapsed: number;
  timerRunning: boolean;
  timerStartedAt: number | null;
  createdAt: string;
}

export interface Filters {
  search: string;
  category: Category | '';
  priority: Priority | '';
  status: FilterStatus;
}
