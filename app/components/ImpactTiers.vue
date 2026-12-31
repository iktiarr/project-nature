<script setup lang="ts">
import { Check, Sprout } from 'lucide-vue-next'
import { donationTiers } from '~/data/site'
</script>

<template>
  <section class="max-w-5xl mx-auto px-5 sm:px-8 py-14 md:py-20">
    <div v-reveal class="text-center mb-12">
      <span class="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-forest-700 mb-2">
        <Sprout class="w-4 h-4" />
        Tangible Impact
      </span>
      <h2 class="font-serif text-3xl sm:text-4xl font-bold text-ink-900">
        Choose Your Impact Level
      </h2>
      <p class="mt-3 text-[14px] text-ink-500 max-w-lg mx-auto">
        Every contribution directly protects living ecosystems. Pick a starting tier to see what your gift makes possible.
      </p>
    </div>

    <div class="grid md:grid-cols-3 gap-6 items-stretch">
      <article
        v-for="(tier, idx) in donationTiers"
        :key="tier.amount"
        v-reveal="{ delay: idx * 90 }"
        class="nature-card relative flex flex-col justify-between rounded-3xl p-7 border"
        :class="
          tier.featured
            ? 'bg-forest-900 text-white border-forest-800 shadow-xl'
            : 'bg-white text-ink-900 border-ink-200/80'
        "
      >
        <span
          v-if="tier.featured"
          class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-lime-400 text-forest-950 text-[11px] font-bold px-3.5 py-1 shadow-xs"
        >
          Most Popular
        </span>

        <div>
          <p
            class="text-[12.5px] font-semibold uppercase tracking-wider"
            :class="tier.featured ? 'text-lime-300' : 'text-forest-700'"
          >
            {{ tier.title }}
          </p>
          <p class="mt-3 font-serif text-4xl font-bold">
            ${{ tier.amount }}
            <span
              class="font-sans text-[13px] font-normal ml-1"
              :class="tier.featured ? 'text-white/75' : 'text-ink-500'"
            >
              one-time gift
            </span>
          </p>
          <p
            class="mt-3 text-[13.5px] leading-relaxed"
            :class="tier.featured ? 'text-white/85' : 'text-ink-500'"
          >
            {{ tier.impact }}
          </p>

          <ul class="mt-6 space-y-2.5">
            <li
              v-for="perk in tier.perks"
              :key="perk"
              class="flex items-center gap-2.5 text-[13px]"
              :class="tier.featured ? 'text-white/90' : 'text-ink-700'"
            >
              <span
                class="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                :class="tier.featured ? 'bg-lime-400/20 text-lime-300' : 'bg-lime-100 text-forest-900'"
              >
                <Check class="w-3 h-3 stroke-[2.6]" />
              </span>
              {{ perk }}
            </li>
          </ul>
        </div>

        <NuxtLink
          :to="`/donate/amazon-forest?amount=${tier.amount}`"
          class="btn-nature mt-8 w-full inline-flex items-center justify-center rounded-full text-[13.5px] font-semibold py-3"
          :class="
            tier.featured
              ? 'bg-lime-400 hover:bg-lime-300 text-forest-950'
              : 'bg-forest-900 hover:bg-forest-800 text-white'
          "
        >
          Give ${{ tier.amount }}
        </NuxtLink>
      </article>
    </div>
  </section>
</template>
