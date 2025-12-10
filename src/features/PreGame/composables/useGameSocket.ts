import { ref, computed, onMounted, onUnmounted, type Ref } from "vue";
import { io, type Socket } from "socket.io-client";
import { IGameWithPlayers, IPlayer } from "../types";

const WS_URL = import.meta.env.VITE_BACKEND_URL;

export interface UseGameSocketOptions {
  roomCode: string;
  onGameStarted?: (game: IGameWithPlayers) => void;
  onPlayerJoined?: (data: { player: IPlayer; game: IGameWithPlayers }) => void;
  onGameUpdate?: (game: IGameWithPlayers) => void;
}

export const useGameSocket = (options: UseGameSocketOptions) => {
  const socket: Ref<Socket | null> = ref(null);
  const isConnected = ref(false);
  const error = ref<string | null>(null);

  const connect = () => {
    try {
      socket.value = io(`${WS_URL}/games`, {
        transports: ["websocket"],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5,
      });

      socket.value.on("connect", () => {
        isConnected.value = true;
        error.value = null;

        if (options.roomCode) {
          socket.value?.emit("joinRoom", options.roomCode);
        }
      });

      socket.value.on("disconnect", () => {
        isConnected.value = false;
      });

      socket.value.on("connect_error", (err) => {
        error.value = err.message;
        console.error("WebSocket connection error:", err);
      });

      socket.value.on("joinedRoom", (data: { roomCode: string }) => {
        console.log("Joined room:", data.roomCode);
      });

      socket.value.on("leftRoom", (data: { roomCode: string }) => {
        console.log("Left room:", data.roomCode);
      });

      if (options.onGameStarted) {
        socket.value.on("gameStarted", options.onGameStarted);
      }

      if (options.onPlayerJoined) {
        socket.value.on("playerJoined", options.onPlayerJoined);
      }

      if (options.onGameUpdate) {
        socket.value.on("gameUpdate", options.onGameUpdate);
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to connect";
      console.error("Failed to initialize WebSocket:", err);
    }
  };

  const disconnect = () => {
    if (socket.value) {
      if (options.roomCode) {
        socket.value.emit("leaveRoom", options.roomCode);
      }
      socket.value.disconnect();
      socket.value = null;
      isConnected.value = false;
    }
  };

  const joinRoom = (roomCode: string) => {
    if (socket.value && isConnected.value) {
      socket.value.emit("joinRoom", roomCode);
    }
  };

  const leaveRoom = (roomCode: string) => {
    if (socket.value && isConnected.value) {
      socket.value.emit("leaveRoom", roomCode);
    }
  };

  onMounted(() => {
    connect();
  });

  onUnmounted(() => {
    disconnect();
  });

  return {
    socket: computed(() => socket.value),
    isConnected: computed(() => isConnected.value),
    error: computed(() => error.value),
    connect,
    disconnect,
    joinRoom,
    leaveRoom,
  };
};
