import { Server as SocketIOServer, Socket } from "socket.io";
import { ServerToClientEvents, ClientToServerEvents } from "../src/lib/types";
import * as roomManager from "./room-manager";

type AppSocket = Socket<ClientToServerEvents, ServerToClientEvents>;

const LOBBY_ROOM = "__lobby__";

function broadcastLobbyUpdate(io: SocketIOServer): void {
  io.to(LOBBY_ROOM).emit("lobby:update", roomManager.getRoomSummaries());
}

export function setupSocketHandlers(
  io: SocketIOServer<ClientToServerEvents, ServerToClientEvents>
): void {
  io.on("connection", (socket: AppSocket) => {
    // -- Lobby --
    socket.on("lobby:subscribe", () => {
      socket.join(LOBBY_ROOM);
      socket.emit("lobby:update", roomManager.getRoomSummaries());
    });

    // -- Room Join --
    socket.on("room:join", (data, callback) => {
      const { roomId, nickname } = data;

      // Leave lobby when joining a room
      socket.leave(LOBBY_ROOM);

      // Leave any previous room
      const previousRoom = roomManager.getUserRoom(socket.id);
      if (previousRoom) {
        const removed = roomManager.removeUser(socket.id);
        if (removed) {
          socket.leave(removed.roomId);
          const state = roomManager.getRoomState(removed.roomId);
          if (state) {
            io.to(removed.roomId).emit("room:user-left", {
              nickname: removed.nickname,
              users: state.users,
            });
          }
          broadcastLobbyUpdate(io);
        }
      }

      const result = roomManager.addUser(roomId, socket.id, nickname);
      if (!result.ok) {
        callback({ ok: false, error: result.error });
        return;
      }

      socket.join(roomId);
      callback({ ok: true });

      const state = roomManager.getRoomState(roomId);
      if (state) {
        // Send full state to the joining user
        socket.emit("room:state", state);

        // Send voted user IDs so they see who already voted
        const votedIds = roomManager.getVotedUserIds(roomId);
        if (votedIds.length > 0) {
          socket.emit("vote:updated", { votedUserIds: votedIds });
        }

        // Notify others
        socket.to(roomId).emit("room:user-joined", {
          nickname,
          users: state.users,
        });
      }

      broadcastLobbyUpdate(io);
    });

    // -- Room Leave --
    socket.on("room:leave", () => {
      handleLeave(io, socket);
    });

    // -- Vote Cast --
    socket.on("vote:cast", (data) => {
      const success = roomManager.castVote(socket.id, data.value);
      if (success) {
        const roomId = roomManager.getUserRoom(socket.id);
        if (roomId) {
          const votedIds = roomManager.getVotedUserIds(roomId);
          io.to(roomId).emit("vote:updated", { votedUserIds: votedIds });
        }
      }
    });

    // -- Vote Reveal --
    socket.on("vote:reveal", () => {
      const roomId = roomManager.getUserRoom(socket.id);
      if (!roomId) return;

      const votes = roomManager.revealVotes(roomId);
      if (votes) {
        io.to(roomId).emit("vote:revealed", { votes });
      }
    });

    // -- Vote Reset --
    socket.on("vote:reset", () => {
      const roomId = roomManager.getUserRoom(socket.id);
      if (!roomId) return;

      const type = roomManager.resetVotes(roomId);
      if (type) {
        io.to(roomId).emit("vote:reset-done", { type });

        // Also send fresh room state (includes updated history)
        const state = roomManager.getRoomState(roomId);
        if (state) {
          io.to(roomId).emit("room:state", state);
        }
      }
    });

    // -- Vote Set Type --
    socket.on("vote:set-type", (data) => {
      const roomId = roomManager.getUserRoom(socket.id);
      if (!roomId) return;

      const success = roomManager.setVoteType(roomId, data.type);
      if (success) {
        const state = roomManager.getRoomState(roomId);
        if (state) {
          io.to(roomId).emit("room:state", state);
          io.to(roomId).emit("vote:reset-done", { type: data.type });
        }
      }
    });

    // -- Disconnect --
    socket.on("disconnect", () => {
      roomManager.scheduleRemove(socket.id, (roomId, nickname) => {
        const state = roomManager.getRoomState(roomId);
        if (state) {
          io.to(roomId).emit("room:user-left", {
            nickname,
            users: state.users,
          });
        }
        broadcastLobbyUpdate(io);
      });
    });
  });
}

function handleLeave(
  io: SocketIOServer<ClientToServerEvents, ServerToClientEvents>,
  socket: AppSocket
): void {
  const removed = roomManager.removeUser(socket.id);
  if (removed) {
    socket.leave(removed.roomId);
    const state = roomManager.getRoomState(removed.roomId);
    if (state) {
      io.to(removed.roomId).emit("room:user-left", {
        nickname: removed.nickname,
        users: state.users,
      });
    }
    broadcastLobbyUpdate(io);
  }
}
