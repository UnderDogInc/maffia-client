<script setup lang="ts">
import Button from "primevue/button";
import { IRole } from "./interfaces";

type RoleCard = Omit<IRole, "slug">;

interface Props extends RoleCard {
  modelValue: number;
  min: number;
  max: number;
  isCount?: boolean;
}

const props = defineProps<Props>();

const count = defineModel<number>({ default: 0 });

const increment = () => {
  if (props.modelValue < props.max) {
    count.value++;
  }
};

const decrement = () => {
  if (props.modelValue > props.min) {
    count.value--;
  }
};
</script>

<template>
  <article class="flex flex-col items-center justify-center gap-3">
    <img
      :src="props.image"
      :alt="props.label"
      class="border rounded border-primary border-[2px]"
    />
    <h4 class="text-2xl text-secondary">{{ props.label }}</h4>
    <div v-if="props.isCount" class="flex items-center gap-3">
      <Button
        icon="pi pi-minus"
        rounded
        severity="secondary"
        :disabled="modelValue === min"
        @click="decrement"
      />
      <span class="text-xl font-bold min-w-[2rem] text-center">
        {{ props.modelValue }}
      </span>
      <Button
        icon="pi pi-plus"
        rounded
        severity="secondary"
        @click="increment"
      />
    </div>
  </article>
</template>
