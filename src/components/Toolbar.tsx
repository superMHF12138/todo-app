import type { Filters, Category, Priority, FilterStatus } from '../types';
import './Toolbar.css';

interface ToolbarProps {
  filters: Filters;
  onChange: (f: Filters) => void;
}

export function Toolbar({ filters, onChange }: ToolbarProps) {
  return (
    <div className="toolbar glass">
      <input
        className="search-box"
        type="text"
        placeholder="&#128269; 搜索任务..."
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
      />
      <select
        className="filter-select"
        value={filters.category}
        onChange={(e) => onChange({ ...filters, category: e.target.value as Category | '' })}
      >
        <option value="">全部分类</option>
        <option value="work">工作</option>
        <option value="personal">个人</option>
        <option value="study">学习</option>
        <option value="other">其他</option>
      </select>
      <select
        className="filter-select"
        value={filters.priority}
        onChange={(e) => onChange({ ...filters, priority: e.target.value as Priority | '' })}
      >
        <option value="">全部优先级</option>
        <option value="high">高</option>
        <option value="medium">中</option>
        <option value="low">低</option>
      </select>
      <select
        className="filter-select"
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value as FilterStatus })}
      >
        <option value="">全部状态</option>
        <option value="active">未完成</option>
        <option value="completed">已完成</option>
      </select>
    </div>
  );
}
