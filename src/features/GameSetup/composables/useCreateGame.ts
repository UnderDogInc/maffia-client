import { useRouter } from "vue-router";
import { useToast } from "primevue/useToast";
import { useCreateGameMutation } from "@/entities/room/api/queries";
import { useUserStore } from "@/entities/user";
import { storeToRefs } from "pinia";
import { RouteNames } from "@/app/router";

export function useCreateGame() {
  const router = useRouter();
  const toast = useToast();
  const userStore = useUserStore();
  const { user } = storeToRefs(userStore);
  const createGameMutation = useCreateGameMutation();

  const startGame = async () => {
    const currentTelegramId = user.value?.telegramId;
    if (!currentTelegramId) {
      toast.add({
        severity: "error",
        summary: "Ошибка",
        detail: "Не удалось определить ваш ID",
      });
      return;
    }

    try {
      const gameData = await createGameMutation.mutateAsync({
        ownerId: currentTelegramId,
        dto: {
          name: `Игра от ${new Date().toLocaleDateString()}`,
        },
      });

      toast.add({
        severity: "success",
        summary: "Игра создана!",
        detail: `Комната ${gameData.roomCode} успешно создана`,
        life: 3000,
      });

      await router.push({
        name: RouteNames.PRE_GAME,
        params: { roomCode: gameData.roomCode },
      });
    } catch (err) {
      toast.add({
        severity: "error",
        summary: "Ошибка",
        detail: err instanceof Error ? err.message : "Не удалось создать игру",
      });
    }
  };

  return {
    createGameMutation,
    startGame,
  };
}
