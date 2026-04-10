"use client";

import React from "react";

interface RoomCardProps {
  id: string;
  name: string;
  emoji: string;
  description: string;
  onlineCount: number;
  disabled: boolean;
  onClick: () => void;
}

export default function RoomCard({
  name,
  emoji,
  description,
  onlineCount,
  disabled,
  onClick,
}: RoomCardProps) {
  return (
    <div
      className="
        group bg-surface-container-lowest p-6 rounded-xl
        shadow-[0_4px_24px_rgba(0,0,0,0.02)]
        border border-transparent hover:border-primary/20
        transition-all duration-300 flex flex-col
      "
    >
      <div className="flex justify-between items-start mb-10">
        <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-3xl">
          {emoji}
        </div>
        <div className="flex flex-col items-end">
          <span className="flex items-center gap-1.5 text-xs font-bold text-on-surface-variant bg-surface-container px-3 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            {onlineCount} online
          </span>
        </div>
      </div>

      <h4 className="font-headline text-xl font-extrabold text-on-surface mb-2">
        {name}
      </h4>
      <p className="text-sm text-on-surface-variant mb-8">{description}</p>

      <button
        onClick={onClick}
        disabled={disabled}
        className={`
          mt-auto w-full primary-gradient text-white font-headline font-bold
          py-4 rounded-full active:scale-95 transition-transform
          flex items-center justify-center gap-2
          ${disabled ? "opacity-40 pointer-events-none" : ""}
        `}
      >
        Entrar
        <span className="material-symbols-outlined text-lg">login</span>
      </button>
    </div>
  );
}
