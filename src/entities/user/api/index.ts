import { IUser } from "../types";
import { $api } from "@/shared/lib";

export const apiGetUser = async (telegramId: number): Promise<IUser | null> => {
  return $api.get<IUser | null>(`/auth/user/${telegramId}`);
};







