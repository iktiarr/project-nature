<script setup lang="ts">
import { Heart, Play, CheckCircle2, ArrowLeft } from 'lucide-vue-next'
import {
  useDonations,
  formatCurrency,
  formatNumber,
  getProgressPercent,
} from '~/composables/useDonations'

const route = useRoute()
const slug = computed(() => String(route.params.slug || 'amazon-forest'))
const { campaigns, getCampaignBySlug, getSupportersBySlug, addDonation } = useDonations()

const campaign = getCampaignBySlug(slug.value)
const supportersList = getSupportersBySlug(slug.value)
const otherCampaigns = computed(() =>
  campaigns.value.filter(c => c.slug !== campaign.value.slug).slice(0, 3),
)

useHead(() => ({
  title: `${campaign.value.title} — Donation | The Nature Guardians`,
}))

const presetAmounts = [10, 25, 50, 100]
const initialQueryAmt = Number(route.query.amount)
const selectedAmount = ref<number | null>(
  presetAmounts.includes(initialQueryAmt) ? initialQueryAmt : 25,
)
const customAmount = ref(
  initialQueryAmt > 0 && !presetAmounts.includes(initialQueryAmt) ? String(initialQueryAmt) : '',
)
const donorName = ref('')
const donationSuccess = ref<number | null>(null)
const videoOpen = ref(false)
const heartPop = ref(false)

const effectiveAmount = computed(() => {
  const parsed = Number(customAmount.value)
  if (customAmount.value !== '' && !Number.isNaN(parsed) && parsed > 0) {
    return parsed
  }
  return selectedAmount.value || 0
})

const selectPreset = (amount: number) => {
  selectedAmount.value = amount
  customAmount.value = ''
}

const onCustomInput = () => {
  if (customAmount.value !== '') {
    selectedAmount.value = null
  }
}

const handleDonate = () => {
  const amt = effectiveAmount.value
  if (amt <= 0) return
  addDonation(campaign.value.slug, amt, donorName.value || 'Anonymous Guardian')
  donationSuccess.value = amt
  heartPop.value = true
  setTimeout(() => {
    heartPop.value = false
  }, 600)
  customAmount.value = ''
  donorName.value = ''
  setTimeout(() => {
    donationSuccess.value = null
  }, 5500)
}
</script>

<template>
  <div>
    <!-- Dark green topographic header -->
    <section class="relative topo-bg-dark pt-12 sm:pt-16 pb-36 sm:pb-48 text-center overflow-hidden">
      <FireflyMotes />
      <FloatingLeaves tone="dark" :count="5" />
      <div class="relative z-10 max-w-4xl mx-auto px-5 sm:px-8">
        <NuxtLink
          to="/donate"
          class="inline-flex items-center gap-1.5 text-[13px] font-medium text-lime-200 hover:text-white transition-colors mb-5"
        >
          <ArrowLeft class="w-4 h-4" />
          All campaigns
        </NuxtLink>
        <h1 v-reveal class="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
          {{ campaign.title }}
        </h1>
      </div>
    </section>

    <!-- Overlapping video thumbnail -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 -mt-28 sm:-mt-36 relative z-10">
      <div v-reveal="{ variant: 'scale' }" class="relative rounded-3xl overflow-hidden shadow-2xl aspect-[16/8.2] sm:aspect-[16/7.4] bg-forest-950 group">
        <img
          :src="campaign.heroImage || campaign.image"
          :alt="campaign.title"
          class="w-full h-full object-cover animate-ken-burns"
        />
        <div class="absolute inset-0 bg-ink-900/15 group-hover:bg-ink-900/25 transition-colors flex items-center justify-center">
          <button
            type="button"
            aria-label="Play campaign story"
            class="play-ripple w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-ink-900/85 hover:bg-lime-400 text-white hover:text-forest-950 flex items-center justify-center shadow-xl transition-all duration-300 group-hover:scale-110"
            @click="videoOpen = true"
          >
            <Play class="w-5 h-5 sm:w-6 sm:h-6 ml-0.5 fill-current" />
          </button>
        </div>
      </div>
    </section>

    <!-- Two-column details + donation widget -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 py-14 md:py-20">
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <!-- Left narrative -->
        <div class="lg:col-span-6 space-y-10">
          <div v-reveal="{ variant: 'left' }">
            <h2 class="text-[20px] font-bold text-ink-900">Challenge</h2>
            <p class="mt-3 text-[14.5px] leading-relaxed text-ink-700">
              {{ campaign.challenge }}
            </p>
          </div>

          <div v-reveal="{ delay: 100, variant: 'left' }">
            <h2 class="text-[20px] font-bold text-ink-900">Our Work</h2>
            <p class="mt-3 text-[14.5px] leading-relaxed text-ink-700">
              {{ campaign.ourWork }}
            </p>
          </div>

          <div v-reveal="{ delay: 160 }" class="rounded-2xl bg-lime-50 border border-lime-200 p-6">
            <h3 class="text-[15px] font-bold text-forest-900 mb-3">Campaign Highlights</h3>
            <ul class="space-y-2.5">
              <li
                v-for="item in campaign.highlights"
                :key="item"
                class="flex items-start gap-2.5 text-[13.5px] text-ink-700"
              >
                <CheckCircle2 class="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <!-- Fund allocation breakdown -->
          <div v-reveal="{ delay: 200 }" class="rounded-2xl bg-white border border-ink-200/80 p-6 space-y-4">
            <h3 class="text-[15px] font-bold text-ink-900">How Funds Are Used</h3>
            <div>
              <div class="flex justify-between text-[13px] mb-1">
                <span class="text-ink-700 font-medium">Habitat Protection &amp; Rangers</span>
                <span class="font-bold text-forest-900">60%</span>
              </div>
              <div class="h-2 rounded-full bg-lime-100 overflow-hidden"><div class="h-full bg-forest-900 rounded-full" style="width: 60%" /></div>
            </div>
            <div>
              <div class="flex justify-between text-[13px] mb-1">
                <span class="text-ink-700 font-medium">Community Stewardship</span>
                <span class="font-bold text-forest-900">25%</span>
              </div>
              <div class="h-2 rounded-full bg-lime-100 overflow-hidden"><div class="h-full bg-lime-400 rounded-full" style="width: 25%" /></div>
            </div>
            <div>
              <div class="flex justify-between text-[13px] mb-1">
                <span class="text-ink-700 font-medium">Monitoring &amp; Equipment</span>
                <span class="font-bold text-forest-900">15%</span>
              </div>
              <div class="h-2 rounded-full bg-lime-100 overflow-hidden"><div class="h-full bg-forest-600 rounded-full" style="width: 15%" /></div>
            </div>
          </div>
        </div>

        <!-- Right sticky donation box -->
        <div class="lg:col-span-6 lg:sticky lg:top-24">
          <div
            v-reveal="{ variant: 'right' }"
            class="bg-white rounded-3xl border border-ink-200/80 p-7 sm:p-8"
            style="box-shadow: var(--shadow-card)"
          >
            <p class="text-[14px] leading-relaxed text-ink-700">
              Together, let’s embark on a journey to safeguard this natural wonder and preserve its countless benefits for the entire planet.
            </p>

            <div class="mt-6 flex flex-wrap items-center justify-between gap-2">
              <p class="text-[14px] text-ink-500">
                <span class="text-[22px] font-bold text-ink-900 mr-1">{{ formatCurrency(campaign.raised) }}</span>
                raised of {{ formatCurrency(campaign.goal) }} goal
              </p>

              <span class="inline-flex items-center gap-1.5 text-[12.5px] text-ink-500">
                <Heart
                  class="w-4 h-4 text-rose-500 stroke-[1.8] transition-transform duration-300"
                  :class="heartPop ? 'scale-150 fill-rose-500' : ''"
                />
                {{ formatNumber(campaign.supporters) }} supporters
              </span>
            </div>

            <div class="mt-3 h-2.5 w-full rounded-full bg-lime-100 overflow-hidden">
              <div
                class="h-full rounded-full bg-gradient-to-r from-forest-600 via-lime-500 to-lime-400 transition-all duration-1000 ease-out"
                :style="{ width: `${getProgressPercent(campaign.raised, campaign.goal)}%` }"
              />
            </div>

            <!-- Segmented amount buttons -->
            <div class="mt-6 grid grid-cols-4 rounded-xl border border-ink-200 overflow-hidden divide-x divide-ink-200">
              <button
                v-for="amt in presetAmounts"
                :key="amt"
                type="button"
                class="py-3 text-[14px] font-semibold transition-all duration-200"
                :class="
                  selectedAmount === amt
                    ? 'bg-forest-900 text-white'
                    : 'bg-white text-ink-700 hover:bg-lime-50'
                "
                @click="selectPreset(amt)"
              >
                ${{ amt }}
              </button>
            </div>

            <div class="mt-4 space-y-3">
              <div>
                <label class="sr-only" for="custom-donation">Other donation amount</label>
                <input
                  id="custom-donation"
                  v-model="customAmount"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="Other:"
                  class="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-[14px] text-ink-900 placeholder:text-ink-400 focus:border-forest-700 focus:outline-none"
                  @input="onCustomInput"
                />
              </div>
              <div>
                <label class="sr-only" for="donor-name">Your name (optional)</label>
                <input
                  id="donor-name"
                  v-model="donorName"
                  type="text"
                  placeholder="Your name (optional)"
                  class="w-full rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-[13.5px] text-ink-900 placeholder:text-ink-400 focus:border-forest-700 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              class="btn-nature mt-5 w-full rounded-full bg-forest-900 hover:bg-forest-800 disabled:opacity-50 text-white font-semibold text-[14.5px] py-3.5 shadow-sm"
              :disabled="effectiveAmount <= 0"
              @click="handleDonate"
            >
              Donate {{ effectiveAmount > 0 ? formatCurrency(effectiveAmount) : '' }}
            </button>

            <Transition
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="opacity-0 translate-y-2 scale-95"
              enter-to-class="opacity-100 translate-y-0 scale-100"
              leave-active-class="transition duration-200 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 translate-y-1"
            >
              <div
                v-if="donationSuccess"
                class="mt-4 rounded-xl bg-lime-100 border border-lime-300 px-4 py-3 text-[13.5px] font-medium text-forest-900 flex items-center gap-2"
              >
                <CheckCircle2 class="w-4 h-4 text-forest-700 shrink-0" />
                <span>Thank you for your generous {{ formatCurrency(donationSuccess) }} pledge to {{ campaign.title }}!</span>
              </div>
            </Transition>
          </div>

          <!-- Live Recent Supporters -->
          <div class="mt-6 bg-white rounded-3xl border border-ink-200/80 p-6" style="box-shadow: var(--shadow-card)">
            <h3 class="text-[15px] font-bold text-ink-900 mb-4">Recent Supporters</h3>
            <ul class="space-y-3.5">
              <li
                v-for="(sup, idx) in supportersList"
                :key="`${sup.name}-${sup.time}-${idx}`"
                class="flex items-start justify-between gap-3 pb-3 border-b border-ink-100 last:border-b-0 last:pb-0"
              >
                <div>
                  <p class="text-[13.5px] font-bold text-ink-900">{{ sup.name }}</p>
                  <p class="text-[12px] text-ink-500 mt-0.5">{{ sup.note }}</p>
                </div>
                <div class="text-right shrink-0">
                  <p class="text-[13.5px] font-bold text-forest-800">{{ formatCurrency(sup.amount) }}</p>
                  <p class="text-[11px] text-ink-400">{{ sup.time }}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Other Active Campaigns -->
    <section class="bg-lime-50/70 py-14 md:py-16">
      <div class="max-w-6xl mx-auto px-5 sm:px-8">
        <h2 v-reveal class="text-center font-serif text-2xl sm:text-3xl font-bold text-ink-900 mb-10">
          Other Active Campaigns
        </h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <DonationCard
            v-for="(item, idx) in otherCampaigns"
            :key="item.slug"
            v-reveal="{ delay: idx * 80 }"
            :campaign="item"
          />
        </div>
      </div>
    </section>

    <StayConnected />

    <VideoModal
      :open="videoOpen"
      :title="campaign.title"
      :subtitle="campaign.shortDescription"
      :poster="campaign.heroImage || campaign.image"
      @close="videoOpen = false"
    />
  </div>
</template>
