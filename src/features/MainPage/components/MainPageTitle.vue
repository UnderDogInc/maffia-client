<script lang="ts" setup>
interface MainPageTitleProps {
  title?: string;
}

defineProps<MainPageTitleProps>();

import { storeToRefs } from "pinia";
import { useUserStore } from "@/entities/user";

const { user } = storeToRefs(useUserStore());
</script>

<template>
  <div>
    <h1
      class="text-secondary font-bold text-5xl mt-5 h-min tracking-widest text-center mt-8 mb-4"
    >
      {{ title }}
    </h1>

    <h4
      v-if="user?.firstName"
      class="text-center text-primary font-bold text-3xl"
    >
      {{ user.firstName }}
    </h4>
  </div>
</template>
