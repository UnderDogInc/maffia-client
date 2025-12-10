import { defineStore } from "pinia";
import { computed } from "vue";
import { useUserQuery } from "../api/queries";
import { useTelegram } from "@/shared/lib";

export const useUserStore = defineStore("user", () => {
  const { initData } = useTelegram();

  const telegramId = computed(() => {
    if (initData.value?.user?.id) {
      return initData.value.user.id;
    }

    return import.meta.env.DEV_USER_ID;
  });

  const {
    data: user,
    isLoading,
    error,
    isFetched,
    refetch,
  } = useUserQuery(telegramId);

  const isAuthenticated = computed(() => !!user.value);
  const isRegistered = computed(() => user.value?.isRegistered ?? false);
  const userName = computed(() => {
    if (!user.value) {
      return null;
    }
    return (
      user.value.firstName +
      (user.value.lastName ? ` ${user.value.lastName}` : "")
    );
  });

  return {
    user,
    telegramId,
    isLoading,
    error,
    isFetched,
    isAuthenticated,
    isRegistered,
    userName,
    refetch,
  };
});
