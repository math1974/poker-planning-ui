"use client";

import React from "react";
import { VoteResults } from "@/lib/types";

interface ResultPanelProps {
  results: VoteResults;
  visible: boolean;
}

export default function ResultPanel({ results, visible }: ResultPanelProps) {
  if (!visible) return null;

  return (
    <section className="animate-fade-in">
      <p className="font-headline text-[10px] tracking-[0.2em] text-outline font-bold uppercase mb-4">
        Resultado da rodada
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Average */}
        <div className="bg-surface-container-lowest p-6 rounded-xl flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-primary/5">
          <div className="flex flex-col">
            <span className="text-xs text-on-surface-variant">Media</span>
            <span className="font-headline font-extrabold text-2xl">
              {results.average !== null ? results.average : "—"}
            </span>
          </div>
          <span className="material-symbols-outlined text-primary opacity-20 text-4xl">
            calculate
          </span>
        </div>

        {/* Mode */}
        <div className="bg-surface-container-lowest p-6 rounded-xl flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-primary/5">
          <div className="flex flex-col">
            <span className="text-xs text-on-surface-variant">Moda</span>
            <span className="font-headline font-extrabold text-2xl">
              {results.mode.length > 0 ? results.mode.join(", ") : "—"}
            </span>
          </div>
          <span className="material-symbols-outlined text-primary opacity-20 text-4xl">
            trending_up
          </span>
        </div>

        {/* Consensus */}
        <div className="bg-surface-container-lowest p-6 rounded-xl flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-primary/5">
          <div className="flex flex-col">
            <span className="text-xs text-on-surface-variant">Consenso</span>
            <span
              className={`font-headline font-extrabold text-2xl ${
                results.consensus ? "text-primary" : "text-error"
              }`}
            >
              {results.consensus ? "SIM" : "NAO"}
            </span>
          </div>
          <span
            className={`material-symbols-outlined opacity-20 text-4xl ${
              results.consensus ? "text-primary" : "text-error"
            }`}
          >
            {results.consensus ? "handshake" : "priority_high"}
          </span>
        </div>
      </div>
    </section>
  );
}
