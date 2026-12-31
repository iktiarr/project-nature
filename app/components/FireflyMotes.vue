<script setup lang="ts">
const motes = [
  { left: '8%', top: '24%', size: 6, dur: '7s', delay: '0s', x: '22px', y: '-18px' },
  { left: '18%', top: '68%', size: 4, dur: '9s', delay: '-2s', x: '-16px', y: '-26px' },
  { left: '32%', top: '18%', size: 5, dur: '8s', delay: '-4s', x: '18px', y: '20px' },
  { left: '46%', top: '76%', size: 7, dur: '10s', delay: '-1s', x: '-20px', y: '-22px' },
  { left: '61%', top: '22%', size: 4, dur: '7.5s', delay: '-5s', x: '24px', y: '14px' },
  { left: '74%', top: '64%', size: 6, dur: '8.5s', delay: '-3s', x: '-18px', y: '-20px' },
  { left: '86%', top: '30%', size: 5, dur: '9.5s', delay: '-6s', x: '-14px', y: '18px' },
  { left: '94%', top: '72%', size: 4, dur: '7.8s', delay: '-2.5s', x: '-22px', y: '-16px' },
]
</script>

<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
    <span
      v-for="(m, i) in motes"
      :key="i"
      class="absolute rounded-full bg-lime-300 animate-firefly"
      :style="{
        left: m.left,
        top: m.top,
        width: `${m.size}px`,
        height: `${m.size}px`,
        '--ff-dur': m.dur,
        '--ff-delay': m.delay,
        '--ff-x': m.x,
        '--ff-y': m.y,
        boxShadow: '0 0 14px 3px rgba(184, 232, 88, 0.55)',
      }"
    />
  </div>
</template>
