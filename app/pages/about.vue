<script setup lang="ts">
import { Play, Leaf, FlaskConical, Users, Eye } from 'lucide-vue-next'
import { aboutPillars, teamMembers, coreValues, impactMilestones, aboutNatureGallery } from '~/data/site'

const valueIcons = [FlaskConical, Users, Eye]

useHead({
  title: 'About us — The Nature Guardians',
})

const videoOpen = ref(false)
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative nature-hero-glow overflow-hidden pt-14 sm:pt-20 pb-14 text-center">
      <FloatingLeaves tone="light" :count="5" />
      <BotanicalBranch side="left" tone="forest" variant="branch" class="hidden md:block absolute -left-10 top-6 w-48 opacity-65" />
      <BotanicalBranch side="right" tone="forest" variant="fern" class="hidden md:block absolute -right-10 top-10 w-48 opacity-65" />

      <div class="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        <div v-reveal="{ variant: 'down' }" class="inline-flex items-center gap-2 rounded-full bg-lime-100 border border-lime-300/70 px-4 py-1.5 text-[12px] font-semibold text-forest-900 mb-4">
          <Leaf class="w-3.5 h-3.5 text-forest-700" />
          Who We Are
        </div>

        <h1 v-reveal="{ delay: 80 }" class="font-serif text-4xl sm:text-5xl font-bold text-ink-900 leading-[1.15] max-w-2xl mx-auto">
          Our mission is to help Earth breathe again
        </h1>

        <div v-reveal="{ delay: 160 }" class="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <NuxtLink
            to="/programs"
            class="btn-nature inline-flex items-center justify-center rounded-full border border-forest-900 bg-white/80 text-forest-900 hover:bg-lime-100 text-[13.5px] font-semibold px-9 py-2.5"
          >
            Join us
          </NuxtLink>
          <NuxtLink
            to="/donate"
            class="btn-nature inline-flex items-center justify-center rounded-full bg-forest-900 hover:bg-forest-800 text-white text-[13.5px] font-semibold px-9 py-2.5 shadow-xs"
          >
            Donate
          </NuxtLink>
        </div>

        <!-- Large video banner with Ken Burns motion -->
        <div v-reveal="{ delay: 220, variant: 'scale' }" class="mt-12 relative rounded-3xl overflow-hidden shadow-xl group aspect-[16/8.2] sm:aspect-[16/7.4] bg-forest-950">
          <img
            src="/images/forest-canopy.png"
            alt="Sunlight filtering through towering green forest canopy"
            class="w-full h-full object-cover animate-ken-burns"
          />
          <div class="absolute inset-0 bg-ink-900/15 group-hover:bg-ink-900/25 transition-colors flex items-center justify-center">
            <button
              type="button"
              aria-label="Play mission video"
              class="play-ripple w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-ink-900/85 hover:bg-lime-400 text-white hover:text-forest-950 flex items-center justify-center shadow-xl transition-all duration-300 group-hover:scale-110"
              @click="videoOpen = true"
            >
              <Play class="w-5 h-5 sm:w-6 sm:h-6 ml-0.5 fill-current" />
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Organic wave into lime band -->
    <OrganicWave top-color="#ffffff" bottom-color="#f4faec" accent-color="rgba(184, 232, 88, 0.3)" />

    <!-- Our Mission / Our Vision band -->
    <section class="relative bg-lime-50 py-16 md:py-24 overflow-hidden">
      <div class="max-w-5xl mx-auto px-5 sm:px-8 space-y-16 md:space-y-20">
        <!-- Mission -->
        <div class="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div v-reveal="{ variant: 'left' }" class="md:col-span-6">
            <h2 class="font-serif text-3xl sm:text-[34px] font-bold text-forest-900">
              Our Mission
            </h2>
            <p class="mt-4 text-[14.5px] leading-relaxed text-ink-700 max-w-md">
              The Nature Guardians supports societies in responsibly and sustainably caring for nature and global biodiversity to benefit humanity and future generations.
            </p>
          </div>
          <div v-reveal="{ variant: 'right' }" class="md:col-span-6">
            <div class="nature-card aspect-[16/9] rounded-2xl overflow-hidden group">
              <img
                src="/images/seedlings-tray.png"
                alt="Young green seedlings sprouting in dark soil"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <!-- Vision -->
        <div class="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div v-reveal="{ variant: 'left' }" class="md:col-span-6 order-2 md:order-1">
            <div class="nature-card aspect-[16/9] rounded-2xl overflow-hidden group">
              <img
                src="/images/sea-turtle-underwater.png"
                alt="Sea turtle swimming through sunlit ocean water"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            </div>
          </div>
          <div v-reveal="{ variant: 'right' }" class="md:col-span-6 order-1 md:order-2 md:pl-4">
            <h2 class="font-serif text-3xl sm:text-[34px] font-bold text-forest-900">
              Our Vision
            </h2>
            <p class="mt-4 text-[14.5px] leading-relaxed text-ink-700 max-w-md">
              We envision a thriving world where societies cherish and protect nature for the enduring well-being of humanity and all living beings.
            </p>
          </div>
        </div>
      </div>
    </section>

    <OrganicWave top-color="#ffffff" bottom-color="#f4faec" accent-color="rgba(184, 232, 88, 0.3)" flip />

    <!-- Together, We Find A Way -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 py-16 md:py-24">
      <div class="grid md:grid-cols-12 gap-10 md:gap-12">
        <div v-reveal="{ variant: 'left' }" class="md:col-span-4">
          <h2 class="font-serif text-3xl font-bold text-forest-900 leading-tight">
            Together, We Find A Way
          </h2>
          <p class="mt-3 text-[13.5px] leading-relaxed text-ink-500">
            Boldly Addressing Biodiversity and Climate Crises: Overcoming Barriers for Global Change
          </p>
        </div>

        <div class="md:col-span-8 grid sm:grid-cols-2 gap-x-10 gap-y-9">
          <div
            v-for="(pillar, idx) in aboutPillars"
            :id="pillar.id"
            :key="pillar.id"
            v-reveal="{ delay: idx * 80 }"
            class="p-5 rounded-2xl border border-transparent hover:border-lime-200 hover:bg-lime-50/60 transition-colors"
          >
            <h3 class="text-[17px] font-bold text-ink-900">{{ pillar.title }}</h3>
            <p class="mt-2 text-[13.5px] leading-relaxed text-ink-500">
              {{ pillar.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Core Values -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 pb-16">
      <div v-reveal class="text-center mb-10">
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-ink-900">
          Our Core Values
        </h2>
        <p class="mt-2.5 text-[14px] text-ink-500 max-w-md mx-auto">
          The principles guiding every forest we protect and every community we partner with.
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <article
          v-for="(val, idx) in coreValues"
          :key="val.title"
          v-reveal="{ delay: idx * 90 }"
          class="nature-card rounded-3xl bg-lime-50/70 border border-lime-200/80 p-7"
        >
          <span class="w-11 h-11 rounded-2xl bg-forest-900 text-lime-300 flex items-center justify-center mb-4">
            <component :is="valueIcons[idx]" class="w-5 h-5" />
          </span>
          <h3 class="font-serif text-xl font-bold text-forest-900">{{ val.title }}</h3>
          <p class="mt-2 text-[13.5px] leading-relaxed text-ink-700">{{ val.description }}</p>
        </article>
      </div>
    </section>

    <!-- Our Conservation Journey Timeline -->
    <section class="bg-lime-50/60 py-16 md:py-20 mb-14">
      <div class="max-w-5xl mx-auto px-5 sm:px-8">
        <div v-reveal class="text-center mb-12">
          <span class="text-[12px] font-bold uppercase tracking-widest text-forest-700">Since 2018</span>
          <h2 class="mt-1 font-serif text-3xl sm:text-4xl font-bold text-ink-900">
            Our Conservation Journey
          </h2>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <article
            v-for="(step, idx) in impactMilestones"
            :key="step.year"
            v-reveal="{ delay: idx * 90 }"
            class="nature-card relative bg-white rounded-2xl border border-lime-200 p-6"
          >
            <span class="inline-flex items-center rounded-full bg-forest-900 text-lime-300 font-serif font-bold text-[13px] px-3.5 py-1">
              {{ step.year }}
            </span>
            <p class="mt-3 text-[12px] font-bold uppercase tracking-wider text-forest-700">{{ step.metric }}</p>
            <h3 class="mt-1 text-[16.5px] font-bold text-ink-900">{{ step.title }}</h3>
            <p class="mt-2 text-[13px] leading-relaxed text-ink-500">{{ step.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Meet our team -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 pb-10">
      <h2 v-reveal class="text-center font-serif text-3xl sm:text-4xl font-bold text-forest-900 mb-12">
        Meet our team
      </h2>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <article
          v-for="(member, idx) in teamMembers"
          :key="member.name"
          v-reveal="{ delay: idx * 90 }"
          class="nature-card bg-white rounded-2xl border border-ink-200/80 overflow-hidden group"
        >
          <div class="aspect-[4/4.6] overflow-hidden bg-ink-100">
            <img
              :src="member.image"
              :alt="member.name"
              class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              loading="lazy"
            />
          </div>
          <div class="p-4">
            <h3 class="text-[15.5px] font-bold text-ink-900">{{ member.name }}</h3>
            <p class="text-[12.5px] text-ink-400 mt-0.5">{{ member.role }}</p>
          </div>
        </article>
      </div>
    </section>

    <NatureGallery
      :photos="aboutNatureGallery"
      eyebrow="Inside Our Fieldwork"
      heading="Landscapes We Call Home"
      subheading="Real snapshots from our research stations, wildlife corridors, and community nurseries."
      layout="grid4"
      bg="white"
    />

    <PartnersStrip />

    <StayConnected />

    <VideoModal
      :open="videoOpen"
      title="Help Earth Breathe Again"
      subtitle="Inside our global reforestation corridors and community-led conservation projects."
      poster="/images/forest-canopy.png"
      @close="videoOpen = false"
    />
  </div>
</template>
