import { useMemo } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { getTaskElapsed, formatTimeShort } from '../utils/time';
import { CAT_LABELS, CAT_COLORS, PRI_LABELS, PRI_COLORS } from '../constants';
import type { Category, Priority, Task } from '../types';
import './StatsModal.css';

interface StatsModalProps {
  onClose: () => void;
}

function computeStats(tasks: Task[]) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;
  const today = new Date().toISOString().split('T')[0];
  const overdue = tasks.filter((t) => !t.completed && t.dueDate && t.dueDate < today).length;
  const totalTime = tasks.reduce((sum, t) => sum + getTaskElapsed(t), 0);

  const byCat: Record<Category, number> = { work: 0, personal: 0, study: 0, other: 0 };
  const byPri: Record<Priority, number> = { high: 0, medium: 0, low: 0 };
  tasks.forEach((t) => {
    byCat[t.category]++;
    byPri[t.priority]++;
  });

  return { total, completed, active, overdue, totalTime, byCat, byPri };
}

export function StatsModal({ onClose }: StatsModalProps) {
  const { tasks } = useTaskContext();
  const stats = useMemo(() => computeStats(tasks), [tasks]);
  const rate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="stats-overlay show" onClick={handleOverlayClick}>
      <div className="stats-panel glass">
        <h2>
          统计面板
          <button className="icon-btn" onClick={onClose}>
            &#10005;
          </button>
        </h2>
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-num">{stats.total}</div>
            <div className="stat-label">总任务</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{stats.completed}</div>
            <div className="stat-label">已完成</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{stats.active}</div>
            <div className="stat-label">进行中</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{stats.overdue}</div>
            <div className="stat-label">已逾期</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{rate}%</div>
            <div className="stat-label">完成率</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{stats.totalTime > 0 ? formatTimeShort(stats.totalTime) : '0s'}</div>
            <div className="stat-label">总耗时</div>
          </div>
        </div>

        <div className="stat-bar-group">
          <h3>按分类</h3>
          {(Object.keys(stats.byCat) as Category[]).map((cat) => (
            <div key={cat} className="stat-bar-row">
              <span className="stat-bar-label">{CAT_LABELS[cat]}</span>
              <div className="stat-bar-track">
                <div
                  className="stat-bar-fill"
                  style={{
                    width: stats.total > 0 ? `${(stats.byCat[cat] / stats.total) * 100}%` : '0%',
                    background: CAT_COLORS[cat],
                  }}
                />
              </div>
              <span className="stat-bar-count">{stats.byCat[cat]}</span>
            </div>
          ))}
        </div>

        <div className="stat-bar-group">
          <h3>按优先级</h3>
          {(Object.keys(stats.byPri) as Priority[]).map((pri) => (
            <div key={pri} className="stat-bar-row">
              <span className="stat-bar-label">{PRI_LABELS[pri]}</span>
              <div className="stat-bar-track">
                <div
                  className="stat-bar-fill"
                  style={{
                    width: stats.total > 0 ? `${(stats.byPri[pri] / stats.total) * 100}%` : '0%',
                    background: PRI_COLORS[pri],
                  }}
                />
              </div>
              <span className="stat-bar-count">{stats.byPri[pri]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
