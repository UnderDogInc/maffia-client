<script lang="ts" setup>
import Button from "primevue/button";
import Message from "primevue/message";
import { GoBack } from "@/shared/components";
import { useRolesQuery } from "@/entities/role/api/queries";
import { useGameRoles } from "./composables/useGameRoles";
import { useCreateGame } from "./composables/useCreateGame";
import GameSetupScore from "./components/GameSetupScore.vue";
import RolesList from "./components/RolesList.vue";

const {
  data: gameRoles,
  isLoading: isLoadingRoles,
  error: rolesError,
} = useRolesQuery();

const { roles, totalPlayers, selectedRoles, updateRoleCount } =
  useGameRoles(gameRoles);

const { createGameMutation, startGame } = useCreateGame();
</script>

<template>
  <div class="game-setup-page min-h-screen p-2">
    <div class="max-w-2xl mx-auto">
      <div class="mb-6">
        <GoBack />
        <h1 class="text-3xl font-bold text-white mb-2">Настройка игры</h1>
        <p class="text-gray-400">Выберите роли для игры в мафию</p>
      </div>

      <div v-if="isLoadingRoles" class="text-center py-8">
        <div class="text-xl">Загрузка ролей...</div>
      </div>

      <div v-else-if="rolesError" class="text-center py-8">
        <Message severity="error" :closable="false">
          Ошибка загрузки ролей: {{ rolesError.message }}
        </Message>
      </div>

      <RolesList
        v-else
        :roles="roles"
        :on-update-role-count="updateRoleCount"
      />

      <GameSetupScore
        :selected-roles="selectedRoles"
        :total-players="totalPlayers"
      />

      <div class="mt-6">
        <Button
          label="Создать игру"
          icon="pi pi-play"
          :disabled="createGameMutation.isPending.value"
          :loading="createGameMutation.isPending.value"
          class="w-full"
          size="large"
          @click="startGame"
        />
      </div>
    </div>
  </div>
</template>
