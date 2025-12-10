<template>
  <div
    class="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
  >
    <div class="triangle-indicator" />
  </div>
</template>

<style lang="scss" scoped>
.triangle-indicator {
  width: 0;
  height: 0;
  border-left: 20px solid transparent;
  border-right: 20px solid transparent;
  border-bottom: 30px solid #a571ec; /* primary color */
  filter: drop-shadow(0 0 6px #ffc100); /* secondary color glow */
}
</style>
