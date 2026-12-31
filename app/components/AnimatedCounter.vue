<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    target: number
    duration?: number
    prefix?: string
    suffix?: string
  }>(),
  {
    duration: 1500,
    prefix: '',
    suffix: '',
  },
)

const display = ref(props.target)
const elRef = ref<HTMLElement | null>(null)
let animated = false

onMounted(() => {
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced || !elRef.value) return

  display.value = 0
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting && !animated) {
        animated = true
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / props.duration)
          const eased = 1 - Math.pow(1 - t, 3)
          display.value = Math.round(props.target * eased)
          if (t < 1) requestAnimationFrame(tick)
          else display.value = props.target
        }
        requestAnimationFrame(tick)
        observer.disconnect()
      }
    },
    { threshold: 0.2 },
  )
  observer.observe(elRef.value)
})
</script>

<template>
  <span ref="elRef">{{ prefix }}{{ display.toLocaleString('en-US') }}{{ suffix }}</span>
</template>
