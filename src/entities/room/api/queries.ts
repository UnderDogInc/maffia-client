import { useQuery, useMutation, useQueryClient } from "@tanstack/vue-query";
import { computed, type MaybeRefOrGetter, toValue } from "vue";
import { apiGetRooms, apiCreateGame, CreateGameDto } from "./index";
import { GetRoomsParams, RoomsListResponse } from "../types";

export const useRoomsQuery = (params: MaybeRefOrGetter<GetRoomsParams>) => {
  const paramsValue = computed(() => toValue(params));

  return useQuery<RoomsListResponse>({
    queryKey: ["rooms", paramsValue],
    queryFn: () => apiGetRooms(paramsValue.value),
  });
};

export const useCreateGameMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ownerId, dto }: { ownerId: number; dto: CreateGameDto }) =>
      apiCreateGame(ownerId, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
    },
  });
};
