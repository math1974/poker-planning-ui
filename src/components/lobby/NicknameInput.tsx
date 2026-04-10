"use client";

import React, { useEffect } from "react";
import { MIN_NICKNAME_LENGTH, MAX_NICKNAME_LENGTH } from "@/lib/constants";

interface NicknameInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
}

export default function NicknameInput({
  value,
  onChange,
  error,
}: NicknameInputProps) {
  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("greenpoker-nickname");
    if (saved && !value) {
      onChange(saved);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Save to localStorage on change
  useEffect(() => {
    if (value.trim().length >= MIN_NICKNAME_LENGTH) {
      localStorage.setItem("greenpoker-nickname", value.trim());
    }
  }, [value]);

  const isValid =
    value.trim().length >= MIN_NICKNAME_LENGTH &&
    value.trim().length <= MAX_NICKNAME_LENGTH;
  const showError =
    error || (value.length > 0 && !isValid);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <label className="block text-xs font-bold text-on-surface mb-2 uppercase tracking-wider">
          Seu nickname
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, MAX_NICKNAME_LENGTH))}
          placeholder="Ex: DevNinja"
          className={`
            w-full bg-surface-container border-none focus:ring-2 focus:ring-primary/20
            rounded-lg p-4 font-body placeholder:text-outline text-on-surface transition-all
            ${showError ? "ring-2 ring-error/50 animate-shake" : ""}
          `}
        />
        {showError && (
          <p className="text-xs text-error mt-2 font-medium">
            {error || `Nickname deve ter entre ${MIN_NICKNAME_LENGTH} e ${MAX_NICKNAME_LENGTH} caracteres.`}
          </p>
        )}
      </div>
      <div className="flex items-center gap-3 p-4 bg-primary-container/10 rounded-lg">
        <span className="material-symbols-outlined text-primary">info</span>
        <p className="text-sm text-on-primary-container font-medium">
          Isso ajudara outros jogadores a identificarem voce nas salas.
        </p>
      </div>
    </div>
  );
}
