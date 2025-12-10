import { GameStatus } from "@/entities/room";

export interface IPlayer {
  id: string;
  telegramId: number;
  firstName: string | null;
  lastName: string | null;
  username: string | null;
  photoUrl: string | null;
  isOwner: boolean;
  joinedAt: string;
}

export interface IGameWithPlayers {
  id: string;
  roomCode: string;
  ownerId: number;
  status: GameStatus;
  name: string | null;
  shareLink: string;
  players: IPlayer[];
  playersCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface JoinGameDto {
  telegramId: number;
}

export interface StartGameDto {
  ownerId: number;
}
