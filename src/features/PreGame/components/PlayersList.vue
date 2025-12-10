<script setup lang="ts">
import { computed } from "vue";
import { IPlayer } from "../types";
import PlayerCard from "./PlayerCard.vue";

interface Props {
  players: IPlayer[];
  currentUserId?: number;
}

const props = defineProps<Props>();

const sortedPlayers = computed(() => {
  return [...props.players].sort((a, b) => {
    if (a.isOwner && !b.isOwner) {
      return -1;
    }
    if (!a.isOwner && b.isOwner) {
      return 1;
    }
    return new Date(a.joinedAt).getTime() - new Date(b.joinedAt).getTime();
  });
});
</script>

<template>
  <div class="players-list">
    <h3 class="text-xl font-semibold mb-4">Участники ({{ players.length }})</h3>

    <div v-if="players.length === 0" class="text-gray-400 text-center py-4">
      Нет участников
    </div>

    <ul v-else class="space-y-2">
      <PlayerCard
        v-for="player in sortedPlayers"
        :key="player.id"
        :player="player"
        :current-user-id="currentUserId"
      />
    </ul>
  </div>
</template>

<style scoped>
.players-list {
  @apply w-full;
}
</style>
