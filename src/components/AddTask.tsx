import { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import type { Category, Priority } from '../types';
import './AddTask.css';

export function AddTask() {
  const { addTask } = useTaskContext();
  const [title, setTitle] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const [category, setCategory] = useState<Category>('work');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');

  const handleAdd = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    addTask(trimmed, category, priority, dueDate);
    setTitle('');
  };

  return (
    <div className="add-area glass">
      <div className="add-main">
        <input
          type="text"
          placeholder="添加新任务..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setShowOptions(true)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button className="btn-primary" onClick={handleAdd}>
          添加
        </button>
      </div>
      {showOptions && (
        <div className="add-options show">
          <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
            <option value="work">工作</option>
            <option value="personal">个人</option>
            <option value="study">学习</option>
            <option value="other">其他</option>
          </select>
          <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
            <option value="medium">中优先级</option>
            <option value="high">高优先级</option>
            <option value="low">低优先级</option>
          </select>
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </div>
      )}
    </div>
  );
}
