<script setup lang="ts">
import { onMounted, toRefs } from "vue";
import { IRole } from "@/shared/components/RoleCard/interfaces";
import { useRollRoulette } from "./composables/useRollRoulette";
import CarouselIndicator from "./components/CarouselIndicator.vue";
import CarouselTrack from "./components/CarouselTrack.vue";
import CarouselResult from "./components/CarouselResult.vue";

interface Props {
  role?: Maybe<IRole>;
}

const props = withDefaults(defineProps<Props>(), {
  role: null,
});

defineEmits(["play"]);

const { role } = toRefs(props);

const {
  isSpinning,
  selectedRole,
  extendedRoles,
  carouselStyle,
  cardStyle,
  spinRoulette,
} = useRollRoulette(role.value);

onMounted(() => {
  if (role.value) {
    spinRoulette(role.value);
  } else {
    spinRoulette();
  }
});
</script>

<template>
  <div class="roulette-container relative min-h-screen w-full">
    <div
      v-if="!selectedRole || isSpinning"
      class="flex flex-col items-center justify-center min-h-screen p-6"
    >
      <div class="roulette-wrapper relative w-full max-w-6xl">
        <CarouselIndicator />

        <CarouselTrack
          :roles="extendedRoles"
          :carousel-style="carouselStyle"
          :card-style="cardStyle"
          :is-spinning="isSpinning"
        />
      </div>
    </div>

    <CarouselResult
      v-if="selectedRole && !isSpinning"
      :selected-role="selectedRole"
    />
  </div>
</template>
