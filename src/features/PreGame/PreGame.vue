<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useUserStore } from "@/entities/user";
import { useGameWithPlayersQuery } from "./api/queries";
import { useGameSocket } from "./composables/useGameSocket";
import { usePreGameActions } from "./composables/usePreGameActions";
import PlayersList from "./components/PlayersList.vue";
import GameControls from "./components/GameControls.vue";
import GameHeader from "./components/GameHeader.vue";
import GameShareLink from "./components/GameShareLink.vue";
import GameLoading from "./components/GameLoading.vue";
import GameError from "./components/GameError.vue";
import GameNotFound from "./components/GameNotFound.vue";
import { useToast } from "primevue/useToast";
import { storeToRefs } from "pinia";
import { RouteNames } from "@/app/router";

const route = useRoute();
const router = useRouter();
const { user } = storeToRefs(useUserStore());
const toast = useToast();

const roomCode = computed(() => route.params.roomCode as string);

const {
  data: game,
  isLoading,
  error,
  refetch,
} = useGameWithPlayersQuery(roomCode);

const { error: socketError } = useGameSocket({
  roomCode: roomCode.value,
  onGameStarted: () => {
    toast.add({
      severity: "success",
      summary: "Игра запущена!",
      detail: "Игра началась, переходим к игровому процессу...",
      life: 3000,
    });
    refetch();

    setTimeout(() => {
      router.push({
        name: RouteNames.PRE_GAME,
        params: { roomCode: roomCode.value },
      });
    }, 2000);
  },
  onGameUpdate: () => {
    refetch();
  },
});

const { handleJoin, handleStart } = usePreGameActions(roomCode.value, refetch);
</script>

<template>
  <div class="min-h-full container mx-auto px-4 py-6 max-w-4xl">
    <GameLoading v-if="isLoading" />
    <GameError v-else-if="error" :error="error" :on-retry="refetch" />
    <GameNotFound v-else-if="!game" />
    <div v-else class="space-y-6">
      <GameHeader :game="game" />

      <div
        v-if="socketError"
        class="bg-yellow-900/50 border border-yellow-500 rounded p-3 text-yellow-400 text-sm"
      >
        WebSocket не подключен. Обновления могут приходить с задержкой.
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-gray-900 rounded-lg p-6">
          <PlayersList
            :players="game.players"
            :current-user-id="user?.telegramId"
          />
        </div>

        <div v-if="user" class="bg-gray-900 rounded-lg p-6">
          <GameControls
            :game="game"
            :current-user-id="user.telegramId"
            @join="handleJoin"
            @start="handleStart"
          />

          <GameShareLink :share-link="game.shareLink" />
        </div>
      </div>
    </div>
  </div>
</template>
