<script setup lang="ts">
import { IGameWithPlayers } from "../types";
import { useGameStatus } from "../composables/useGameStatus";

interface Props {
  game: IGameWithPlayers;
}

const props = defineProps<Props>();

const { statusConfig } = useGameStatus(() => props.game.status);
</script>

<template>
  <div class="text-center">
    <h1 class="text-3xl font-bold mb-2">
      {{ game.name || `Комната ${game.roomCode}` }}
    </h1>
    <div class="text-gray-400">
      Код комнаты:
      <span class="font-mono font-bold">{{ game.roomCode }}</span>
    </div>
    <div class="text-sm text-gray-500 mt-2">
      Статус:
      <span :class="statusConfig.className">
        {{ statusConfig.label }}
      </span>
    </div>
  </div>
</template>
