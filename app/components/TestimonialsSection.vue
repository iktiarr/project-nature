<script setup lang="ts">
import { Quote, Sparkles } from 'lucide-vue-next'
import { testimonials } from '~/data/site'

withDefaults(
  defineProps<{
    heading?: string
    subheading?: string
  }>(),
  {
    heading: 'Voices from the Field',
    subheading: 'Real stories from volunteers, local partners, and monthly supporters building a greener tomorrow.',
  },
)
</script>

<template>
  <section class="relative bg-lime-50/80 py-16 md:py-20 overflow-hidden">
    <BotanicalBranch
      side="right"
      tone="soft"
      variant="fern"
      class="hidden lg:block absolute -right-14 -bottom-6 w-44 opacity-50"
    />

    <div class="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
      <div v-reveal class="text-center mb-12">
        <span class="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-forest-700 mb-2">
          <Sparkles class="w-3.5 h-3.5" />
          Community Voices
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-ink-900">
          {{ heading }}
        </h2>
        <p class="mt-3 text-[14px] text-ink-500 max-w-lg mx-auto">
          {{ subheading }}
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <article
          v-for="(item, idx) in testimonials"
          :key="item.author"
          v-reveal="{ delay: idx * 100 }"
          class="nature-card bg-white rounded-2xl border border-lime-200/80 p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <span class="w-10 h-10 rounded-2xl bg-lime-100 text-forest-900 flex items-center justify-center mb-5">
              <Quote class="w-5 h-5" />
            </span>
            <p class="text-[14.5px] leading-relaxed text-ink-700 italic">
              “{{ item.quote }}”
            </p>
          </div>

          <div class="mt-6 pt-5 border-t border-ink-100 flex items-center gap-3.5">
            <img
              :src="item.avatar"
              :alt="item.author"
              class="w-11 h-11 rounded-full object-cover border-2 border-lime-200"
              loading="lazy"
            />
            <div>
              <h3 class="text-[14.5px] font-bold text-ink-900">{{ item.author }}</h3>
              <p class="text-[12px] text-ink-500">{{ item.role }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
