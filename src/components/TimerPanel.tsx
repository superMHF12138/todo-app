import { useTaskContext } from '../context/TaskContext';
import { getTaskElapsed, formatTime } from '../utils/time';
import type { Task } from '../types';
import './TimerPanel.css';

interface TimerPanelProps {
  task: Task;
}

export function TimerPanel({ task }: TimerPanelProps) {
  const { startTimer, pauseTimer, resetTimer } = useTaskContext();
  const elapsed = getTaskElapsed(task);

  return (
    <div className="timer-section">
      <div className="timer-display">{formatTime(elapsed)}</div>
      {task.timerRunning ? (
        <button
          className="timer-btn running"
          onClick={() => pauseTimer(task.id)}
          title="暂停"
        >
          &#9646;&#9646;
        </button>
      ) : (
        <button
          className="timer-btn"
          onClick={() => startTimer(task.id)}
          title="开始"
        >
          &#9654;
        </button>
      )}
      <button
        className="timer-btn"
        onClick={() => resetTimer(task.id)}
        title="重置"
      >
        &#8634;
      </button>
    </div>
  );
}
