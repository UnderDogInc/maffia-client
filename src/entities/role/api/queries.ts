import { useQuery } from "@tanstack/vue-query";
import { apiGetRoles, apiGetRoleBySlug } from "./index";
import { IRole } from "../types";

export const useRolesQuery = () => {
  return useQuery<IRole[]>({
    queryKey: ["roles"],
    queryFn: apiGetRoles,
    enabled: true,
  });
};

export const useRoleBySlugQuery = (slug: string) => {
  return useQuery<IRole>({
    queryKey: ["role", slug],
    queryFn: () => apiGetRoleBySlug(slug),
    enabled: !!slug,
  });
};

