<script setup lang="ts">
import { IRole } from "@/shared/components/RoleCard/interfaces";
import { RoleCard } from "@/shared/components";

interface Props {
  selectedRole: IRole;
}

defineProps<Props>();
</script>

<template>
  <div
    class="result-fullscreen fixed inset-0 z-50 flex flex-col items-center justify-center animate-fade-in"
  >
    <!-- Фоновое изображение на весь экран -->
    <div
      class="absolute inset-0 bg-cover bg-center bg-no-repeat"
      :style="{
        backgroundImage: `url(${selectedRole.image})`,
      }"
    >
      <!-- Затемнение для лучшей читаемости -->
      <div class="absolute inset-0 bg-black/70"></div>
    </div>

    <!-- Контент поверх изображения -->
    <div
      class="relative z-10 flex flex-col items-center justify-center text-center px-6"
    >
      <RoleCard
        :is-count="false"
        :label="selectedRole.label"
        :image="selectedRole.image"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.result-fullscreen {
  backdrop-filter: blur(10px);
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.5s ease-out;
}
</style>

