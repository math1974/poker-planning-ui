"use client";

import { useEffect, useState, useCallback } from "react";
import { AppSocket } from "@/lib/socket";
import { VotingType, VoteResults } from "@/lib/types";

interface UseVotingOptions {
  socket: AppSocket | null;
}

function computeResults(
  votes: Record<string, string | number>
): VoteResults {
  const values = Object.values(votes);
  const numericValues = values.filter(
    (v): v is number => typeof v === "number"
  );

  let average: number | null = null;
  if (numericValues.length > 0) {
    const sum = numericValues.reduce((a, b) => a + b, 0);
    average = Math.round((sum / numericValues.length) * 10) / 10;
  }

  // Mode: most frequent value(s)
  const freq: Record<string, number> = {};
  for (const v of values) {
    const key = String(v);
    freq[key] = (freq[key] || 0) + 1;
  }
  const maxFreq = Math.max(...Object.values(freq), 0);
  const mode = Object.entries(freq)
    .filter(([, count]) => count === maxFreq)
    .map(([val]) => {
      const num = Number(val);
      return isNaN(num) ? val : num;
    });

  // Consensus: all non-"?" votes are the same AND there are at least 2
  const nonQuestionValues = values.filter((v) => v !== "?");
  const consensus =
    nonQuestionValues.length >= 2 &&
    nonQuestionValues.every((v) => v === nonQuestionValues[0]);

  return { average, mode, consensus };
}

export function useVoting({ socket }: UseVotingOptions) {
  const [selectedVote, setSelectedVote] = useState<string | number | null>(
    null
  );
  const [votedUserIds, setVotedUserIds] = useState<string[]>([]);
  const [revealedVotes, setRevealedVotes] = useState<Record<
    string,
    string | number
  > | null>(null);
  const [results, setResults] = useState<VoteResults | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  const castVote = useCallback(
    (value: string | number) => {
      if (!socket || isRevealed) return;
      socket.emit("vote:cast", { value });
      setSelectedVote(value);
    },
    [socket, isRevealed]
  );

  const reveal = useCallback(() => {
    if (!socket) return;
    socket.emit("vote:reveal");
  }, [socket]);

  const reset = useCallback(() => {
    if (!socket) return;
    socket.emit("vote:reset");
  }, [socket]);

  const setType = useCallback(
    (type: VotingType) => {
      if (!socket) return;
      socket.emit("vote:set-type", { type });
    },
    [socket]
  );

  useEffect(() => {
    if (!socket) return;

    function onVoteUpdated(data: { votedUserIds: string[] }) {
      setVotedUserIds(data.votedUserIds);
    }

    function onVoteRevealed(data: {
      votes: Record<string, string | number>;
    }) {
      setRevealedVotes(data.votes);
      setResults(computeResults(data.votes));
      setIsRevealed(true);
    }

    function onResetDone() {
      setSelectedVote(null);
      setVotedUserIds([]);
      setRevealedVotes(null);
      setResults(null);
      setIsRevealed(false);
    }

    socket.on("vote:updated", onVoteUpdated);
    socket.on("vote:revealed", onVoteRevealed);
    socket.on("vote:reset-done", onResetDone);

    return () => {
      socket.off("vote:updated", onVoteUpdated);
      socket.off("vote:revealed", onVoteRevealed);
      socket.off("vote:reset-done", onResetDone);
    };
  }, [socket]);

  return {
    castVote,
    reveal,
    reset,
    setType,
    selectedVote,
    votedUserIds,
    revealedVotes,
    results,
    isRevealed,
  };
}
