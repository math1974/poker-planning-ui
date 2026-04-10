"use client";

import React from "react";

interface ParticipantCardProps {
  nickname: string;
  hasVoted: boolean;
  isRevealed: boolean;
  voteValue?: string | number;
  isCurrentUser: boolean;
}

export default function ParticipantCard({
  nickname,
  hasVoted,
  isRevealed,
  voteValue,
  isCurrentUser,
}: ParticipantCardProps) {
  const initial = nickname.charAt(0).toUpperCase();

  return (
    <div className="flex flex-col items-center gap-4 animate-fade-in">
      {/* Card */}
      <div className="card-container w-20 h-28">
        <div className={`card-inner ${isRevealed && hasVoted ? "flipped" : ""}`}>
          {/* Front face: not voted or voted (face-down) */}
          <div className="card-front w-20 h-28">
            {hasVoted ? (
              // Voted - face down (green card)
              <div className="w-full h-full bg-primary rounded-xl poker-card-back flex items-center justify-center shadow-lg border-4 border-white">
                <span className="material-symbols-outlined text-white text-3xl opacity-40">
                  playing_cards
                </span>
              </div>
            ) : (
              // Not voted - dashed border
              <div className="w-full h-full rounded-xl border-2 border-dashed border-outline-variant flex items-center justify-center opacity-40">
                <span className="material-symbols-outlined text-outline-variant">
                  hourglass_empty
                </span>
              </div>
            )}
          </div>

          {/* Back face: revealed vote */}
          <div className="card-back-face w-20 h-28">
            <div className="w-full h-full bg-white rounded-xl flex flex-col items-center justify-center shadow-xl border-2 border-primary/10 relative">
              <span className="absolute top-2 left-2 font-headline font-bold text-xs text-primary">
                {voteValue}
              </span>
              <span className="font-headline font-extrabold text-3xl text-primary">
                {voteValue}
              </span>
              <span className="absolute bottom-2 right-2 font-headline font-bold text-xs text-primary rotate-180">
                {voteValue}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Name */}
      <span
        className={`
          text-sm font-medium text-center max-w-[80px] truncate
          ${isCurrentUser ? "font-bold text-primary" : hasVoted ? "font-bold text-primary" : "text-on-surface-variant"}
        `}
      >
        {isCurrentUser ? `*${nickname}*` : nickname}
      </span>
    </div>
  );
}
