<script setup lang="ts">
import { ShieldCheck } from 'lucide-vue-next'
import { donateNatureGallery } from '~/data/site'
import { useDonations } from '~/composables/useDonations'

useHead({
  title: 'Donation — The Nature Guardians',
})

const { campaigns } = useDonations()
</script>

<template>
  <div>
    <!-- Dark green topographic header with ambient fireflies & leaves -->
    <section class="relative topo-bg-dark pt-16 sm:pt-20 pb-36 sm:pb-44 text-center overflow-hidden">
      <FireflyMotes />
      <FloatingLeaves tone="dark" :count="5" />
      <BotanicalBranch side="left" tone="lime" variant="fern" class="hidden md:block absolute -left-8 bottom-4 w-44 opacity-45" />
      <BotanicalBranch side="right" tone="lime" variant="branch" class="hidden md:block absolute -right-8 top-4 w-44 opacity-40" />

      <div class="relative z-10 max-w-3xl mx-auto px-5 sm:px-8">
        <h1 v-reveal class="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
          Join Us: Together for a Better Future
        </h1>
        <p v-reveal="{ delay: 120 }" class="mt-4 text-[14.5px] text-lime-200/90 max-w-lg mx-auto">
          Every contribution directly funds frontline forest protection, marine rescues, and community restoration.
        </p>
      </div>
    </section>

    <!-- 2x2 overlapping cards -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 -mt-24 sm:-mt-32 relative z-10 pb-8">
      <div class="grid sm:grid-cols-2 gap-6 sm:gap-8">
        <DonationCard
          v-for="(campaign, idx) in campaigns"
          :key="campaign.slug"
          v-reveal="{ delay: idx * 90 }"
          :campaign="campaign"
        />
      </div>
    </section>

    <!-- Where Every Dollar Goes Transparency Band -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 py-14 md:py-16">
      <div v-reveal="{ variant: 'scale' }" class="rounded-3xl bg-lime-50 border border-lime-200/80 p-7 sm:p-10">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <span class="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-forest-700">
              <ShieldCheck class="w-4 h-4" />
              Financial Transparency
            </span>
            <h2 class="mt-1 font-serif text-2xl sm:text-3xl font-bold text-ink-900">
              Where Every Dollar Goes
            </h2>
          </div>
          <p class="text-[13.5px] text-ink-600 max-w-sm">
            Independent annual audits verify that your generosity creates measurable ecological impact.
          </p>
        </div>

        <!-- Stacked bar -->
        <div class="h-4 w-full rounded-full overflow-hidden flex bg-white shadow-inner">
          <div class="h-full bg-forest-900" style="width: 82%" />
          <div class="h-full bg-lime-400" style="width: 11%" />
          <div class="h-full bg-forest-600/40" style="width: 7%" />
        </div>

        <div class="mt-6 grid sm:grid-cols-3 gap-4">
          <div class="bg-white rounded-2xl p-5 border border-lime-200/70">
            <p class="font-serif text-3xl font-bold text-forest-900">82%</p>
            <p class="mt-1 text-[13.5px] font-semibold text-ink-900">Direct Field Conservation</p>
            <p class="mt-1 text-[12.5px] text-ink-500">Seedlings, rangers, rescue boats, and monitoring.</p>
          </div>
          <div class="bg-white rounded-2xl p-5 border border-lime-200/70">
            <p class="font-serif text-3xl font-bold text-lime-500">11%</p>
            <p class="mt-1 text-[13.5px] font-semibold text-ink-900">Community Education</p>
            <p class="mt-1 text-[12.5px] text-ink-500">Local school toolkits and stewardship training.</p>
          </div>
          <div class="bg-white rounded-2xl p-5 border border-lime-200/70">
            <p class="font-serif text-3xl font-bold text-forest-600">7%</p>
            <p class="mt-1 text-[13.5px] font-semibold text-ink-900">Operations &amp; Audits</p>
            <p class="mt-1 text-[12.5px] text-ink-500">Financial reporting, security, and coordination.</p>
          </div>
        </div>
      </div>
    </section>

    <NatureGallery
      :photos="donateNatureGallery"
      eyebrow="Where Your Gift Lives"
      heading="Real Habitats You Protect"
      subheading="From carbon-storing old-growth forests to safe ocean migration lanes."
      layout="grid4"
      bg="white"
    />

    <ImpactTiers />

    <TestimonialsSection
      heading="Why Supporters Give"
      subheading="Trusted by thousands of individuals and families around the globe."
    />

    <PartnersStrip />

    <FaqAccordion />
  </div>
</template>
