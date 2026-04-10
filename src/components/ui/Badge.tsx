"use client";

import React from "react";

type BadgeVariant = "default" | "success" | "warning" | "info" | "error";

interface BadgeProps {
  variant?: BadgeVariant;
  pulse?: boolean;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-surface-container text-on-surface-variant",
  success: "bg-primary-container/20 text-primary border border-primary/10",
  warning: "bg-amber-100 text-amber-800",
  info: "bg-blue-100 text-blue-800",
  error: "bg-error-container/20 text-error",
};

export default function Badge({
  variant = "default",
  pulse = false,
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold
        ${variantClasses[variant]}
        ${pulse ? "animate-pulse_glow" : ""}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
