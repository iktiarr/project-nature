<script setup lang="ts">
withDefaults(
  defineProps<{
    topColor?: string
    bottomColor?: string
    accentColor?: string
    flip?: boolean
  }>(),
  {
    topColor: '#ffffff',
    bottomColor: '#054f37',
    accentColor: 'rgba(184, 232, 88, 0.25)',
    flip: false,
  },
)
</script>

<template>
  <div
    class="w-full overflow-hidden leading-none pointer-events-none select-none -my-px"
    :class="flip ? 'rotate-180' : ''"
    :style="{ backgroundColor: topColor }"
    aria-hidden="true"
  >
    <svg
      class="block w-full h-10 sm:h-14 md:h-16"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0,48 C220,104 420,12 720,62 C1020,112 1240,18 1440,56 L1440,120 L0,120 Z"
        :fill="accentColor"
      />
      <path
        d="M0,74 C280,18 520,112 820,56 C1090,8 1280,84 1440,48 L1440,120 L0,120 Z"
        :fill="bottomColor"
      />
    </svg>
  </div>
</template>
