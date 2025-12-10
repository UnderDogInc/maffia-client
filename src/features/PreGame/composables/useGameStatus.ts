import { computed, type MaybeRefOrGetter, toValue } from "vue";
import { GameStatus } from "@/entities/room/types";

interface StatusConfig {
  label: string;
  className: string;
}

const STATUS_CONFIG: Record<GameStatus, StatusConfig> = {
  waiting: {
    label: "Ожидание",
    className: "text-yellow-400",
  },
  starting: {
    label: "Запуск",
    className: "text-blue-400",
  },
  in_progress: {
    label: "В процессе",
    className: "text-green-400",
  },
  finished: {
    label: "Завершена",
    className: "text-gray-400",
  },
};

export function useGameStatus(status: MaybeRefOrGetter<GameStatus | null | undefined>) {
  const statusConfig = computed(() => {
    const statusValue = toValue(status);
    if (!statusValue) {
      return { label: "Неизвестно", className: "text-gray-400" };
    }
    return STATUS_CONFIG[statusValue] || {
      label: "Неизвестно",
      className: "text-gray-400",
    };
  });

  return {
    statusConfig,
  };
}

