import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastItem {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
}

interface ToastContextType {
  addToast: (toast: Omit<ToastItem, 'id'>) => string;
  removeToast: (id: string) => void;
  success: (message: string, title?: string) => string;
  error: (message: string, title?: string) => string;
  info: (message: string, title?: string) => string;
  warning: (message: string, title?: string) => string;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

// Standalone global trigger so any non-hook or utility code can also dispatch toasts
let globalAddToast: ((toast: Omit<ToastItem, 'id'>) => string) | null = null;

export const toast = {
  success: (message: string, title?: string) => {
    if (globalAddToast) return globalAddToast({ type: 'success', message, title });
    console.log('[Toast:success]', title ? `${title}: ${message}` : message);
    return '';
  },
  error: (message: string, title?: string) => {
    if (globalAddToast) return globalAddToast({ type: 'error', message, title });
    console.error('[Toast:error]', title ? `${title}: ${message}` : message);
    return '';
  },
  info: (message: string, title?: string) => {
    if (globalAddToast) return globalAddToast({ type: 'info', message, title });
    console.log('[Toast:info]', title ? `${title}: ${message}` : message);
    return '';
  },
  warning: (message: string, title?: string) => {
    if (globalAddToast) return globalAddToast({ type: 'warning', message, title });
    console.warn('[Toast:warning]', title ? `${title}: ${message}` : message);
    return '';
  }
};

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (newToast: Omit<ToastItem, 'id'>) => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const item: ToastItem = {
        ...newToast,
        id,
        duration: newToast.duration ?? 4000
      };

      setToasts((prev) => [...prev.slice(-4), item]); // keep maximum 5 active

      if (item.duration && item.duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, item.duration);
      }

      return id;
    },
    [removeToast]
  );

  globalAddToast = addToast;

  const success = useCallback((message: string, title?: string) => addToast({ type: 'success', message, title }), [addToast]);
  const error = useCallback((message: string, title?: string) => addToast({ type: 'error', message, title }), [addToast]);
  const info = useCallback((message: string, title?: string) => addToast({ type: 'info', message, title }), [addToast]);
  const warning = useCallback((message: string, title?: string) => addToast({ type: 'warning', message, title }), [addToast]);

  return (
    <ToastContext.Provider value={{ addToast, removeToast, success, error, info, warning }}>
      {children}
      {/* Toast viewport */}
      <div 
        aria-live="polite" 
        aria-atomic="true"
        className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-3 sm:px-0"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-2xl shadow-warm-lg border backdrop-blur-md transition-all duration-300 animate-in fade-in slide-in-from-bottom-3 ${
              t.type === 'success'
                ? 'bg-[var(--card-bg)] text-warm border-[var(--btn-bg)]'
                : t.type === 'error'
                ? 'bg-[#FBE9EA] text-[#315B63] border-[#B34D52]'
                : t.type === 'warning'
                ? 'bg-[#FAF1E4] text-[#315B63] border-[#A6753B]'
                : 'bg-[var(--card-bg)] text-warm border-[var(--border-color)]'
            }`}
          >
            <div className="shrink-0 mt-0.5">
              {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[var(--success)]" />}
              {t.type === 'error' && <AlertCircle className="w-5 h-5 text-[var(--danger)]" />}
              {t.type === 'warning' && <AlertTriangle className="w-5 h-5 text-[var(--warning)]" />}
              {t.type === 'info' && <Info className="w-5 h-5 text-[var(--btn-bg)]" />}
            </div>

            <div className="flex-1 min-w-0">
              {t.title && <p className="text-xs font-bold leading-tight mb-0.5 text-warm">{t.title}</p>}
              <p className="text-xs leading-relaxed text-warm-muted">{t.message}</p>
            </div>

            <button
              onClick={() => removeToast(t.id)}
              className="shrink-0 text-warm-muted hover:text-warm p-1 rounded-lg transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    return {
      success: toast.success,
      error: toast.error,
      info: toast.info,
      warning: toast.warning,
      addToast: () => '',
      removeToast: () => {}
    };
  }
  return context;
}
