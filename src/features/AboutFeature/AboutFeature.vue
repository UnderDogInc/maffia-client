<script setup lang="ts">
import { socialLinks } from "@/app/constants/social";
import Button from "primevue/button";
import { GoBack } from "@/shared/components";
</script>

<template>
  <div class="p-3 min-h-full">
    <GoBack />
    <h1 class="text-3xl text-center text-primary pb-4">Чуть-чуть инфы</h1>
    <p>
      Собственно вот игра о игре ну это значит мафия в TMA собственна была
      сделана шоб можно было играть значит. Игра находится в бетке, вообще идей
      много, но времени мала (((
    </p>
    <ul class="mt-10 flex justify-center items-center gap-4">
      <li v-for="link in socialLinks" :key="link.link">
        <RouterLink :to="link.link">
          <i style="font-size: 2rem" :class="`pi ${link.icon}`" />
        </RouterLink>
      </li>
    </ul>
    <Button
      label="Новая игра"
      icon="pi pi-play"
      class="w-full new-game-button"
      size="large"
      severity="primary"
    />
  </div>
</template>
