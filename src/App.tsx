import { useState } from 'react';
import { useTaskContext } from './context/TaskContext';
import { useTheme } from './hooks/useTheme';
import { useTimerTick } from './hooks/useTimer';
import { useNotifications } from './hooks/useNotifications';
import { Header } from './components/Header';
import { Toolbar } from './components/Toolbar';
import { AddTask } from './components/AddTask';
import { TaskList } from './components/TaskList';
import { StatsModal } from './components/StatsModal';
import type { Filters } from './types';
import './App.css';

export default function App() {
  const { tasks, timerTick } = useTaskContext();
  const [theme, toggleTheme] = useTheme();
  const [showStats, setShowStats] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    search: '',
    category: '',
    priority: '',
    status: '',
  });

  useTimerTick(tasks, timerTick);
  useNotifications(tasks);

  return (
    <div className="app">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onToggleStats={() => setShowStats((p) => !p)}
      />
      <Toolbar filters={filters} onChange={setFilters} />
      <AddTask />
      <TaskList filters={filters} />
      {showStats && <StatsModal onClose={() => setShowStats(false)} />}
    </div>
  );
}
