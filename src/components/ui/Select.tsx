"use client";

import React from "react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function Select({
  options,
  value,
  onChange,
  className = "",
}: SelectProps) {
  return (
    <div
      className={`
        bg-surface-container px-4 py-1.5 rounded-full flex items-center gap-2
        cursor-pointer hover:bg-surface-container-high transition-colors
        ${className}
      `}
    >
      <span className="text-xs font-bold text-on-surface-variant uppercase">
        Votacao:
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent text-xs font-extrabold font-headline text-on-surface
          border-none outline-none cursor-pointer appearance-none pr-4"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <span className="material-symbols-outlined text-sm -ml-2">
        expand_more
      </span>
    </div>
  );
}
