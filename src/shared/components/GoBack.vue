<script setup lang="ts">
import Button from "primevue/button";
import { useRouter } from "vue-router";
import { RouteNames } from "@/app/router";

const router = useRouter();
const goBack = () => {
  router.push({ name: RouteNames.MAIN });
};
</script>

<template>
  <Button
    label="Назад"
    icon="pi pi-arrow-left"
    severity="secondary"
    text
    class="mb-4"
    @click="goBack"
  />
</template>

<style scoped></style>
