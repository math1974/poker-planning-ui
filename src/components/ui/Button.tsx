"use client";

import React from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: React.ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "primary-gradient text-white font-headline font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95",
  secondary:
    "bg-white/80 backdrop-blur-sm border border-outline-variant/30 text-on-surface font-headline font-bold hover:bg-white active:scale-95",
  ghost:
    "text-on-surface-variant hover:text-on-surface hover:bg-surface-container active:scale-95",
  danger:
    "bg-error text-on-error font-headline font-bold hover:opacity-90 active:scale-95",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-6 py-3 text-base rounded-xl",
  lg: "px-10 py-4 text-base rounded-full",
};

export default function Button({
  variant = "primary",
  size = "md",
  icon,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 transition-all
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${disabled ? "opacity-40 pointer-events-none" : ""}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
