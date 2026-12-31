<script setup lang="ts">
import { Leaf } from 'lucide-vue-next'
import { partnerOrgs } from '~/data/site'
</script>

<template>
  <section class="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-16">
    <p
      v-reveal
      class="text-center text-[11.5px] font-bold uppercase tracking-[0.2em] text-ink-400 mb-8"
    >
      Trusted by global conservation partners
    </p>

    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 items-center">
      <div
        v-for="(org, idx) in partnerOrgs"
        :key="org.name"
        v-reveal="{ delay: idx * 60 }"
        class="group flex flex-col items-center justify-center rounded-2xl border border-ink-200/70 bg-white px-4 py-4 text-center opacity-75 hover:opacity-100 hover:border-lime-300 hover:bg-lime-50/50 transition-all duration-300"
      >
        <div class="inline-flex items-center gap-1.5 font-serif font-bold text-[13.5px] text-forest-900">
          <Leaf class="w-3.5 h-3.5 text-forest-600 transition-transform group-hover:rotate-12" />
          <span class="leading-tight">{{ org.name }}</span>
        </div>
        <span class="mt-1 text-[9.5px] font-semibold tracking-wider text-ink-400">
          {{ org.tagline }}
        </span>
      </div>
    </div>
  </section>
</template>
