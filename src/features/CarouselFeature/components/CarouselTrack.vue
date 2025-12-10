<script setup lang="ts">
import { IRole } from "@/shared/components/RoleCard/interfaces";
import CarouselRoleCard from "./CarouselRoleCard.vue";

interface Props {
  roles: IRole[];
  carouselStyle: Record<string, string>;
  cardStyle: Record<string, string>;
  isSpinning: boolean;
}

defineProps<Props>();
</script>

<template>
  <div
    class="roulette-track relative overflow-hidden rounded-lg h-[400px] bg-black/50 border-2 border-primary/30"
  >
    <div
      class="roulette-items flex h-full items-center relative z-0"
      :style="carouselStyle"
    >
      <CarouselRoleCard
        v-for="(role, index) in roles"
        :key="`${role.slug}-${index}`"
        :role="role"
        :is-spinning="isSpinning"
        :card-style="cardStyle"
      />
    </div>
  </div>

  <!-- Градиент для плавного затухания по краям -->
  <div class="absolute inset-0 z-10 pointer-events-none">
    <div
      class="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black/50 to-transparent"
    ></div>
    <div
      class="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black/50 to-transparent"
    ></div>
  </div>
</template>

<style lang="scss" scoped>
.roulette-track {
  position: relative;
  width: 100%;
}

.roulette-items {
  position: relative;
  min-width: 100%;
}
</style>
