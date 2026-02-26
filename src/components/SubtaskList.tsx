import { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import type { Subtask } from '../types';
import './SubtaskList.css';

interface SubtaskListProps {
  taskId: string;
  subtasks: Subtask[];
}

export function SubtaskList({ taskId, subtasks }: SubtaskListProps) {
  const { addSubtask, toggleSubtask, deleteSubtask } = useTaskContext();
  const [input, setInput] = useState('');

  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    addSubtask(taskId, trimmed);
    setInput('');
  };

  return (
    <div className="subtasks">
      {subtasks.map((s) => (
        <div key={s.id} className={`subtask-item ${s.completed ? 'completed' : ''}`}>
          <div
            className={`task-checkbox ${s.completed ? 'checked' : ''}`}
            onClick={() => toggleSubtask(taskId, s.id)}
          >
            &#10003;
          </div>
          <span>{s.title}</span>
          <button onClick={() => deleteSubtask(taskId, s.id)} title="删除">
            &#10005;
          </button>
        </div>
      ))}
      <div className="subtask-add">
        <input
          placeholder="添加子任务..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button onClick={handleAdd}>添加</button>
      </div>
    </div>
  );
}
