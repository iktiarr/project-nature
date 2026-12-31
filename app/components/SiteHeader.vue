<script setup lang="ts">
import { Menu, X } from 'lucide-vue-next'

const route = useRoute()
const mobileOpen = ref(false)

const navLinks = [
  { label: 'About us', to: '/about' },
  { label: 'Donation', to: '/donate' },
  { label: 'Programs', to: '/programs' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact us', to: '/contact' },
]

const isActive = (to: string) => {
  if (to === '/donate') return route.path.startsWith('/donate')
  if (to === '/blog') return route.path.startsWith('/blog')
  return route.path === to
}

watch(() => route.fullPath, () => {
  mobileOpen.value = false
})
</script>

<template>
  <header class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-ink-200/70">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
      <BrandLogo />

      <!-- Desktop nav -->
      <nav class="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Primary">
        <NuxtLink
          v-for="item in navLinks"
          :key="item.to"
          :to="item.to"
          class="relative text-[13.5px] transition-colors py-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-lime-500 after:transition-all after:duration-300"
          :class="
            isActive(item.to)
              ? 'font-bold text-ink-900 after:w-full'
              : 'font-medium text-ink-500 hover:text-forest-900 after:w-0 hover:after:w-full'
          "
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <!-- Desktop CTA -->
      <div class="hidden md:flex items-center">
        <NuxtLink
          to="/donate"
          class="btn-nature inline-flex items-center justify-center rounded-full bg-forest-900 hover:bg-forest-800 text-white text-[13px] font-semibold px-7 py-2.5 shadow-xs"
        >
          Donate
        </NuxtLink>
      </div>

      <!-- Mobile menu button -->
      <button
        type="button"
        class="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-ink-700 hover:bg-ink-100"
        :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
        @click="mobileOpen = !mobileOpen"
      >
        <X v-if="mobileOpen" class="w-5 h-5" />
        <Menu v-else class="w-5 h-5" />
      </button>
    </div>

    <!-- Mobile drawer -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileOpen" class="md:hidden bg-white border-t border-ink-200 px-5 py-4 space-y-1 shadow-lg">
        <NuxtLink
          v-for="item in navLinks"
          :key="item.to"
          :to="item.to"
          class="block rounded-xl px-4 py-2.5 text-sm transition-colors"
          :class="
            isActive(item.to)
              ? 'bg-lime-100 font-bold text-forest-900'
              : 'text-ink-700 hover:bg-ink-100'
          "
        >
          {{ item.label }}
        </NuxtLink>
        <div class="pt-2">
          <NuxtLink
            to="/donate"
            class="block w-full text-center rounded-full bg-forest-900 hover:bg-forest-800 text-white text-sm font-semibold py-2.5 transition-colors"
          >
            Donate
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </header>
</template>
