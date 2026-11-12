import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import type { ToastItem, ToastVariant } from '../../types';
import { cn } from '../../utils/cn';

interface ToastItemProps {
  toast: ToastItem;
  onDismiss: (id: string) => void;
}

const variantStyles: Record<
  ToastVariant,
  { container: string; icon: string; IconComponent: typeof CheckCircle2 }
> = {
  success: {
    container:
      'border-emerald-500/30 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100',
    icon: 'text-emerald-600 dark:text-emerald-400',
    IconComponent: CheckCircle2,
  },
  error: {
    container:
      'border-rose-500/30 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100',
    icon: 'text-rose-600 dark:text-rose-400',
    IconComponent: AlertCircle,
  },
  warning: {
    container:
      'border-amber-500/30 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100',
    icon: 'text-amber-600 dark:text-amber-400',
    IconComponent: AlertTriangle,
  },
  info: {
    container:
      'border-indigo-500/30 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100',
    icon: 'text-indigo-600 dark:text-indigo-400',
    IconComponent: Info,
  },
};

export function Toast({ toast, onDismiss }: ToastItemProps) {
  const { container, icon, IconComponent } = variantStyles[toast.variant];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.96 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      role="alert"
      aria-live={toast.variant === 'error' ? 'assertive' : 'polite'}
      className={cn(
        'pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border p-4 shadow-lg backdrop-blur-md',
        container
      )}
    >
      <IconComponent className={cn('mt-0.5 h-5 w-5 shrink-0', icon)} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        {toast.title && <p className="text-sm font-semibold">{toast.title}</p>}
        <p className="text-sm text-slate-600 dark:text-slate-300">{toast.message}</p>
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Close notification"
        className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </motion.div>
  );
}

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div
      aria-label="Notifications"
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2.5 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

