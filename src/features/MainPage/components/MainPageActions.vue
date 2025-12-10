<script setup lang="ts">
import Button from "primevue/button";
import { useRouter } from "vue-router";
import { RouteNames } from "@/app/router";

const router = useRouter();

const startNewGame = () => {
  router.push({ name: RouteNames.GAME_SETUP });
};

const findRoom = () => {
  router.push({ name: RouteNames.ROOMS });
};
</script>

<template>
  <div class="flex flex-col gap-3 h-min">
    <Button
      label="Подключиться"
      icon="pi pi-link"
      class="w-full connect-button"
      size="large"
      severity="primary"
      @click="findRoom"
    />

    <Button
      label="Новая игра"
      icon="pi pi-play"
      class="w-full new-game-button"
      size="large"
      severity="secondary"
      @click="startNewGame"
    />
  </div>
</template>
