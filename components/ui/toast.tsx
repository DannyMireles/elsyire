"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

type Variant = "default" | "success" | "error";

interface ToastAction {
  label: string;
  onClick: () => void;
  variant?: "primary" | "ghost";
}

interface ToastInput {
  title: string;
  description?: string;
  variant?: Variant;
  /** ms; 0 = sticky (default for toasts with actions). */
  duration?: number;
  actions?: ToastAction[];
}

interface ToastItem extends ToastInput {
  id: number;
}

const ToastCtx = createContext<{
  toast: (t: ToastInput) => number;
  dismiss: (id: number) => void;
} | null>(null);

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
}

const ACCENT: Record<Variant, string> = {
  default: "bg-gold",
  success: "bg-olive",
  error: "bg-berry",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id: number) => {
    setItems((list) => list.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (t: ToastInput) => {
      const id = ++idRef.current;
      setItems((list) => [...list, { ...t, id }]);
      const duration = t.duration ?? (t.actions?.length ? 0 : 4000);
      if (duration > 0) setTimeout(() => dismiss(id), duration);
      return id;
    },
    [dismiss],
  );

  return (
    <ToastCtx.Provider value={{ toast, dismiss }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex flex-col items-center gap-2.5 p-4 sm:items-end sm:p-6">
        <AnimatePresence initial={false}>
          {items.map((t) => (
            <ToastCard key={t.id} toast={t} onClose={() => dismiss(t.id)} />
          ))}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}

function ToastCard({ toast, onClose }: { toast: ToastItem; onClose: () => void }) {
  const variant = toast.variant ?? "default";
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.97 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto flex w-[min(92vw,24rem)] overflow-hidden rounded-xl border border-ink/10 bg-paper shadow-[0_24px_60px_-28px_rgba(92,58,58,0.55)]"
      role="status"
      aria-live="polite"
    >
      <span className={`w-1 shrink-0 ${ACCENT[variant]}`} aria-hidden />
      <div className="flex flex-1 items-start gap-3 p-4">
        <div className="flex-1">
          <p className="font-display text-lg leading-snug text-ink">{toast.title}</p>
          {toast.description && (
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{toast.description}</p>
          )}
          {toast.actions?.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {toast.actions.map((a) => (
                <button
                  key={a.label}
                  type="button"
                  onClick={() => {
                    a.onClick();
                    onClose();
                  }}
                  className={
                    a.variant === "primary"
                      ? "rounded-full bg-ink px-4 py-1.5 text-sm text-paper transition-colors hover:bg-berry-deep"
                      : "rounded-full px-4 py-1.5 text-sm text-ink-soft transition-colors hover:text-ink"
                  }
                >
                  {a.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss"
          className="-m-1 shrink-0 p-1 text-ink-faint transition-colors hover:text-ink"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}
