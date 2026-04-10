import {
  VotingType,
  User,
  VoteRound,
  RoomState,
  RoomSummary,
} from "../src/lib/types";
import { ROOMS, DISCONNECT_DEBOUNCE_MS, MAX_HISTORY } from "../src/lib/constants";

interface InternalRoom {
  id: string;
  name: string;
  emoji: string;
  users: Map<string, User>;
  currentVote: {
    type: VotingType;
    votes: Map<string, string | number>;
    revealed: boolean;
  } | null;
  history: VoteRound[];
}

// Reverse index: socketId -> roomId
const socketToRoom = new Map<string, string>();

// Pending disconnects: key -> timeout (key = roomId:nickname)
const pendingDisconnects = new Map<
  string,
  { timeout: NodeJS.Timeout; socketId: string; roomId: string; nickname: string }
>();

// Initialize the 3 fixed rooms
const rooms = new Map<string, InternalRoom>();

for (const room of ROOMS) {
  rooms.set(room.id, {
    id: room.id,
    name: room.name,
    emoji: room.emoji,
    users: new Map(),
    currentVote: null,
    history: [],
  });
}

export function addUser(
  roomId: string,
  socketId: string,
  nickname: string
): { ok: true } | { ok: false; error: string } {
  const room = rooms.get(roomId);
  if (!room) {
    return { ok: false, error: "Sala nao encontrada." };
  }

  // Check for pending disconnect with same nickname (reconnect scenario)
  const pendingKey = `${roomId}:${nickname.toLowerCase()}`;
  const pending = pendingDisconnects.get(pendingKey);
  if (pending) {
    clearTimeout(pending.timeout);
    pendingDisconnects.delete(pendingKey);
    // Remove old socket entry
    room.users.delete(pending.socketId);
    socketToRoom.delete(pending.socketId);
  }

  // Check nickname uniqueness (case-insensitive)
  const nickLower = nickname.toLowerCase();
  for (const user of room.users.values()) {
    if (user.nickname.toLowerCase() === nickLower) {
      return { ok: false, error: "Nickname ja esta em uso nesta sala." };
    }
  }

  const user: User = {
    id: socketId,
    nickname,
    connectedAt: new Date().toISOString(),
  };

  room.users.set(socketId, user);
  socketToRoom.set(socketId, roomId);

  // Initialize voting round if none exists
  if (!room.currentVote) {
    room.currentVote = {
      type: "story-points-dev",
      votes: new Map(),
      revealed: false,
    };
  }

  return { ok: true };
}

export function scheduleRemove(
  socketId: string,
  onRemoved: (roomId: string, nickname: string) => void
): void {
  const roomId = socketToRoom.get(socketId);
  if (!roomId) return;

  const room = rooms.get(roomId);
  if (!room) return;

  const user = room.users.get(socketId);
  if (!user) return;

  const pendingKey = `${roomId}:${user.nickname.toLowerCase()}`;

  // Already has a pending disconnect for this nickname
  if (pendingDisconnects.has(pendingKey)) return;

  const timeout = setTimeout(() => {
    pendingDisconnects.delete(pendingKey);
    const nickname = doRemoveUser(socketId);
    if (nickname && roomId) {
      onRemoved(roomId, nickname);
    }
  }, DISCONNECT_DEBOUNCE_MS);

  pendingDisconnects.set(pendingKey, {
    timeout,
    socketId,
    roomId,
    nickname: user.nickname,
  });
}

export function cancelRemove(socketId: string): boolean {
  const roomId = socketToRoom.get(socketId);
  if (!roomId) return false;

  const room = rooms.get(roomId);
  if (!room) return false;

  const user = room.users.get(socketId);
  if (!user) return false;

  const pendingKey = `${roomId}:${user.nickname.toLowerCase()}`;
  const pending = pendingDisconnects.get(pendingKey);
  if (pending) {
    clearTimeout(pending.timeout);
    pendingDisconnects.delete(pendingKey);
    return true;
  }
  return false;
}

function doRemoveUser(socketId: string): string | null {
  const roomId = socketToRoom.get(socketId);
  if (!roomId) return null;

  const room = rooms.get(roomId);
  if (!room) return null;

  const user = room.users.get(socketId);
  if (!user) return null;

  room.users.delete(socketId);
  socketToRoom.delete(socketId);

  // Remove their vote if any
  if (room.currentVote) {
    room.currentVote.votes.delete(socketId);
  }

  // If room is empty, reset voting state
  if (room.users.size === 0) {
    room.currentVote = null;
    room.history = [];
  }

  return user.nickname;
}

export function removeUser(socketId: string): { roomId: string; nickname: string } | null {
  const roomId = socketToRoom.get(socketId);
  if (!roomId) return null;

  const nickname = doRemoveUser(socketId);
  if (!nickname) return null;

  return { roomId, nickname };
}

export function getUserRoom(socketId: string): string | null {
  return socketToRoom.get(socketId) || null;
}

export function castVote(socketId: string, value: string | number): boolean {
  const roomId = socketToRoom.get(socketId);
  if (!roomId) return false;

  const room = rooms.get(roomId);
  if (!room || !room.currentVote || room.currentVote.revealed) return false;

  room.currentVote.votes.set(socketId, value);
  return true;
}

export function getVotedUserIds(roomId: string): string[] {
  const room = rooms.get(roomId);
  if (!room || !room.currentVote) return [];
  return Array.from(room.currentVote.votes.keys());
}

export function revealVotes(
  roomId: string
): Record<string, string | number> | null {
  const room = rooms.get(roomId);
  if (!room || !room.currentVote) return null;
  if (room.currentVote.votes.size === 0) return null;

  room.currentVote.revealed = true;

  const votes: Record<string, string | number> = {};
  for (const [socketId, value] of room.currentVote.votes.entries()) {
    votes[socketId] = value;
  }
  return votes;
}

export function resetVotes(roomId: string): VotingType | null {
  const room = rooms.get(roomId);
  if (!room || !room.currentVote) return null;

  const currentType = room.currentVote.type;

  // Archive current round to history if it was revealed and had votes
  if (room.currentVote.revealed && room.currentVote.votes.size > 0) {
    const archivedRound: VoteRound = {
      type: room.currentVote.type,
      votes: Object.fromEntries(room.currentVote.votes),
      revealed: true,
    };
    room.history.unshift(archivedRound);
    if (room.history.length > MAX_HISTORY) {
      room.history = room.history.slice(0, MAX_HISTORY);
    }
  }

  // Create new round preserving the type
  room.currentVote = {
    type: currentType,
    votes: new Map(),
    revealed: false,
  };

  return currentType;
}

export function setVoteType(roomId: string, type: VotingType): boolean {
  const room = rooms.get(roomId);
  if (!room) return false;

  // Reset votes when changing type
  room.currentVote = {
    type,
    votes: new Map(),
    revealed: false,
  };

  return true;
}

export function getRoomState(roomId: string): RoomState | null {
  const room = rooms.get(roomId);
  if (!room) return null;

  const users = Array.from(room.users.values());

  let currentVote: VoteRound | null = null;
  if (room.currentVote) {
    currentVote = {
      type: room.currentVote.type,
      votes: room.currentVote.revealed
        ? Object.fromEntries(room.currentVote.votes)
        : {},
      revealed: room.currentVote.revealed,
    };
  }

  return {
    id: room.id,
    name: room.name,
    emoji: room.emoji,
    users,
    currentVote,
    history: room.history,
  };
}

export function getRoomSummaries(): RoomSummary[] {
  return Array.from(rooms.values()).map((room) => ({
    id: room.id,
    name: room.name,
    emoji: room.emoji,
    onlineCount: room.users.size,
  }));
}
