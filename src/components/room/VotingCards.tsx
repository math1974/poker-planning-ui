"use client";

import React from "react";
import { VOTING_OPTIONS } from "@/lib/constants";
import { VotingType } from "@/lib/types";

interface VotingCardsProps {
  type: VotingType;
  selectedValue: string | number | null;
  onSelect: (value: string | number) => void;
  disabled: boolean;
}

export default function VotingCards({
  type,
  selectedValue,
  onSelect,
  disabled,
}: VotingCardsProps) {
  const options = VOTING_OPTIONS[type];
  const isSelected = (value: string | number) =>
    String(selectedValue) === String(value);

  return (
    <div className="flex gap-3 overflow-x-auto w-full max-w-4xl pb-2 justify-start sm:justify-center no-scrollbar">
      {options.map((value) => (
        <button
          key={String(value)}
          onClick={() => onSelect(value)}
          disabled={disabled}
          className={`
            min-w-[56px] h-20 rounded-xl flex items-center justify-center
            font-headline font-extrabold text-xl transition-all
            ${
              isSelected(value)
                ? "bg-primary text-white shadow-lg shadow-primary/30 scale-110 -translate-y-2 relative border-4 border-white"
                : "bg-surface-container-low hover:bg-primary-container hover:text-on-primary-container text-on-surface-variant border border-transparent hover:border-primary/20"
            }
            ${disabled ? "opacity-40 pointer-events-none" : "active:scale-90"}
          `}
        >
          {isSelected(value) ? (
            <>
              <span className="text-2xl">{value}</span>
              <span className="absolute -top-1 -right-1 bg-white text-primary rounded-full p-0.5">
                <span
                  className="material-symbols-outlined text-xs"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
              </span>
            </>
          ) : (
            value
          )}
        </button>
      ))}
    </div>
  );
}
