import type { Category, Priority } from './types';

export const STORAGE_KEY = 'todo_app_data';
export const THEME_KEY = 'todo_app_theme';
export const MAX_IMG_WIDTH = 800;
export const TOAST_DURATION = 3000;

export const CAT_LABELS: Record<Category, string> = {
  work: '工作',
  personal: '个人',
  study: '学习',
  other: '其他',
};

export const CAT_COLORS: Record<Category, string> = {
  work: '#007AFF',
  personal: '#AF52DE',
  study: '#34C759',
  other: '#8E8E93',
};

export const CAT_BG: Record<Category, string> = {
  work: 'rgba(0,122,255,0.1)',
  personal: 'rgba(175,82,222,0.1)',
  study: 'rgba(52,199,89,0.1)',
  other: 'rgba(142,142,147,0.1)',
};

export const CAT_TEXT: Record<Category, string> = {
  work: '#007AFF',
  personal: '#AF52DE',
  study: '#34C759',
  other: '#8E8E93',
};

export const PRI_LABELS: Record<Priority, string> = {
  high: '高',
  medium: '中',
  low: '低',
};

export const PRI_COLORS: Record<Priority, string> = {
  high: '#FF3B30',
  medium: '#FF9500',
  low: '#007AFF',
};

export const DAY_NAMES = ['日', '一', '二', '三', '四', '五', '六'];
