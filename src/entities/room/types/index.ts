export enum GameStatus {
  WAITING = "waiting",
  STARTING = "starting",
  IN_PROGRESS = "in_progress",
  FINISHED = "finished",
}

export interface IRoom {
  id: string;
  roomCode: string;
  ownerId: number;
  status: GameStatus;
  name: string | null;
  shareLink: string;
  createdAt: string;
  updatedAt: string;
}

export interface GetRoomsParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: GameStatus;
}

export interface RoomsListResponse {
  data: IRoom[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}
