<script setup lang="ts">
import { computed } from "vue";
import Button from "primevue/button";
import { IGameWithPlayers } from "../types";
import { GameStatus } from "@/entities/room";

interface Props {
  game: IGameWithPlayers;
  currentUserId: number;
  isLoading?: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits(["join", "start"]);

const isOwner = computed(() => props.game.ownerId === props.currentUserId);
const isPlayer = computed(() =>
  props.game.players.some((p) => p.telegramId === props.currentUserId)
);

const canStart = computed(
  () =>
    isOwner.value &&
    props.game.status === GameStatus.WAITING &&
    props.game.playersCount >= 2
);
const canJoin = computed(
  () => !isPlayer.value && props.game.status === GameStatus.WAITING
);
</script>

<template>
  <div class="game-controls flex flex-col gap-3">
    <Button
      v-if="canJoin"
      label="Присоединиться к игре"
      icon="pi pi-sign-in"
      :loading="isLoading"
      class="w-full"
      @click="emit('join')"
    />

    <div v-if="isPlayer && !isOwner" class="text-center text-gray-400 py-2">
      Ожидание запуска игры...
    </div>

    <Button
      v-if="canStart"
      label="Начать игру"
      icon="pi pi-play"
      :loading="isLoading"
      class="w-full bg-green-600 hover:bg-green-700"
      @click="emit('start')"
    />

    <div
      v-if="isOwner && game.playersCount < 2"
      class="text-yellow-400 text-center py-2"
    >
      Для запуска игры нужно минимум 2 участника
    </div>

    <div
      v-if="game.status === 'starting'"
      class="text-center text-blue-400 py-2 font-semibold"
    >
      Игра запускается...
    </div>

    <div
      v-if="game.status === 'in_progress'"
      class="text-center text-green-400 py-2 font-semibold"
    >
      Игра идет
    </div>
  </div>
</template>

<style scoped>
.game-controls {
  @apply w-full;
}
</style>
