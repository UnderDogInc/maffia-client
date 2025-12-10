import { useQuery, useMutation, useQueryClient } from "@tanstack/vue-query";
import { computed, type MaybeRefOrGetter, toValue } from "vue";
import {
  apiJoinGame,
  apiGetGamePlayers,
  apiGetGameWithPlayers,
  apiStartGame,
} from "./index";
import { IGameWithPlayers, IPlayer, JoinGameDto, StartGameDto } from "../types";

export const useGameWithPlayersQuery = (
  roomCode: MaybeRefOrGetter<string | null>
) => {
  const roomCodeValue = computed(() => toValue(roomCode));

  return useQuery<IGameWithPlayers>({
    queryKey: ["game", "withPlayers", roomCodeValue],
    queryFn: () => apiGetGameWithPlayers(roomCodeValue.value!),
    enabled: computed(() => !!roomCodeValue.value),
    refetchInterval: 2000, // Обновляем каждые 2 секунды
  });
};

/**
 * Query для получения списка участников
 */
export const useGamePlayersQuery = (
  roomCode: MaybeRefOrGetter<string | null>
) => {
  const roomCodeValue = computed(() => toValue(roomCode));

  return useQuery<IPlayer[]>({
    queryKey: ["game", "players", roomCodeValue],
    queryFn: () => apiGetGamePlayers(roomCodeValue.value!),
    enabled: computed(() => !!roomCodeValue.value),
    refetchInterval: 2000,
  });
};

/**
 * Mutation для присоединения к игре
 */
export const useJoinGameMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ roomCode, dto }: { roomCode: string; dto: JoinGameDto }) =>
      apiJoinGame(roomCode, dto),
    onSuccess: (data, variables) => {
      // Инвалидируем кэш после успешного присоединения
      queryClient.invalidateQueries({ queryKey: ["game", variables.roomCode] });
      queryClient.invalidateQueries({
        queryKey: ["game", "players", variables.roomCode],
      });
      queryClient.invalidateQueries({
        queryKey: ["game", "withPlayers", variables.roomCode],
      });
    },
  });
};

/**
 * Mutation для запуска игры
 */
export const useStartGameMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ roomCode, dto }: { roomCode: string; dto: StartGameDto }) =>
      apiStartGame(roomCode, dto),
    onSuccess: (data, variables) => {
      // Инвалидируем кэш после запуска игры
      queryClient.invalidateQueries({ queryKey: ["game", variables.roomCode] });
      queryClient.invalidateQueries({
        queryKey: ["game", "players", variables.roomCode],
      });
      queryClient.invalidateQueries({
        queryKey: ["game", "withPlayers", variables.roomCode],
      });
    },
  });
};


