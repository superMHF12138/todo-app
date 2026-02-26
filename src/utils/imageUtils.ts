import { MAX_IMG_WIDTH, STORAGE_KEY } from '../constants';

export function compressAndInsertImage(
  file: File,
  textarea: HTMLTextAreaElement,
  onInsert: (value: string) => void,
  onToast: (msg: string, isError: boolean) => void,
): void {
  if (!file || !file.type.startsWith('image/')) return;

  if (file.size > 2 * 1024 * 1024) {
    onToast(`\u26a0 图片较大（${(file.size / 1024 / 1024).toFixed(1)}MB），正在压缩...`, false);
  }

  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let w = img.width;
      let h = img.height;
      if (w > MAX_IMG_WIDTH) {
        h = Math.round((h * MAX_IMG_WIDTH) / w);
        w = MAX_IMG_WIDTH;
      }
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, w, h);

      let dataUrl = canvas.toDataURL('image/jpeg', 0.7);
      if (file.type === 'image/png' && file.size < 100 * 1024) {
        dataUrl = canvas.toDataURL('image/png');
      }

      const currentSize = new Blob([localStorage.getItem(STORAGE_KEY) || '']).size;
      if (currentSize + dataUrl.length > 4.5 * 1024 * 1024) {
        onToast('\u26a0 存储空间不足，图片过大无法保存。', true);
        return;
      }

      const mdImg = `![image](${dataUrl})`;
      insertAtCursor(textarea, mdImg, onInsert);
      onToast(`\u2705 图片已插入 (${w}x${h})`, false);
    };
    img.onerror = () => onToast('\u274c 图片加载失败', true);
    img.src = ev.target?.result as string;
  };
  reader.onerror = () => onToast('\u274c 文件读取失败', true);
  reader.readAsDataURL(file);
}

function insertAtCursor(
  textarea: HTMLTextAreaElement,
  text: string,
  onInsert: (value: string) => void,
): void {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const before = textarea.value.substring(0, start);
  const after = textarea.value.substring(end);
  const prefix = before.length > 0 && !before.endsWith('\n') ? '\n' : '';
  const suffix = after.length > 0 && !after.startsWith('\n') ? '\n' : '';
  textarea.value = before + prefix + text + suffix + after;
  textarea.selectionStart = textarea.selectionEnd =
    start + prefix.length + text.length + suffix.length;
  onInsert(textarea.value);
  textarea.focus();
}
