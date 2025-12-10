<script setup lang="ts">
import { IPlayer } from "../types";

interface Props {
  player: IPlayer;
  currentUserId?: number;
}
defineProps<Props>();
</script>

<template>
  <li
    class="flex items-center w-full justify-between p-3 bg-gray-800 rounded-lg"
    :class="{ 'border-2 border-secondary': player.isOwner }"
  >
    <div class="flex items-center gap-3">
      <div
        v-if="player.photoUrl"
        class="w-10 h-10 rounded-full overflow-hidden flex-shrink-0"
      >
        <img
          :src="player.photoUrl"
          :alt="player.firstName || 'Player'"
          class="w-full h-full object-cover"
        />
      </div>
      <div
        v-else
        class="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center font-bold text-sm flex-shrink-0"
      >
        {{ player.firstName }}
      </div>
      <div class="flex-1 min-w-0">
        <span class="font-medium">
          {{ player.firstName }}
        </span>
      </div>
    </div>
    <span
      v-if="player.isOwner"
      class="px-2 py-1 text-xs bg-yellow-500 text-black rounded"
    >
      Владелец
    </span>
  </li>
</template>
