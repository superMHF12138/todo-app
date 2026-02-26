import { useState, useCallback, createContext, useContext, type ReactNode } from 'react';
import { TOAST_DURATION } from '../constants';
import './Toast.css';

interface ToastContextValue {
  showToast: (msg: string, isError?: boolean) => void;
}

const ToastContext = createContext<ToastContextValue>({ showToast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ msg: string; isError: boolean; visible: boolean }>({
    msg: '',
    isError: false,
    visible: false,
  });

  const showToast = useCallback((msg: string, isError = false) => {
    setToast({ msg, isError, visible: true });
    setTimeout(() => setToast((p) => ({ ...p, visible: false })), TOAST_DURATION);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className={`toast-container ${toast.visible ? 'show' : ''} ${toast.isError ? 'error' : ''}`}>
        {toast.msg}
      </div>
    </ToastContext.Provider>
  );
}
