<script setup lang="ts">
import PatterImage from "@/app/assets/patterns/solid-pattern.svg";
</script>

<template>
  <div
    class="main-layout main-layout h-full px-3 pt-3 min-h-screen grid relative overflow-hidden"
    :style="{ backgroundImage: `url(${PatterImage})` }"
  >
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.main-layout {
  position: relative;
}

.main-layout-background {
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
