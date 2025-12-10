<script setup lang="ts">
interface Props {
  message?: string;
}

withDefaults(defineProps<Props>(), {
  message: "Загрузка комнаты...",
});
</script>

<template>
  <div class="text-center py-8">
    <div class="text-xl">{{ message }}</div>
  </div>
</template>

