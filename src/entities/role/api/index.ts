import { IRole } from "../types";
import { $api } from "@/shared/lib";

export const apiGetRoles = async (): Promise<IRole[]> => {
  return $api.get<IRole[]>("/roles");
};

export const apiGetRoleBySlug = async (slug: string): Promise<IRole> => {
  return $api.get<IRole>(`/roles/${slug}`);
};


