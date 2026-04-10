"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { AppSocket } from "@/lib/socket";
import { RoomState, User } from "@/lib/types";

interface UseRoomOptions {
  socket: AppSocket | null;
  roomId: string;
  nickname: string;
  onUserJoined?: (nickname: string) => void;
  onUserLeft?: (nickname: string) => void;
}

export function useRoom({
  socket,
  roomId,
  nickname,
  onUserJoined,
  onUserLeft,
}: UseRoomOptions) {
  const [roomState, setRoomState] = useState<RoomState | null>(null);
  const [isJoined, setIsJoined] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const joinedRef = useRef(false);
  const callbacksRef = useRef({ onUserJoined, onUserLeft });
  callbacksRef.current = { onUserJoined, onUserLeft };

  const join = useCallback(() => {
    if (!socket || !roomId || !nickname || joinedRef.current) return;

    socket.emit("room:join", { roomId, nickname }, (res) => {
      if (res.ok) {
        joinedRef.current = true;
        setIsJoined(true);
        setError(null);
      } else {
        setError(res.error || "Erro ao entrar na sala.");
      }
    });
  }, [socket, roomId, nickname]);

  const leave = useCallback(() => {
    if (!socket) return;
    socket.emit("room:leave");
    joinedRef.current = false;
    setIsJoined(false);
    setRoomState(null);
  }, [socket]);

  useEffect(() => {
    if (!socket) return;

    function onRoomState(state: RoomState) {
      setRoomState(state);
    }

    function onUserJoinedEvent(data: { nickname: string; users: User[] }) {
      setRoomState((prev) =>
        prev ? { ...prev, users: data.users } : prev
      );
      callbacksRef.current.onUserJoined?.(data.nickname);
    }

    function onUserLeftEvent(data: { nickname: string; users: User[] }) {
      setRoomState((prev) =>
        prev ? { ...prev, users: data.users } : prev
      );
      callbacksRef.current.onUserLeft?.(data.nickname);
    }

    socket.on("room:state", onRoomState);
    socket.on("room:user-joined", onUserJoinedEvent);
    socket.on("room:user-left", onUserLeftEvent);

    return () => {
      socket.off("room:state", onRoomState);
      socket.off("room:user-joined", onUserJoinedEvent);
      socket.off("room:user-left", onUserLeftEvent);
    };
  }, [socket]);

  return { roomState, isJoined, error, join, leave };
}
