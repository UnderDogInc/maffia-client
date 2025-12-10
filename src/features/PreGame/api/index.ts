import { IGameWithPlayers, IPlayer, JoinGameDto, StartGameDto } from "../types";
import { $api } from "@/shared/lib";

/**
 * Присоединиться к комнате
 */
export const apiJoinGame = async (
  roomCode: string,
  dto: JoinGameDto
): Promise<IGameWithPlayers> => {
  return $api.post<IGameWithPlayers>(`/games/code/${roomCode}/join`, dto);
};

/**
 * Получить список участников комнаты
 */
export const apiGetGamePlayers = async (
  roomCode: string
): Promise<IPlayer[]> => {
  return $api.get<IPlayer[]>(`/games/code/${roomCode}/players`);
};

/**
 * Получить полную информацию о комнате с участниками
 */
export const apiGetGameWithPlayers = async (
  roomCode: string
): Promise<IGameWithPlayers> => {
  return $api.get<IGameWithPlayers>(`/games/code/${roomCode}/full`);
};

/**
 * Запустить игру (только владелец)
 */
export const apiStartGame = async (
  roomCode: string,
  dto: StartGameDto
): Promise<IGameWithPlayers> => {
  return $api.put<IGameWithPlayers>(`/games/code/${roomCode}/start`, dto);
};


