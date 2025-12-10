import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { useRoomsQuery } from "../api/queries";
import type { GetRoomsParams, GameStatus } from "../types";

export const useRoomsStore = defineStore("rooms", () => {
  const page = ref<number>(1);
  const limit = ref<number>(10);
  const search = ref<string>("");
  const status = ref<GameStatus | undefined>(undefined);

  const queryParams = computed<GetRoomsParams>(() => ({
    page: page.value,
    limit: limit.value,
    search: search.value || undefined,
    status: status.value,
  }));

  const {
    data: roomsData,
    isLoading,
    error,
    refetch,
  } = useRoomsQuery(queryParams);

  const rooms = computed(() => roomsData.value?.data ?? []);
  const total = computed(() => roomsData.value?.total ?? 0);
  const totalPages = computed(() => roomsData.value?.totalPages ?? 0);
  const hasNext = computed(() => roomsData.value?.hasNext ?? false);
  const hasPrev = computed(() => roomsData.value?.hasPrev ?? false);
  const currentPage = computed(() => roomsData.value?.page ?? 1);

  const setPage = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages.value) {
      page.value = newPage;
    }
  };

  const nextPage = () => {
    if (hasNext.value) {
      page.value++;
    }
  };

  const prevPage = () => {
    if (hasPrev.value) {
      page.value--;
    }
  };

  const setSearch = (searchValue: string) => {
    search.value = searchValue;
    page.value = 1;
  };

  const setStatus = (newStatus: GameStatus | undefined) => {
    status.value = newStatus;
    page.value = 1;
  };

  const resetFilters = () => {
    search.value = "";
    status.value = undefined;
    page.value = 1;
  };

  return {
    rooms,
    isLoading,
    error,
    total,
    totalPages,
    hasNext,
    hasPrev,
    currentPage,
    search,
    status,
    refetch,

    setPage,
    nextPage,
    prevPage,
    setSearch,
    setStatus,
    resetFilters,
  };
});
