"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSocket } from "@/hooks/useSocket";
import { useToast } from "@/hooks/useToast";
import NicknameInput from "@/components/lobby/NicknameInput";
import RoomCard from "@/components/lobby/RoomCard";
import ToastContainer from "@/components/ui/Toast";
import { ROOMS } from "@/lib/constants";
import { RoomSummary } from "@/lib/types";
import { MIN_NICKNAME_LENGTH } from "@/lib/constants";

export default function LobbyPage() {
  const router = useRouter();
  const { socket, isConnected } = useSocket();
  const { toasts, addToast, removeToast } = useToast();
  const [nickname, setNickname] = useState("");
  const [roomSummaries, setRoomSummaries] = useState<RoomSummary[]>(
    ROOMS.map((r) => ({ id: r.id, name: r.name, emoji: r.emoji, onlineCount: 0 }))
  );

  // Subscribe to lobby updates
  useEffect(() => {
    if (!socket || !isConnected) return;

    socket.emit("lobby:subscribe");

    function onLobbyUpdate(rooms: RoomSummary[]) {
      setRoomSummaries(rooms);
    }

    socket.on("lobby:update", onLobbyUpdate);

    return () => {
      socket.off("lobby:update", onLobbyUpdate);
    };
  }, [socket, isConnected]);

  const isNicknameValid = nickname.trim().length >= MIN_NICKNAME_LENGTH;

  const handleJoinRoom = (roomId: string) => {
    if (!isNicknameValid) return;
    sessionStorage.setItem("greenpoker-nickname", nickname.trim());
    router.push(`/room/${roomId}`);
  };

  return (
    <>
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-surface/95 backdrop-blur-sm flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">
            playing_cards
          </span>
          <h1 className="font-headline font-extrabold text-primary tracking-tighter">
            GreenPoker
          </h1>
        </div>
        {!isConnected && (
          <span className="text-xs text-on-surface-variant animate-pulse">
            Conectando...
          </span>
        )}
      </header>

      <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline font-extrabold text-4xl text-primary tracking-tight">
              GreenPoker
            </h2>
            <p className="text-on-surface-variant font-body font-medium">
              Estimativas em tempo real
            </p>
          </div>
        </section>

        {/* Nickname Input Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-5 bg-surface-container-lowest p-8 rounded-xl shadow-[0_-4px_40px_rgba(0,230,118,0.06)]">
            <NicknameInput value={nickname} onChange={setNickname} />
          </div>
          <div className="lg:col-span-7 flex items-center justify-center bg-surface-container-low rounded-xl relative overflow-hidden h-48 lg:h-auto">
            <div className="relative z-10 text-center px-8">
              <p className="font-headline text-2xl font-bold text-secondary opacity-60 italic">
                Ready to play?
              </p>
            </div>
          </div>
        </section>

        {/* Room Selection */}
        <section>
          <div className="flex items-end justify-between mb-8 px-2">
            <h3 className="font-headline font-bold text-2xl text-on-surface">
              Escolha sua sala
            </h3>
            <div className="h-px flex-grow mx-6 bg-outline-variant opacity-20" />
            <span className="font-headline text-sm font-bold text-primary">
              {ROOMS.length} DISPONIVEIS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROOMS.map((room) => {
              const summary = roomSummaries.find((s) => s.id === room.id);
              return (
                <RoomCard
                  key={room.id}
                  id={room.id}
                  name={room.name}
                  emoji={room.emoji}
                  description={room.description}
                  onlineCount={summary?.onlineCount ?? 0}
                  disabled={!isNicknameValid}
                  onClick={() => handleJoinRoom(room.id)}
                />
              );
            })}
          </div>
        </section>
      </main>

      {/* Background decorative blobs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10 opacity-30">
        <div className="absolute top-[10%] right-[-5%] w-[400px] h-[400px] bg-primary-container rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-5%] w-[300px] h-[300px] bg-secondary-container rounded-full blur-[100px]" />
      </div>
    </>
  );
}
