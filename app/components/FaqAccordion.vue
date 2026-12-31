<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import { faqs } from '~/data/site'

const openIndex = ref<number | null>(0)

const toggle = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section class="relative max-w-4xl mx-auto px-5 sm:px-8 py-16 md:py-24 overflow-hidden">
    <BotanicalBranch
      side="left"
      tone="soft"
      variant="fern"
      class="hidden lg:block absolute -left-20 top-12 w-40 opacity-60"
    />

    <div v-reveal class="text-center mb-12 relative z-10">
      <h2 class="font-serif text-3xl sm:text-4xl font-bold text-ink-900">
        Frequently asked questions
      </h2>
      <p class="mt-3 text-[14px] text-ink-500 max-w-lg mx-auto">
        Everything you need to know about volunteering, supporting campaigns, and staying connected.
      </p>
    </div>

    <div class="relative z-10 divide-y divide-ink-200 border-t border-b border-ink-200">
      <div
        v-for="(item, idx) in faqs"
        :key="item.question"
        v-reveal="{ delay: idx * 60 }"
        class="py-5"
      >
        <button
          type="button"
          class="w-full flex items-center justify-between gap-4 text-left group"
          :aria-expanded="openIndex === idx"
          @click="toggle(idx)"
        >
          <span class="text-[15px] sm:text-[16px] font-bold text-ink-900 group-hover:text-forest-900 transition-colors">
            {{ item.question }}
          </span>
          <span
            class="w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300"
            :class="
              openIndex === idx
                ? 'bg-forest-900 text-white rotate-180 shadow-sm'
                : 'bg-transparent text-ink-700 group-hover:bg-lime-100'
            "
          >
            <ChevronDown class="w-4 h-4 stroke-[2.2]" />
          </span>
        </button>

        <div class="accordion-panel" :class="{ 'is-open': openIndex === idx }">
          <div>
            <p class="pt-3 pr-12 text-[14px] leading-relaxed text-ink-500">
              {{ item.answer }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
