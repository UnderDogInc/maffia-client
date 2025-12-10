<script lang="ts" setup>
import InputText from "primevue/inputtext";
import { useRoomsStore } from "@/entities/room";
import RoomsCard from "./components/RoomsCard.vue";

const roomsStore = useRoomsStore();

let searchTimeout: Maybe<ReturnType<typeof setTimeout>> = null;

const handleSearch = (value: string) => {
  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }
  searchTimeout = setTimeout(() => {
    roomsStore.setSearch(value);
  }, 300);
};
</script>

<template>
  <div>
    <h3 class="text-3xl mt-3 text-center">Активные комнаты</h3>

    <div class="mt-6">
      <InputText
        type="text"
        class="bg-black"
        :model-value="roomsStore.search"
        placeholder="Поиск по названию комнаты..."
        fluid
        @update:modelValue="() => handleSearch"
      />
    </div>

    <div v-if="roomsStore.isLoading" class="loading">Загрузка комнат...</div>

    <div v-else-if="roomsStore.error" class="error">
      Ошибка загрузки: {{ roomsStore.error.message }}
    </div>

    <div v-else-if="roomsStore.rooms.length === 0" class="empty">
      Комнаты не найдены
    </div>

    <ul v-else class="flex flex-col gap-3">
      <li v-for="room in roomsStore.rooms" :key="room.id" class="mt-4">
        <RoomsCard
          :id="room.id"
          :room-code="room.roomCode"
          :name="room.name"
          :status="room.status"
          :share-link="room.shareLink"
          :created-at="room.createdAt"
        />
      </li>
    </ul>

    <div v-if="roomsStore.totalPages > 1" class="pagination">
      <button
        type="button"
        :disabled="!roomsStore.hasPrev"
        @click="roomsStore.prevPage"
      >
        Назад
      </button>
      <span>
        Страница {{ roomsStore.currentPage }} из
        {{ roomsStore.totalPages }} (Всего: {{ roomsStore.total }})
      </span>
      <button
        type="button"
        :disabled="!roomsStore.hasNext"
        @click="roomsStore.nextPage"
      >
        Вперед
      </button>
    </div>
  </div>
</template>
