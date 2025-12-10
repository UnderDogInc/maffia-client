<script lang="ts" setup>
import MainPageTitle from "@/features/MainPage/components/MainPageTitle.vue";
import MainPageHeader from "@/features/MainPage/components/MainPageHeader.vue";
import MainPageImage from "@/features/MainPage/components/MainPageImage.vue";
import MainPageActions from "@/features/MainPage/components/MainPageActions.vue";
</script>

<template>
  <div class="min-h-screen grid">
    <MainPageHeader class="place-items-start relative z-10" />
    <MainPageTitle title="Добро пожаловать" class="relative z-10" />
    <MainPageActions class="relative z-10" />
    <MainPageImage v-if="false" class="absolute bottom-0 z-0" />
  </div>
</template>

<style lang="scss" scoped>
.main-page {
  position: relative;
}

.main-page-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0.3;
  animation: backgroundMove 10s ease-in-out infinite;
  z-index: 0;
}

@keyframes backgroundMove {
  0%,
  100% {
    transform: scale(1) translate(0, 0);
    opacity: 0.1;
  }
  50% {
    transform: scale(1.1) translate(10px, 10px);
    opacity: 0.3;
  }
}
</style>
