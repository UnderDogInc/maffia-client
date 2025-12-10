<script setup lang="ts">
import { IRole } from "@/shared/components/RoleCard/interfaces";

interface Props {
  role: IRole;
  isSpinning: boolean;
  cardStyle: Record<string, string>;
}

defineProps<Props>();
</script>

<template>
  <div
    class="roulette-item flex-shrink-0 flex flex-col items-center justify-center"
    :style="cardStyle"
  >
    <div
      class="role-card p-4 rounded-lg border-2 transition-all duration-300"
      :class="{
        'border-primary scale-110': !isSpinning,
        'border-gray-600': isSpinning,
      }"
    >
      <img
        :src="role.image"
        :alt="role.label"
        class="w-full h-48 object-contain mb-3"
      />
      <span class="text-white text-lg font-semibold text-center block">
        {{ role.label }}
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.roulette-item {
  transition: opacity 0.3s ease;
}

.role-card {
  height: 350px;
  width: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
</style>

