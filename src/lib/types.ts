export type VotingType = "story-points-dev" | "story-points-qa" | "tshirt";

export interface User {
  id: string;
  nickname: string;
  connectedAt: string;
}

export interface VoteRound {
  type: VotingType;
  votes: Record<string, string | number>;
  revealed: boolean;
}

export interface RoomState {
  id: string;
  name: string;
  emoji: string;
  users: User[];
  currentVote: VoteRound | null;
  history: VoteRound[];
}

export interface RoomSummary {
  id: string;
  name: string;
  emoji: string;
  onlineCount: number;
}

export interface VoteResults {
  average: number | null;
  mode: (string | number)[];
  consensus: boolean;
}

export interface ServerToClientEvents {
  "room:state": (state: RoomState) => void;
  "room:user-joined": (data: { nickname: string; users: User[] }) => void;
  "room:user-left": (data: { nickname: string; users: User[] }) => void;
  "vote:updated": (data: { votedUserIds: string[] }) => void;
  "vote:revealed": (data: {
    votes: Record<string, string | number>;
  }) => void;
  "vote:reset-done": (data: { type: VotingType }) => void;
  "lobby:update": (rooms: RoomSummary[]) => void;
  error: (data: { message: string }) => void;
}

export interface ClientToServerEvents {
  "room:join": (
    data: { roomId: string; nickname: string },
    cb: (res: { ok: boolean; error?: string }) => void
  ) => void;
  "room:leave": () => void;
  "vote:cast": (data: { value: string | number }) => void;
  "vote:reveal": () => void;
  "vote:reset": () => void;
  "vote:set-type": (data: { type: VotingType }) => void;
  "lobby:subscribe": () => void;
}
