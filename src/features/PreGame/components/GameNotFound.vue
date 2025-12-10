<script setup lang="ts">
import Button from "primevue/button";
import { RouteNames } from "@/app/router";
import { useRouter } from "vue-router";

const router = useRouter();

const goToRooms = () => {
  router.push({ name: RouteNames.ROOMS });
};
</script>

<template>
  <div class="text-center py-8">
    <div class="text-xl mb-4">Комната не найдена</div>
    <Button label="Вернуться к списку комнат" @click="goToRooms" />
  </div>
</template>

