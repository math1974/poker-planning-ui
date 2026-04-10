"use client";

import React from "react";
import Button from "@/components/ui/Button";

interface ActionBarProps {
  votedCount: number;
  totalCount: number;
  isRevealed: boolean;
  onReveal: () => void;
  onReset: () => void;
}

export default function ActionBar({
  votedCount,
  totalCount,
  isRevealed,
  onReveal,
  onReset,
}: ActionBarProps) {
  const canReveal = votedCount > 0 && !isRevealed;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
      {!isRevealed && (
        <p className="text-sm text-on-surface-variant font-medium">
          {votedCount} de {totalCount} votaram
        </p>
      )}

      <div className="flex gap-4">
        <Button
          variant="primary"
          size="lg"
          disabled={!canReveal}
          onClick={onReveal}
          icon={
            <span className="material-symbols-outlined">visibility</span>
          }
        >
          Revelar Votos
        </Button>

        <Button
          variant="secondary"
          size="lg"
          disabled={!isRevealed}
          onClick={onReset}
          icon={<span className="material-symbols-outlined">refresh</span>}
        >
          Nova Rodada
        </Button>
      </div>
    </div>
  );
}
