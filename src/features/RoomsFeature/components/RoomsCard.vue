<script lang="ts" setup>
import { useRouter } from "vue-router";
import type { GameStatus } from "@/entities/room";
import { RouteNames } from "@/app/router";

interface RoomsCardProps {
  id: string;
  roomCode: string;
  name: string | null;
  status: GameStatus;
  shareLink: string;
  createdAt: string;
}

const props = defineProps<RoomsCardProps>();
const router = useRouter();

const handleClick = () => {
  router.push({
    name: RouteNames.ROOM,
    params: { roomCode: props.roomCode },
  });
};

const statusLabels: Record<GameStatus, string> = {
  waiting: "Ожидание",
  starting: "Запуск",
  in_progress: "В процессе",
  finished: "Завершена",
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString("ru-RU");
};
</script>

<template>
  <article
    class="border-b border-primary p-2 flex items-center cursor-pointer hover:bg-gray-800 transition-colors"
    @click="handleClick"
  >
    <div class="h-[min-content] w-full">
      <div class="flex justify-between items-center mb-2 w-full">
        <h5 class="m-0 text-xl">{{ name || `Комната ${roomCode}` }}</h5>
        <span class="text-sm text-gray-600 font-mono">Код: {{ roomCode }}</span>
      </div>
      <div
        class="flex gap-4 mb-1 text-sm items-center mb-0 w-full justify-between"
      >
        <span class="py-1 rounded text-xs font-medium text-secondary">
          {{ statusLabels[status] }}
        </span>
        <span class="text-gray-600">Создана: {{ formatDate(createdAt) }}</span>
      </div>
    </div>
  </article>
</template>
