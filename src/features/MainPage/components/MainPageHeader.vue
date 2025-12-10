<script setup lang="ts">
import Button from "primevue/button";
</script>

<template>
  <header class="flex justify-end items-center h-min">
    <RouterLink to="/about">
      <Button
        variant="text"
        severity="secondary"
        rounded
        icon="pi pi-info-circle"
      />
    </RouterLink>
  </header>
</template>
