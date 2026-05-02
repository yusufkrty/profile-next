"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useState,
} from "react";
import { ToastAnimateWrapper } from "@/components/ui/ToastAnimateWrapper";
import {
  TOAST_LEAVE_MS,
  TOAST_VISIBLE_MS,
} from "@/components/ui/toastConstants";

type ToastPayload = {
  message: string;
  id: number;
  leaving: boolean;
};

const ToastContext = createContext<((message: string) => void) | null>(null);

export function useToast(): (message: string) => void {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastPayload | null>(null);
  const titleId = useId();

  const show = useCallback((message: string) => {
    setToast({ message, id: Date.now(), leaving: false });
  }, []);

  useEffect(() => {
    if (!toast) return;

    if (toast.leaving) {
      const t = window.setTimeout(() => setToast(null), TOAST_LEAVE_MS);
      return () => window.clearTimeout(t);
    }

    const t = window.setTimeout(() => {
      setToast((prev) =>
        prev && prev.id === toast.id ? { ...prev, leaving: true } : prev,
      );
    }, TOAST_VISIBLE_MS);
    return () => window.clearTimeout(t);
  }, [toast]);

  return (
    <ToastContext.Provider value={show}>
      {children}
      {toast ? (
        <div
          className="pointer-events-none fixed right-4 top-4 z-50 w-[min(100%,20rem)] sm:right-6 sm:top-6"
          aria-live="polite"
          aria-relevant="additions text"
        >
          <ToastAnimateWrapper
            motionKey={`${toast.id}-${toast.leaving ? "leave" : "enter"}`}
            leaving={toast.leaving}
          >
            <div
              role="status"
              aria-labelledby={titleId}
              className="pointer-events-auto overflow-hidden rounded-2xl border border-zinc-200 bg-white text-sm text-zinc-900 shadow-lg dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
            >
              <div className="px-4 py-3">
                <div id={titleId} className="font-semibold">
                  Başarılı
                </div>
                <p className="mt-1 leading-6 text-zinc-700 dark:text-zinc-300">
                  {toast.message}
                </p>
              </div>

              {!toast.leaving ? (
                <div className="border-t border-zinc-100 px-4 pb-3 pt-2 dark:border-zinc-800/80">
                  <div className="flex flex-col items-end gap-1.5" aria-hidden>
                    <div className="flex w-full justify-end pr-4">
                      <div
                        className="h-0 w-0 border-l-[8px] border-r-[8px] border-t-[10px] border-l-transparent border-r-transparent border-t-white drop-shadow-[0_1px_0_rgb(228_228_231)] dark:border-t-zinc-950 dark:drop-shadow-[0_1px_0_rgb(39_39_42)]"
                        aria-hidden
                      />
                    </div>
                    <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-zinc-200/95 dark:bg-zinc-800/95">
                      <div
                        className="absolute inset-y-0 right-0 w-full origin-right rounded-full bg-gradient-to-l from-emerald-500 via-teal-500 to-sky-500 shadow-[0_0_12px_rgba(14,165,233,0.35)]"
                        style={{
                          animation: `toast-progress-shrink ${TOAST_VISIBLE_MS}ms linear forwards`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </ToastAnimateWrapper>
        </div>
      ) : null}
    </ToastContext.Provider>
  );
}
