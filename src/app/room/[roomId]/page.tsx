"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSocket } from "@/hooks/useSocket";
import { useRoom } from "@/hooks/useRoom";
import { useVoting } from "@/hooks/useVoting";
import { useToast } from "@/hooks/useToast";
import RoomHeader from "@/components/room/RoomHeader";
import VotingTable from "@/components/room/VotingTable";
import VotingCards from "@/components/room/VotingCards";
import ResultPanel from "@/components/room/ResultPanel";
import ActionBar from "@/components/room/ActionBar";
import ToastContainer from "@/components/ui/Toast";
import Select from "@/components/ui/Select";
import { VotingType } from "@/lib/types";
import { ROOMS, VOTING_TYPE_LABELS } from "@/lib/constants";

export default function RoomPage() {
  const params = useParams();
  const router = useRouter();
  const roomId = params.roomId as string;

  const [nickname, setNickname] = useState<string>("");
  const [initialized, setInitialized] = useState(false);

  const { socket, isConnected } = useSocket();
  const { toasts, addToast, removeToast } = useToast();

  // Load nickname from sessionStorage
  useEffect(() => {
    const saved = sessionStorage.getItem("greenpoker-nickname");
    if (!saved) {
      router.replace("/");
      return;
    }
    setNickname(saved);
    setInitialized(true);
  }, [router]);

  const onUserJoined = useCallback(
    (name: string) => {
      addToast(`${name} entrou na sala`, "success");
    },
    [addToast]
  );

  const onUserLeft = useCallback(
    (name: string) => {
      addToast(`${name} saiu da sala`, "warning");
    },
    [addToast]
  );

  const { roomState, isJoined, error, join, leave } = useRoom({
    socket,
    roomId,
    nickname,
    onUserJoined,
    onUserLeft,
  });

  const {
    castVote,
    reveal,
    reset,
    setType,
    selectedVote,
    votedUserIds,
    revealedVotes,
    results,
    isRevealed,
  } = useVoting({ socket });

  // Auto-join when connected
  useEffect(() => {
    if (isConnected && initialized && nickname && !isJoined && !error) {
      join();
    }
  }, [isConnected, initialized, nickname, isJoined, error, join]);

  // Show join error
  useEffect(() => {
    if (error) {
      addToast(error, "warning");
      setTimeout(() => router.replace("/"), 2000);
    }
  }, [error, addToast, router]);

  // Cleanup on unmount
  useEffect(() => {
    const handleBeforeUnload = () => {
      leave();
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      leave();
    };
  }, [leave]);

  // Resolve room info
  const roomInfo = ROOMS.find((r) => r.id === roomId);
  const currentType: VotingType =
    roomState?.currentVote?.type || "story-points-dev";

  const typeOptions = Object.entries(VOTING_TYPE_LABELS).map(
    ([value, label]) => ({ value, label })
  );

  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-on-surface-variant animate-pulse font-headline">
          Carregando...
        </p>
      </div>
    );
  }

  return (
    <>
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      <RoomHeader
        roomName={roomInfo?.name || roomId}
        roomEmoji={roomInfo?.emoji || ""}
        onlineCount={roomState?.users.length ?? 0}
        currentType={currentType}
        onTypeChange={setType}
        onLeave={leave}
      />

      <main className="pt-24 pb-52 min-h-screen px-4 md:px-6 max-w-7xl mx-auto flex flex-col gap-8">
        {/* Mobile voting type selector */}
        <div className="md:hidden flex justify-center">
          <Select
            options={typeOptions}
            value={currentType}
            onChange={(val) => setType(val as VotingType)}
          />
        </div>

        {/* Results Panel */}
        {results && (
          <ResultPanel results={results} visible={isRevealed} />
        )}

        {/* Voting Table */}
        <VotingTable
          users={roomState?.users ?? []}
          votedUserIds={votedUserIds}
          isRevealed={isRevealed}
          revealedVotes={revealedVotes}
          currentUserId={socket?.id}
        />

        {/* Action Buttons */}
        <div className="flex justify-center">
          <ActionBar
            votedCount={votedUserIds.length}
            totalCount={roomState?.users.length ?? 0}
            isRevealed={isRevealed}
            onReveal={reveal}
            onReset={reset}
          />
        </div>
      </main>

      {/* Bottom Voting Strip */}
      <nav className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl z-50 flex flex-col items-center pt-6 pb-10 px-6 gap-4 shadow-[0_-10px_40px_rgba(0,0,0,0.03)] rounded-t-[2rem]">
        <div className="flex items-center gap-3">
          <div className="h-[2px] w-8 bg-surface-container-highest rounded-full" />
          <p className="text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">
            Sua escolha
          </p>
          <div className="h-[2px] w-8 bg-surface-container-highest rounded-full" />
        </div>
        <VotingCards
          type={currentType}
          selectedValue={selectedVote}
          onSelect={castVote}
          disabled={isRevealed}
        />
      </nav>

      {/* Background decorative blobs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10 opacity-30">
        <div className="absolute top-[10%] right-[-5%] w-[400px] h-[400px] bg-primary-container rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-5%] w-[300px] h-[300px] bg-secondary-container rounded-full blur-[100px]" />
      </div>
    </>
  );
}
