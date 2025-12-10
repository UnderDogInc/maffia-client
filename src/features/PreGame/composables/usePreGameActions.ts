import { useToast } from "primevue/useToast";
import { useUserStore } from "@/entities/user";
import { storeToRefs } from "pinia";
import { useJoinGameMutation, useStartGameMutation } from "../api/queries";

export function usePreGameActions(roomCode: string, onSuccess?: () => void) {
  const toast = useToast();
  const userStore = useUserStore();
  const { user } = storeToRefs(userStore);
  const joinMutation = useJoinGameMutation();
  const startMutation = useStartGameMutation();

  const handleJoin = async () => {
    if (!user.value) {
      toast.add({
        severity: "error",
        summary: "Ошибка",
        detail: "Пользователь не найден",
      });
      return;
    }

    const currentTelegramId = user.value.telegramId;

    if (!currentTelegramId) {
      toast.add({
        severity: "error",
        summary: "Ошибка",
        detail: "Не удалось определить ваш ID",
      });
      return;
    }

    try {
      await joinMutation.mutateAsync({
        roomCode,
        dto: { telegramId: currentTelegramId },
      });
      toast.add({
        severity: "success",
        summary: "Успешно",
        detail: "Вы присоединились к игре",
      });
      onSuccess?.();
    } catch (err) {
      toast.add({
        severity: "error",
        summary: "Ошибка",
        detail:
          err instanceof Error ? err.message : "Не удалось присоединиться",
      });
    }
  };

  const handleStart = async () => {
    if (!user.value) {
      toast.add({
        severity: "error",
        summary: "Ошибка",
        detail: "Пользователь не найден",
      });
      return;
    }

    const currentTelegramId = user.value.telegramId;

    if (!currentTelegramId) {
      toast.add({
        severity: "error",
        summary: "Ошибка",
        detail: "Не удалось определить ваш ID",
      });
      return;
    }

    try {
      await startMutation.mutateAsync({
        roomCode,
        dto: { ownerId: currentTelegramId },
      });
      toast.add({
        severity: "success",
        summary: "Игра запущена!",
        detail: "Все участники получили уведомление",
      });
      onSuccess?.();
    } catch (err) {
      toast.add({
        severity: "error",
        summary: "Ошибка",
        detail:
          err instanceof Error ? err.message : "Не удалось запустить игру",
      });
    }
  };

  return {
    joinMutation,
    startMutation,
    handleJoin,
    handleStart,
  };
}
