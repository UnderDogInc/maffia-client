<script setup lang="ts">
interface RoleConfig {
  name: string;
  count: number;
  min: number;
  max: number;
}

interface Props {
  selectedRoles: RoleConfig[];
  totalPlayers: number;
}

defineProps<Props>();
</script>

<template>
  <div v-if="selectedRoles.length > 0" class="mt-6">
    <div class="rounded-lg border border-primary p-4">
      <h2 class="text-xl font-bold text-secondary mb-3">Выбранные роли:</h2>
      <div class="flex flex-wrap gap-3">
        <div
          v-for="role in selectedRoles"
          :key="role.name"
          class="px-3 py-1 bg-primary/20 rounded-full border border-primary"
        >
          <span class="text-white font-semibold">
            {{ role.name }}: {{ role.count }}
          </span>
        </div>
      </div>
      <div class="mt-3 pt-3 border-t border-gray-700">
        <p class="text-lg text-white">
          Всего игроков:
          <span class="font-bold text-secondary">{{ totalPlayers }}</span>
        </p>
      </div>
    </div>
  </div>
</template>