<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'light' | 'dark'
    count?: number
  }>(),
  {
    tone: 'light',
    count: 7,
  },
)

const leafPresets = [
  { left: '6%', size: 22, dur: '17s', delay: '0s', drift: '36px', opacity: 0.42 },
  { left: '19%', size: 16, dur: '21s', delay: '-5s', drift: '-28px', opacity: 0.34 },
  { left: '34%', size: 20, dur: '19s', delay: '-11s', drift: '26px', opacity: 0.38 },
  { left: '52%', size: 15, dur: '23s', delay: '-3s', drift: '-34px', opacity: 0.3 },
  { left: '68%', size: 24, dur: '18s', delay: '-8s', drift: '30px', opacity: 0.4 },
  { left: '83%', size: 17, dur: '22s', delay: '-14s', drift: '-24px', opacity: 0.34 },
  { left: '93%', size: 19, dur: '20s', delay: '-7s', drift: '-30px', opacity: 0.38 },
]
</script>

<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
    <svg
      v-for="(leaf, i) in leafPresets.slice(0, count)"
      :key="i"
      class="absolute -top-8 animate-leaf-float"
      :style="{
        left: leaf.left,
        width: `${leaf.size}px`,
        height: `${leaf.size}px`,
        '--leaf-dur': leaf.dur,
        '--leaf-delay': leaf.delay,
        '--leaf-drift': leaf.drift,
        '--leaf-opacity': String(leaf.opacity),
      }"
      viewBox="0 0 32 32"
      fill="none"
    >
      <path
        v-if="i % 2 === 0"
        d="M27 5C15 5 6 12 6 24C6 25.5 6.2 26.8 6.5 28C19 28 27 19 27 5Z"
        :fill="tone === 'dark' ? '#b8e858' : '#0d7a55'"
        fill-opacity="0.72"
      />
      <path
        v-else
        d="M16 4C22 9 25 16 16 28C7 16 10 9 16 4Z"
        :fill="tone === 'dark' ? '#ccf082' : '#9fd836'"
        fill-opacity="0.78"
      />
      <path
        v-if="i % 2 === 0"
        d="M7 27C12 20 18 14 25 7"
        :stroke="tone === 'dark' ? '#054f37' : '#ffffff'"
        stroke-opacity="0.5"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <path
        v-else
        d="M16 6V26"
        :stroke="tone === 'dark' ? '#054f37' : '#054f37'"
        stroke-opacity="0.3"
        stroke-width="1"
        stroke-linecap="round"
      />
    </svg>
  </div>
</template>
