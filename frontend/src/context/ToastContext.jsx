import { createContext, useContext, useState, useCallback } from 'react';
import './Toast.css';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  // 💡 Add toast with auto-removal timer
  const addToast = useCallback((message, type = 'info', duration = 3500) => {
    const id = Date.now() + Math.random();

    setToasts((prev) => [...prev, { id, message, type, duration }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Convenience helper methods
  const toast = {
    success: (msg, duration) => addToast(msg, 'success', duration),
    info: (msg, duration) => addToast(msg, 'info', duration),
    warning: (msg, duration) => addToast(msg, 'warning', duration),
    error: (msg, duration) => addToast(msg, 'error', duration),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      
      {/* FLOATING TOAST CONTAINER */}
      <div className="toast-portal-container" aria-live="polite">
        {toasts.map((item) => (
          <div key={item.id} className={`toast-card toast-${item.type}`}>
            <span className="toast-icon">
              {item.type === 'success' && '✓'}
              {item.type === 'error' && '✕'}
              {item.type === 'warning' && '⚠️'}
              {item.type === 'info' && '✦'}
            </span>
            <div className="toast-message">{item.message}</div>
            <button 
              className="toast-dismiss-btn" 
              onClick={() => removeToast(item.id)}
              title="Dismiss"
            >
              ✕
            </button>
            <div 
              className="toast-progress-bar" 
              style={{ animationDuration: `${item.duration}ms` }}
            />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// 💡 Custom hook for components to consume toast easily
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
