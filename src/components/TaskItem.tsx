import { useState, useRef } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { SubtaskList } from './SubtaskList';
import { NotesPanel } from './NotesPanel';
import { TimerPanel } from './TimerPanel';
import { getTaskElapsed, formatTimeShort } from '../utils/time';
import { CAT_LABELS, CAT_BG, CAT_TEXT, PRI_LABELS, PRI_COLORS, DAY_NAMES } from '../constants';
import type { Task } from '../types';
import './TaskItem.css';

interface TaskItemProps {
  task: Task;
  onDragStart: (id: string) => void;
  onDragOver: (e: React.DragEvent, id: string) => void;
  onDrop: (e: React.DragEvent, id: string) => void;
  isDragOver: boolean;
  isDragging: boolean;
}

function formatDueDate(dateStr: string): { text: string; overdue: boolean } {
  if (!dateStr) return { text: '', overdue: false };
  const d = new Date(dateStr + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.floor((d.getTime() - today.getTime()) / 86400000);
  const dayName = DAY_NAMES[d.getDay()];
  const label =
    diff === 0
      ? '今天'
      : diff === 1
        ? '明天'
        : diff === -1
          ? '昨天'
          : `${d.getMonth() + 1}/${d.getDate()} 周${dayName}`;
  return { text: label, overdue: diff < 0 };
}

export function TaskItem({
  task,
  onDragStart,
  onDragOver,
  onDrop,
  isDragOver,
  isDragging,
}: TaskItemProps) {
  const { toggleTask, deleteTask, editTask } = useTaskContext();
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [removing, setRemoving] = useState(false);
  const editRef = useRef<HTMLInputElement>(null);

  const due = formatDueDate(task.dueDate);
  const elapsed = getTaskElapsed(task);
  const hasTimer = elapsed > 0 || task.timerRunning;
  const subtaskCount = task.subtasks.length;
  const subtaskDone = task.subtasks.filter((s) => s.completed).length;

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => deleteTask(task.id), 300);
  };

  const handleEditStart = () => {
    setEditValue(task.title);
    setEditing(true);
    setTimeout(() => {
      editRef.current?.focus();
      editRef.current?.select();
    }, 0);
  };

  const handleEditConfirm = () => {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== task.title) {
      editTask(task.id, trimmed);
    }
    setEditing(false);
  };

  const handleEditKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleEditConfirm();
    if (e.key === 'Escape') setEditing(false);
  };

  const priColor = PRI_COLORS[task.priority];

  return (
    <div
      className={`task-item ${task.completed ? 'completed' : ''} ${isDragging ? 'dragging' : ''} ${isDragOver ? 'drag-over' : ''} ${removing ? 'removing' : ''}`}
      data-id={task.id}
      draggable
      onDragStart={() => onDragStart(task.id)}
      onDragOver={(e) => onDragOver(e, task.id)}
      onDrop={(e) => onDrop(e, task.id)}
    >
      <div className="task-header">
        <div
          className={`task-checkbox ${task.completed ? 'checked' : ''}`}
          onClick={() => toggleTask(task.id)}
        >
          &#10003;
        </div>
        <div className="task-content">
          {editing ? (
            <input
              ref={editRef}
              className="task-title-edit"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleEditConfirm}
              onKeyDown={handleEditKeyDown}
            />
          ) : (
            <div className="task-title">{task.title}</div>
          )}
          <div className="task-meta">
            <span
              className="tag tag-cat"
              style={{
                background: CAT_BG[task.category],
                color: CAT_TEXT[task.category],
              }}
            >
              {CAT_LABELS[task.category]}
            </span>
            <span
              className="tag"
              style={{
                background: `${priColor}33`,
                color: priColor,
              }}
            >
              {PRI_LABELS[task.priority]}
            </span>
            {due.text && (
              <span className={`tag tag-date ${due.overdue ? 'overdue' : ''}`}>
                {due.text}
              </span>
            )}
            {subtaskCount > 0 && (
              <span className="tag tag-date">
                {subtaskDone}/{subtaskCount} 子任务
              </span>
            )}
            {hasTimer && (
              <span className={`tag tag-timer ${task.timerRunning ? 'active' : ''}`}>
                {formatTimeShort(elapsed)}
              </span>
            )}
          </div>
        </div>
        <div className="task-actions">
          <button onClick={() => setExpanded(!expanded)} title="展开详情">
            {expanded ? '\u25B2' : '\u25BC'}
          </button>
          <button onClick={handleEditStart} title="编辑">
            &#9998;
          </button>
          <button className="btn-delete" onClick={handleDelete} title="删除">
            &#128465;
          </button>
        </div>
      </div>

      {expanded && (
        <div className="task-details">
          <SubtaskList taskId={task.id} subtasks={task.subtasks} />
          <NotesPanel taskId={task.id} notes={task.notes} />
          <TimerPanel task={task} />
        </div>
      )}
    </div>
  );
}
