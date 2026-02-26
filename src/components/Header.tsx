import { useRef } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { useToast } from './Toast';
import { exportTasks, importTasks } from '../utils/export';
import './Header.css';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onToggleStats: () => void;
}

export function Header({ theme, onToggleTheme, onToggleStats }: HeaderProps) {
  const { tasks, importTasks: importTasksCtx } = useTaskContext();
  const { showToast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);

  const handleExport = () => exportTasks(tasks);

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await importTasks(file);
      if (confirm(`即将导入 ${data.length} 条任务，将与现有任务合并。继续？`)) {
        importTasksCtx(data);
        showToast(`已导入 ${data.length} 条任务`);
      }
    } catch (err) {
      showToast((err as Error).message, true);
    }
    e.target.value = '';
  };

  return (
    <div className="header glass">
      <h1>&#9745; Todo</h1>
      <div className="header-actions">
        <button className="icon-btn" onClick={onToggleStats} title="统计面板">
          &#128202;
        </button>
        <button className="icon-btn" onClick={handleExport} title="导出数据">
          &#128229;
        </button>
        <button className="icon-btn" onClick={() => fileRef.current?.click()} title="导入数据">
          &#128228;
        </button>
        <button className="icon-btn" onClick={onToggleTheme} title="切换主题">
          {theme === 'dark' ? '\u2600' : '\uD83C\uDF19'}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".json"
          style={{ display: 'none' }}
          onChange={handleImport}
        />
      </div>
    </div>
  );
}
