<script lang="ts" setup>
import MainLayout from "./providers/MainLayout.vue";
import Toast from "primevue/toast";
</script>

<template>
  <MainLayout>
    <RouterView />
    <Toast />
  </MainLayout>
</template>
