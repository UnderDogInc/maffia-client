import { ref, computed, Ref } from "vue";
import { IRole } from "@/entities/role/types";
import { ROLE_IMAGES, ROLE_MAPPING } from "../constants";
import { RoleConfig } from "../types";

export function useGameRoles(gameRoles: Ref<IRole[]>) {
  const roleCounts = ref<Record<string, number>>({});

  const initializeCounts = (roles: IRole[]) => {
    if (roles && !Object.keys(roleCounts.value).length) {
      roleCounts.value = Object.fromEntries(
        roles.map((role) => [role.slug, ROLE_MAPPING[role.slug]?.min || 0])
      );
    }
  };

  const roles = computed<RoleConfig[]>(() => {
    if (!gameRoles.value) {
      return [];
    }

    initializeCounts(gameRoles.value);

    return gameRoles.value.map((role) => {
      const config = ROLE_MAPPING[role.slug] || { min: 0, max: 999 };
      return {
        id: role.id,
        slug: role.slug,
        name: role.name,
        count: roleCounts.value[role.slug] || 0,
        min: config.min,
        max: config.max,
        image: ROLE_IMAGES[role.slug] || "",
      };
    });
  });

  const updateRoleCount = (slug: string, value: number) => {
    const config = ROLE_MAPPING[slug];
    if (config) {
      roleCounts.value[slug] = Math.max(
        config.min,
        Math.min(config.max, value)
      );
    }
  };

  const totalPlayers = computed(() => {
    return roles.value.reduce((sum, role) => sum + role.count, 0);
  });

  const selectedRoles = computed(() => {
    return roles.value.filter((role) => role.count > 0);
  });

  return {
    roles,
    totalPlayers,
    selectedRoles,
    updateRoleCount,
  };
}
