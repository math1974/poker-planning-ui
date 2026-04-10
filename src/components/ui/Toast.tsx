"use client";

import React from "react";
import { Toast as ToastType, ToastType as TType } from "@/hooks/useToast";

const typeConfig: Record<TType, { bg: string; icon: string }> = {
  success: { bg: "bg-primary-container text-on-primary-container", icon: "check_circle" },
  warning: { bg: "bg-amber-100 text-amber-900", icon: "warning" },
  info: { bg: "bg-blue-100 text-blue-900", icon: "info" },
};

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastType;
  onDismiss: (id: string) => void;
}) {
  const config = typeConfig[toast.type];

  return (
    <div
      className={`
        ${config.bg} rounded-xl px-4 py-3 shadow-lg flex items-center gap-3
        animate-slide-in-right min-w-[280px] max-w-[400px]
      `}
    >
      <span className="material-symbols-outlined text-lg">{config.icon}</span>
      <p className="flex-1 text-sm font-medium font-body">{toast.message}</p>
      <button
        onClick={() => onDismiss(toast.id)}
        className="opacity-60 hover:opacity-100 transition-opacity"
      >
        <span className="material-symbols-outlined text-lg">close</span>
      </button>
    </div>
  );
}

export default function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastType[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-[100] flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
