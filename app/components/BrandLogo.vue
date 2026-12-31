<script setup lang="ts">
withDefaults(
  defineProps<{
    dark?: boolean
  }>(),
  { dark: false },
)
</script>

<template>
  <NuxtLink to="/" class="inline-flex items-center gap-2.5 group shrink-0" aria-label="The Nature Guardians Home">
    <svg
      class="shrink-0 transition-transform duration-300 group-hover:rotate-12"
      :class="dark ? 'w-11 h-11' : 'w-8 h-8'"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Outer segmented conservation ring matching mockup emblem -->
      <path
        d="M32 7C41.5 7 49.7 12.3 53.9 20.1L44.2 25.4C41.8 21.1 37.2 18.2 32 18.2V7Z"
        :fill="dark ? '#ffffff' : '#054f37'"
      />
      <path
        d="M55.8 25.2C56.6 27.4 57 29.6 57 32C57 42.1 50.9 50.8 42.2 54.7L37.6 44.5C42.5 42.3 45.8 37.5 45.8 32C45.8 30.7 45.6 29.4 45.2 28.2L55.8 25.2Z"
        :fill="dark ? '#e4f7c1' : '#b8e858'"
      />
      <path
        d="M36.5 56.6C35 56.9 33.5 57 32 57C21.1 57 11.9 50.1 8.4 40.5L18.9 36.7C20.9 42 26 45.8 32 45.8C32.8 45.8 33.7 45.7 34.5 45.5L36.5 56.6Z"
        :fill="dark ? '#b8e858' : '#1b7a55'"
      />
      <path
        d="M7.3 35.1C7.1 34.1 7 33.1 7 32C7 20.1 15.2 10.2 26.3 7.7L28.7 18.6C22.7 20 18.2 25.5 18.2 32C18.2 32.6 18.2 33.2 18.3 33.8L7.3 35.1Z"
        :fill="dark ? '#7fd34c' : '#2d2d2d'"
      />
      <circle cx="32" cy="32" r="7.5" :fill="dark ? '#054f37' : '#ffffff'" />
      <circle cx="32" cy="32" r="4" :fill="dark ? '#b8e858' : '#054f37'" />
    </svg>
    <span
      class="font-serif font-bold leading-[1.05] tracking-tight"
      :class="dark ? 'text-white text-[15px]' : 'text-forest-900 text-[12px]'"
    >
      The Nature<br />
      <span :class="dark ? 'text-[17px]' : 'text-[13px]'">Guardians</span>
    </span>
  </NuxtLink>
</template>
