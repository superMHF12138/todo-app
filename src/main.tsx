import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { TaskProvider } from './context/TaskContext';
import { ToastProvider } from './components/Toast';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TaskProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </TaskProvider>
  </StrictMode>,
);
