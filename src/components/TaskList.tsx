import { useState, useMemo } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { TaskItem } from './TaskItem';
import type { Filters, Task } from '../types';
import './TaskList.css';

interface TaskListProps {
  filters: Filters;
}

function filterTasks(tasks: Task[], filters: Filters): Task[] {
  return tasks.filter((t) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!t.title.toLowerCase().includes(q)) return false;
    }
    if (filters.category && t.category !== filters.category) return false;
    if (filters.priority && t.priority !== filters.priority) return false;
    if (filters.status === 'active' && t.completed) return false;
    if (filters.status === 'completed' && !t.completed) return false;
    return true;
  });
}

export function TaskList({ filters }: TaskListProps) {
  const { tasks, reorderTasks } = useTaskContext();
  const [dragSrcId, setDragSrcId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const filtered = useMemo(() => filterTasks(tasks, filters), [tasks, filters]);

  const handleDragStart = (id: string) => {
    setDragSrcId(id);
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    setDragOverId(id);
  };

  const handleDrop = (e: React.DragEvent, tgtId: string) => {
    e.preventDefault();
    if (dragSrcId && dragSrcId !== tgtId) {
      reorderTasks(dragSrcId, tgtId);
    }
    setDragSrcId(null);
    setDragOverId(null);
  };

  const handleDragEnd = () => {
    setDragSrcId(null);
    setDragOverId(null);
  };

  return (
    <div className="task-list-wrapper glass">
      <div className="task-list" onDragEnd={handleDragEnd}>
        {filtered.length === 0 ? (
          <div className="task-list-empty">
            {tasks.length === 0 ? '还没有任务，开始添加吧' : '没有匹配的任务'}
          </div>
        ) : (
          filtered.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              isDragOver={dragOverId === task.id}
              isDragging={dragSrcId === task.id}
            />
          ))
        )}
      </div>
    </div>
  );
}
