<script setup lang="ts">
import Button from "primevue/button";
import { RouteNames } from "@/app/router";
import { useRouter } from "vue-router";

interface Props {
  error: Error;
  onRetry?: () => void;
}

defineProps<Props>();
const router = useRouter();

const goToRooms = () => {
  router.push({ name: RouteNames.ROOMS });
};
</script>

<template>
  <div class="text-center py-8">
    <div class="text-red-400 text-xl mb-4">Ошибка загрузки комнаты</div>
    <div class="text-gray-400 mb-4">{{ error.message }}</div>
    <div class="flex gap-2 justify-center">
      <Button v-if="onRetry" label="Обновить" class="mt-4" @click="onRetry" />
      <Button
        label="Вернуться к списку комнат"
        class="mt-4"
        @click="goToRooms"
      />
    </div>
  </div>
</template>
