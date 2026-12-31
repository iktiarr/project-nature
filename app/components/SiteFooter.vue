<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'

const footerLinks = [
  { label: 'About us', to: '/about' },
  { label: 'Donate', to: '/donate' },
  { label: 'Programs', to: '/programs' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact us', to: '/contact' },
]
</script>

<template>
  <div class="relative">
    <OrganicWave
      top-color="#ffffff"
      bottom-color="#054f37"
      accent-color="rgba(184, 232, 88, 0.35)"
    />
    <footer class="relative bg-forest-900 text-white overflow-hidden">
      <FireflyMotes />
      <BotanicalBranch
        side="left"
        tone="lime"
        variant="fern"
        class="hidden md:block absolute -left-8 -bottom-6 w-40 opacity-50"
      />
      <BotanicalBranch
        side="right"
        tone="lime"
        variant="branch"
        class="hidden md:block absolute -right-8 -bottom-4 w-44 opacity-45"
      />

      <div class="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-14">
        <div class="flex flex-col md:flex-row items-center justify-between gap-8">
          <BrandLogo dark />

          <nav class="flex flex-wrap items-center justify-center gap-x-8 gap-y-3" aria-label="Footer">
            <NuxtLink
              v-for="item in footerLinks"
              :key="item.to"
              :to="item.to"
              class="relative text-[13.5px] font-medium text-white/90 hover:text-lime-300 transition-colors after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-lime-400 after:transition-all hover:after:w-full"
            >
              {{ item.label }}
            </NuxtLink>
          </nav>

          <NuxtLink
            to="/donate"
            class="btn-nature group inline-flex items-center justify-between gap-8 rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 font-semibold text-[13.5px] pl-6 pr-2 py-2 shadow-xs"
          >
            <span>Donate</span>
            <span class="w-7 h-7 rounded-full bg-forest-900 text-lime-300 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
              <ChevronRight class="w-4 h-4 stroke-[2.5]" />
            </span>
          </NuxtLink>
        </div>

        <div class="mt-10 pt-6 border-t border-white/10 text-center text-[12px] text-white/75 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span>© {{ new Date().getFullYear() }} The Nature Guardians, Inc.</span>
          <span>•</span>
          <NuxtLink to="/about" class="hover:text-white transition-colors">Privacy</NuxtLink>
          <span>•</span>
          <NuxtLink to="/about" class="hover:text-white transition-colors">Terms</NuxtLink>
          <span>•</span>
          <NuxtLink to="/programs" class="hover:text-white transition-colors">Sitemap</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>
