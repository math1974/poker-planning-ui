"use client";

import React from "react";
import ParticipantCard from "./ParticipantCard";
import { User } from "@/lib/types";

interface VotingTableProps {
  users: User[];
  votedUserIds: string[];
  isRevealed: boolean;
  revealedVotes: Record<string, string | number> | null;
  currentUserId: string | undefined;
}

export default function VotingTable({
  users,
  votedUserIds,
  isRevealed,
  revealedVotes,
  currentUserId,
}: VotingTableProps) {
  return (
    <section className="relative felt-gradient min-h-[300px] md:min-h-[400px] rounded-[3rem] p-8 md:p-12 flex flex-col items-center justify-center border border-white/50 shadow-inner">
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none overflow-hidden">
        <span className="font-headline font-extrabold text-6xl md:text-8xl whitespace-nowrap">
          GREENPOKER
        </span>
      </div>

      {/* Participant Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 w-full max-w-5xl z-10">
        {users.map((user) => (
          <ParticipantCard
            key={user.id}
            nickname={user.nickname}
            hasVoted={votedUserIds.includes(user.id)}
            isRevealed={isRevealed}
            voteValue={
              revealedVotes ? revealedVotes[user.id] : undefined
            }
            isCurrentUser={user.id === currentUserId}
          />
        ))}
      </div>

      {users.length === 0 && (
        <div className="text-on-surface-variant/40 text-center py-8">
          <span className="material-symbols-outlined text-5xl mb-2">
            group_add
          </span>
          <p className="font-body text-sm">Aguardando participantes...</p>
        </div>
      )}
    </section>
  );
}
