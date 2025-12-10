import { useQuery } from "@tanstack/vue-query";
import { computed, type MaybeRefOrGetter, toValue } from "vue";
import { apiGetUser } from "./index";

export const useUserQuery = (telegramId: MaybeRefOrGetter<number>) => {
  const telegramIdValue = computed(() => toValue(telegramId));

  return useQuery({
    queryKey: ["user", telegramIdValue],
    queryFn: () => apiGetUser(telegramIdValue.value!),
    enabled: computed(() => !!telegramIdValue.value),
    retry: false,
  });
};
