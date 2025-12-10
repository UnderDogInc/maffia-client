<script setup lang="ts">
import { RoleCard } from "@/shared/components";
import { RoleConfig } from "../types";

interface Props {
  roles: RoleConfig[];
  onUpdateRoleCount: (slug: string, value: number) => void;
}

defineProps<Props>();
</script>

<template>
  <ul class="grid grid-cols-2 gap-3 gap-y-6 mb-6">
    <li v-for="role in roles" :key="role.id">
      <RoleCard
        :image="role.image"
        :label="role.name"
        :model-value="role.count"
        :min="role.min"
        :max="role.max"
        @update:modelValue="(value) => onUpdateRoleCount(role.slug, value)"
      />
    </li>
  </ul>
</template>
