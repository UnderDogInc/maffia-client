import { GetRoomsParams, RoomsListResponse, IRoom } from "../types";
import { $api } from "@/shared/lib";

export const apiGetRooms = async (params: GetRoomsParams = {}): Promise<RoomsListResponse> => {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, value.toString());
    }
  });

  const queryString = searchParams.toString();
  const endpoint = `/games/rooms${queryString ? `?${queryString}` : ""}`;
  
  return $api.get<RoomsListResponse>(endpoint);
};

export interface CreateGameDto {
  name?: string;
  roomCode?: string;
}

export const apiCreateGame = async (
  ownerId: number,
  dto: CreateGameDto
): Promise<IRoom> => {
  return $api.post<IRoom>(`/games?ownerId=${ownerId}`, dto);
};
