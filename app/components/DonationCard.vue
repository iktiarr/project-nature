<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
import type { DonationCampaign } from '~/data/site'
import { formatCurrency, formatNumber, getProgressPercent } from '~/composables/useDonations'

const props = defineProps<{
  campaign: DonationCampaign
}>()

const barRef = ref<HTMLElement | null>(null)
const barVisible = ref(false)

onMounted(() => {
  if (!barRef.value) return
  const obs = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        barVisible.value = true
        obs.disconnect()
      }
    },
    { threshold: 0.2 },
  )
  obs.observe(barRef.value)
})

const widthPct = computed(() =>
  barVisible.value ? getProgressPercent(props.campaign.raised, props.campaign.goal) : 0,
)
</script>

<template>
  <article class="nature-card group flex flex-col bg-white rounded-2xl border border-ink-200/70 p-4 sm:p-5">
    <NuxtLink :to="`/donate/${campaign.slug}`" class="relative block aspect-[16/10] rounded-xl overflow-hidden bg-ink-100">
      <img
        :src="campaign.image"
        :alt="campaign.title"
        class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </NuxtLink>

    <div class="flex flex-col flex-1 pt-5 px-1">
      <NuxtLink :to="`/donate/${campaign.slug}`">
        <h3 class="text-[18px] font-bold text-ink-900 leading-snug group-hover:text-forest-900 transition-colors">
          {{ campaign.title }}
        </h3>
      </NuxtLink>

      <p class="mt-2 text-[13px] leading-relaxed text-ink-500 line-clamp-2 flex-1">
        {{ campaign.shortDescription }}
      </p>

      <div ref="barRef" class="mt-5">
        <p class="text-[13px] text-ink-500">
          <span class="font-bold text-ink-900">{{ formatCurrency(campaign.raised) }}</span>
          raised of {{ formatCurrency(campaign.goal) }} goal
        </p>

        <div class="mt-2.5 h-2.5 w-full rounded-full bg-lime-100 overflow-hidden">
          <div
            class="h-full rounded-full bg-gradient-to-r from-forest-600 via-lime-500 to-lime-400 transition-all duration-1000 ease-out"
            :style="{ width: `${widthPct}%` }"
          />
        </div>
      </div>

      <div class="mt-5 flex items-center justify-between gap-3">
        <span class="inline-flex items-center gap-1.5 text-[12.5px] text-ink-500 group/heart">
          <Heart class="w-4 h-4 text-rose-500 stroke-[1.8] transition-transform duration-200 group-hover:scale-125 group-hover:fill-rose-500/20" />
          {{ formatNumber(campaign.supporters) }} supporters
        </span>

        <NuxtLink
          :to="`/donate/${campaign.slug}`"
          class="btn-nature inline-flex items-center justify-center rounded-full bg-forest-900 hover:bg-forest-800 text-white text-[12.5px] font-semibold px-6 py-2"
        >
          Donate
        </NuxtLink>
      </div>
    </div>
  </article>
</template>
