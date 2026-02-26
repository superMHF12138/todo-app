import { useState, useRef } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { useToast } from './Toast';
import { renderMarkdown } from '../utils/markdown';
import { compressAndInsertImage } from '../utils/imageUtils';
import './NotesPanel.css';

interface NotesPanelProps {
  taskId: string;
  notes: string;
}

export function NotesPanel({ taskId, notes }: NotesPanelProps) {
  const { updateNotes } = useTaskContext();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'edit' | 'preview'>('edit');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of Array.from(items)) {
      if (item.type.startsWith('image/')) {
        e.preventDefault();
        const file = item.getAsFile();
        if (file && textareaRef.current) {
          compressAndInsertImage(
            file,
            textareaRef.current,
            (val) => updateNotes(taskId, val),
            showToast,
          );
        }
        return;
      }
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer?.files;
    if (!files?.length || !textareaRef.current) return;
    for (const file of Array.from(files)) {
      if (file.type.startsWith('image/')) {
        compressAndInsertImage(
          file,
          textareaRef.current,
          (val) => updateNotes(taskId, val),
          showToast,
        );
      }
    }
  };

  return (
    <div className="notes-section">
      <div className="notes-tabs">
        <button
          className={`notes-tab ${tab === 'edit' ? 'active' : ''}`}
          onClick={() => setTab('edit')}
        >
          编辑
        </button>
        <button
          className={`notes-tab ${tab === 'preview' ? 'active' : ''}`}
          onClick={() => setTab('preview')}
        >
          预览
        </button>
      </div>
      {tab === 'edit' && (
        <>
          <div className="notes-toolbar">
            <span className="notes-toolbar-hint">Ctrl+V 粘贴图片 | 支持拖拽图片到此</span>
          </div>
          <textarea
            ref={textareaRef}
            className="notes-editor"
            placeholder={'支持 Markdown 语法...\n# 标题\n**粗体** *斜体* ~~删除线~~\n- 列表项\n> 引用\n`代码` ```代码块```\n[链接](url) ![图片](url)\n— 可直接粘贴或拖拽图片'}
            value={notes}
            onChange={(e) => updateNotes(taskId, e.target.value)}
            onPaste={handlePaste}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
          />
        </>
      )}
      {tab === 'preview' && (
        <div className="notes-preview">
          {notes ? (
            <div dangerouslySetInnerHTML={{ __html: renderMarkdown(notes) }} />
          ) : (
            <div className="notes-empty">暂无笔记</div>
          )}
        </div>
      )}
    </div>
  );
}
