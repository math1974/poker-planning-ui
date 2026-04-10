"use client";

import { useState, useCallback, useRef } from "react";
import { TOAST_DURATION_MS, MAX_TOASTS } from "@/lib/constants";

export type ToastType = "success" | "warning" | "info";

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counterRef = useRef(0);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message: string, type: ToastType = "info") => {
      const id = `toast-${++counterRef.current}`;
      const toast: Toast = { id, message, type };

      setToasts((prev) => {
        const next = [...prev, toast];
        if (next.length > MAX_TOASTS) {
          return next.slice(next.length - MAX_TOASTS);
        }
        return next;
      });

      setTimeout(() => {
        removeToast(id);
      }, TOAST_DURATION_MS);

      return id;
    },
    [removeToast]
  );

  return { toasts, addToast, removeToast };
}
