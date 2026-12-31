<script setup lang="ts">
const progress = ref(0)

const updateProgress = () => {
  const doc = document.documentElement
  const total = doc.scrollHeight - doc.clientHeight
  progress.value = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', updateProgress, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('resize', updateProgress)
})
</script>

<template>
  <div
    class="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-transparent"
    aria-hidden="true"
  >
    <div
      class="h-full bg-gradient-to-r from-forest-700 via-forest-600 to-lime-400 transition-[width] duration-75"
      :style="{ width: `${progress}%` }"
    />
  </div>
</template>
