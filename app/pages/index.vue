<script setup lang="ts">
import { ChevronRight, ChevronLeft, Play, Leaf, Trees, Globe2, Sprout, HeartHandshake, Compass, ArrowRight, ShieldCheck } from 'lucide-vue-next'
import { projects, blogPosts, aboutPillars, focusThemes, howItWorksSteps, ecoRegions, homeNatureGallery, type ProjectItem } from '~/data/site'
import { useDonations } from '~/composables/useDonations'

const { campaigns } = useDonations()

const activeRegionId = ref(ecoRegions[0]!.id)
const activeRegion = computed(() => ecoRegions.find(r => r.id === activeRegionId.value) || ecoRegions[0]!)

const featuredProjects = computed(() => projects.slice(0, 3))
const featuredPost = computed(() => blogPosts[0])
const secondaryPosts = computed(() => blogPosts.slice(1, 4))

const impactStats = [
  { icon: Trees, target: 128400, suffix: '+', label: 'Trees Planted' },
  { icon: Globe2, target: 70, suffix: '+', label: 'Countries Active' },
  { icon: Sprout, target: 42000, suffix: ' ha', label: 'Habitats Protected' },
  { icon: HeartHandshake, target: 24500, suffix: '+', label: 'Active Guardians' },
]

// Interactive gentle parallax across hero photo strip
const parallaxX = ref(0)
const parallaxY = ref(0)
const handleHeroMove = (e: MouseEvent) => {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const nx = (e.clientX - rect.left) / rect.width - 0.5
  const ny = (e.clientY - rect.top) / rect.height - 0.5
  parallaxX.value = nx * 14
  parallaxY.value = ny * 10
}
const resetHeroMove = () => {
  parallaxX.value = 0
  parallaxY.value = 0
}

// Video modal
const modalOpen = ref(false)
const modalTitle = ref('')
const modalSubtitle = ref('')
const modalPoster = ref('/images/forest-canopy.png')

const openThemeVideo = (label: string, caption: string, poster: string) => {
  modalTitle.value = label
  modalSubtitle.value = caption
  modalPoster.value = poster
  modalOpen.value = true
}

// Volunteer modal
const joinProject = ref<ProjectItem | null>(null)
const joinEmail = ref('')
const joinSubmitted = ref(false)

const openJoin = (project: ProjectItem) => {
  joinProject.value = project
  joinSubmitted.value = false
  joinEmail.value = ''
}

const submitJoin = () => {
  if (!joinEmail.value.trim()) return
  joinSubmitted.value = true
}

// Donation carousel scroll
const carouselRef = ref<HTMLElement | null>(null)
const scrollCarousel = (dir: 1 | -1) => {
  if (!carouselRef.value) return
  carouselRef.value.scrollBy({ left: dir * 420, behavior: 'smooth' })
}
</script>

<template>
  <div>
    <!-- Hero with sunlit canopy atmosphere, floating leaves, and botanical silhouettes -->
    <section
      class="relative nature-hero-glow pt-14 sm:pt-20 pb-10 text-center overflow-hidden"
      @mousemove="handleHeroMove"
      @mouseleave="resetHeroMove"
    >
      <FloatingLeaves tone="light" :count="7" />

      <BotanicalBranch
        side="left"
        tone="forest"
        variant="branch"
        class="hidden md:block absolute -left-10 top-6 w-44 lg:w-56 opacity-75"
      />
      <BotanicalBranch
        side="right"
        tone="forest"
        variant="fern"
        class="hidden md:block absolute -right-10 top-8 w-44 lg:w-56 opacity-75"
      />

      <div class="relative z-10 max-w-3xl mx-auto px-5 sm:px-8">
        <div
          v-reveal="{ variant: 'down' }"
          class="inline-flex items-center gap-2 rounded-full bg-lime-100/90 border border-lime-300/70 px-4 py-1.5 text-[12px] font-semibold text-forest-900 mb-5 shadow-xs"
        >
          <Leaf class="w-3.5 h-3.5 text-forest-700" />
          Restoring Earth’s Living Ecosystems
        </div>

        <h1
          v-reveal="{ delay: 80 }"
          class="font-serif text-4xl sm:text-5xl md:text-[54px] font-bold text-ink-900 leading-[1.1]"
        >
          Save More of Nature’s Treasures
        </h1>
        <p
          v-reveal="{ delay: 160 }"
          class="mt-4 text-[14.5px] sm:text-[15.5px] text-ink-500 max-w-md mx-auto leading-relaxed"
        >
          The food we eat, the water we drink, the air we breathe — it all comes from nature.
        </p>

        <div
          v-reveal="{ delay: 240 }"
          class="mt-7 flex flex-wrap items-center justify-center gap-3.5"
        >
          <NuxtLink
            to="/programs"
            class="btn-nature inline-flex items-center justify-center rounded-full border border-forest-900 bg-white/80 backdrop-blur-xs text-forest-900 hover:bg-lime-100 text-[13.5px] font-semibold px-9 py-2.5"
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
      </div>

      <!-- Asymmetric 7-photo masonry wave strip with gentle mouse parallax & breathing hover -->
      <div class="relative z-10 mt-10 sm:-mt-6 max-w-[1440px] mx-auto px-3 sm:px-5">
        <div
          class="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 items-end transition-transform duration-500 ease-out"
          :style="{ transform: `translate3d(${parallaxX * 0.45}px, ${parallaxY * 0.35}px, 0)` }"
        >
          <!-- Column 1: stacked planting + sunrise ocean -->
          <div class="space-y-3 sm:space-y-4">
            <div v-reveal="{ delay: 80, variant: 'up' }" class="aspect-[4/4.3] rounded-2xl overflow-hidden shadow-md group">
              <img src="/images/hero-planting.png" alt="Planting green sapling" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div v-reveal="{ delay: 180, variant: 'up' }" class="aspect-[4/2.4] rounded-2xl overflow-hidden shadow-md hidden sm:block group">
              <img src="/images/hero-sky-hand.png" alt="Calm ocean shoreline at sunrise" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          </div>

          <!-- Column 2: glowing leaf -->
          <div v-reveal="{ delay: 140, variant: 'up' }" class="sm:pb-0 animate-float-slow">
            <div class="aspect-[3/4.2] rounded-2xl overflow-hidden shadow-md group">
              <img src="/images/hero-leaf.png" alt="Green leaf in sunlight" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          </div>

          <!-- Column 3: wind turbines (lower center) -->
          <div v-reveal="{ delay: 200, variant: 'scale' }" class="col-span-2 sm:col-span-1">
            <div class="aspect-[16/10] sm:aspect-[4/3.1] rounded-2xl overflow-hidden shadow-md group">
              <img src="/images/hero-turbines.png" alt="Wind turbines at sunset" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          </div>

          <!-- Column 4: sunlit forest -->
          <div v-reveal="{ delay: 160, variant: 'up' }" class="animate-float-slow-alt">
            <div class="aspect-[3/4.2] rounded-2xl overflow-hidden shadow-md group">
              <img src="/images/hero-birch.png" alt="Sunlit green woodland" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          </div>

          <!-- Column 5: stacked wetland + botanical leaf -->
          <div class="space-y-3 sm:space-y-4">
            <div v-reveal="{ delay: 120, variant: 'up' }" class="aspect-[4/2.4] rounded-2xl overflow-hidden shadow-md hidden sm:block group">
              <img src="/images/hero-wetland.png" alt="Winding forest road" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div v-reveal="{ delay: 220, variant: 'up' }" class="aspect-[4/4.3] rounded-2xl overflow-hidden shadow-md group">
              <img src="/images/hero-mushroom.png" alt="Fresh green botanical leaf" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Animated Nature Impact Stats Bar -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 pt-6 pb-4">
      <div
        v-reveal="{ variant: 'scale' }"
        class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 rounded-3xl bg-white border border-lime-200/80 p-6 sm:p-7"
        style="box-shadow: var(--shadow-card)"
      >
        <div
          v-for="(stat, idx) in impactStats"
          :key="stat.label"
          v-reveal="{ delay: idx * 80 }"
          class="flex flex-col items-center text-center group"
        >
          <span class="w-11 h-11 rounded-2xl bg-lime-100 text-forest-900 flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <component :is="stat.icon" class="w-5 h-5" />
          </span>
          <span class="font-serif text-2xl sm:text-[28px] font-bold text-forest-900 leading-none">
            <AnimatedCounter :target="stat.target" :suffix="stat.suffix" />
          </span>
          <span class="mt-1.5 text-[12.5px] font-medium text-ink-500">{{ stat.label }}</span>
        </div>
      </div>
    </section>

    <!-- About us soft lime card -->
    <section class="relative max-w-5xl mx-auto px-5 sm:px-8 py-14 md:py-20">
      <div
        v-reveal="{ variant: 'up' }"
        class="relative topo-bg-light rounded-3xl p-7 sm:p-10 md:p-12 shadow-sm overflow-hidden"
      >
        <BotanicalBranch
          side="right"
          tone="forest"
          variant="fern"
          class="hidden lg:block absolute -right-10 -bottom-10 w-44 opacity-50"
        />

        <div class="relative z-10 grid md:grid-cols-12 gap-8 md:gap-10 items-center">
          <div class="md:col-span-5">
            <h2 class="font-serif text-3xl sm:text-[34px] font-bold text-forest-900">
              About us
            </h2>
            <p class="mt-3 text-[13.5px] leading-relaxed text-ink-700">
              Our mission is to conserve nature and reduce the most pressing threats to the diversity of life on Earth.
            </p>

            <div class="mt-6 divide-y divide-forest-900/12 border-t border-b border-forest-900/12">
              <NuxtLink
                v-for="pillar in aboutPillars"
                :key="pillar.id"
                :to="`/about#${pillar.id}`"
                class="flex items-center justify-between py-3.5 text-[14px] font-semibold text-ink-900 hover:text-forest-900 transition-all hover:pl-1.5 group"
              >
                <span>{{ pillar.title }}</span>
                <ChevronRight class="w-4 h-4 text-ink-700 group-hover:translate-x-1.5 group-hover:text-forest-900 transition-transform" />
              </NuxtLink>
            </div>
          </div>

          <div class="md:col-span-7 space-y-3.5">
            <button
              v-for="(theme, idx) in focusThemes"
              :key="theme.id"
              v-reveal="{ delay: idx * 90, variant: 'right' }"
              type="button"
              class="relative w-full h-24 sm:h-[108px] rounded-2xl overflow-hidden group text-left shadow-sm ring-0 hover:ring-2 hover:ring-lime-400 transition-all duration-300"
              @click="openThemeVideo(theme.label, theme.caption, theme.videoPoster)"
            >
              <img
                :src="theme.image"
                :alt="theme.label"
                class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-r from-ink-900/50 via-ink-900/25 to-ink-900/40 group-hover:from-forest-950/60 transition-colors" />
              <div class="absolute inset-0 flex flex-col items-center justify-center px-14 text-center">
                <span class="font-serif text-2xl sm:text-[26px] font-bold text-white tracking-wide drop-shadow transition-transform duration-300 group-hover:-translate-y-1">
                  {{ theme.label }}
                </span>
                <span class="text-[11.5px] text-lime-200 max-w-xs opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hidden sm:block">
                  {{ theme.caption }}
                </span>
              </div>
              <span class="play-ripple absolute right-4 bottom-4 w-9 h-9 rounded-full bg-ink-900/80 group-hover:bg-lime-400 text-white group-hover:text-forest-950 flex items-center justify-center transition-colors">
                <Play class="w-3.5 h-3.5 ml-0.5 fill-current" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Take a look at our projects -->
    <section class="relative max-w-6xl mx-auto px-5 sm:px-8 py-10 md:py-16">
      <div v-reveal class="text-center mb-10">
        <span class="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-forest-700 mb-2">
          <Sprout class="w-4 h-4" />
          Field Initiatives
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-ink-900">
          Take a look at our projects
        </h2>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProjectCard
          v-for="(project, idx) in featuredProjects"
          :key="project.id"
          v-reveal="{ delay: idx * 100 }"
          :project="project"
          @join="openJoin"
        />
      </div>

      <div v-reveal="{ delay: 180 }" class="mt-10 text-center">
        <NuxtLink
          to="/programs"
          class="btn-nature inline-flex items-center justify-center rounded-full border border-forest-900/70 text-forest-900 hover:bg-lime-100 text-[13.5px] font-semibold px-9 py-2.5"
        >
          Explore more
        </NuxtLink>
      </div>
    </section>

    <!-- Where We Protect: Interactive Eco-Region Switcher -->
    <section class="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-16">
      <div v-reveal class="text-center mb-10">
        <span class="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-forest-700 mb-2">
          <Compass class="w-4 h-4" />
          Global Priority Regions
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-ink-900">
          Where We Protect Nature
        </h2>
        <p class="mt-3 text-[14px] text-ink-500 max-w-lg mx-auto">
          From deep rainforest canopies to living coral reefs, explore our four priority biomes worldwide.
        </p>
      </div>

      <div v-reveal="{ variant: 'scale' }" class="rounded-3xl border border-ink-200/80 bg-white overflow-hidden" style="box-shadow: var(--shadow-card)">
        <!-- Tabs -->
        <div class="flex flex-wrap gap-2 p-4 sm:p-5 bg-lime-50/70 border-b border-lime-200/70">
          <button
            v-for="region in ecoRegions"
            :key="region.id"
            type="button"
            class="rounded-full px-5 py-2 text-[13px] font-semibold transition-all duration-200"
            :class="
              activeRegionId === region.id
                ? 'bg-forest-900 text-white shadow-sm'
                : 'bg-white text-ink-700 hover:bg-lime-100 hover:text-forest-900'
            "
            @click="activeRegionId = region.id"
          >
            {{ region.name }}
          </button>
        </div>

        <!-- Active biome content -->
        <Transition
          mode="out-in"
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-150"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <div :key="activeRegion.id" class="grid md:grid-cols-12 items-stretch">
            <div class="md:col-span-6 aspect-[16/10] md:aspect-auto overflow-hidden bg-ink-100">
              <img
                :src="activeRegion.image"
                :alt="activeRegion.name"
                class="w-full h-full object-cover min-h-[260px]"
              />
            </div>
            <div class="md:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <p class="text-[12px] font-bold uppercase tracking-widest text-forest-700">
                  {{ activeRegion.region }}
                </p>
                <h3 class="mt-1 font-serif text-2xl sm:text-3xl font-bold text-ink-900">
                  {{ activeRegion.name }}
                </h3>
                <p class="mt-3 text-[14.5px] leading-relaxed text-ink-600">
                  {{ activeRegion.summary }}
                </p>

                <div class="mt-6 grid sm:grid-cols-2 gap-3.5">
                  <div class="rounded-2xl bg-lime-50 border border-lime-200/80 p-4">
                    <p class="text-[11px] font-bold uppercase tracking-wider text-ink-400">Impact</p>
                    <p class="mt-1 text-[14.5px] font-bold text-forest-900">{{ activeRegion.stat }}</p>
                  </div>
                  <div class="rounded-2xl bg-lime-50 border border-lime-200/80 p-4">
                    <p class="text-[11px] font-bold uppercase tracking-wider text-ink-400">Key Species</p>
                    <p class="mt-1 text-[13.5px] font-semibold text-ink-900">{{ activeRegion.species }}</p>
                  </div>
                </div>
              </div>

              <div class="mt-7">
                <NuxtLink
                  :to="activeRegion.to"
                  class="btn-nature inline-flex items-center gap-2 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-[13.5px] font-semibold px-7 py-2.5"
                >
                  Support this region
                  <ArrowRight class="w-4 h-4" />
                </NuxtLink>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </section>

    <!-- How You Can Make a Difference (3-step journey) -->
    <section class="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-16">
      <div v-reveal class="text-center mb-12">
        <span class="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-forest-700 mb-2">
          <ShieldCheck class="w-4 h-4" />
          Simple &amp; Transparent
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-ink-900">
          How You Can Make a Difference
        </h2>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <article
          v-for="(item, idx) in howItWorksSteps"
          :key="item.step"
          v-reveal="{ delay: idx * 100 }"
          class="nature-card relative rounded-3xl bg-white border border-ink-200/80 p-7 flex flex-col justify-between"
        >
          <div>
            <span class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-forest-900 text-lime-300 font-serif font-bold text-lg shadow-sm">
              {{ item.step }}
            </span>
            <h3 class="mt-5 font-serif text-xl font-bold text-ink-900">{{ item.title }}</h3>
            <p class="mt-2.5 text-[13.5px] leading-relaxed text-ink-500">
              {{ item.description }}
            </p>
          </div>
          <NuxtLink
            :to="item.to"
            class="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-forest-900 hover:text-forest-700 group"
          >
            {{ item.cta }}
            <ArrowRight class="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </NuxtLink>
        </article>
      </div>
    </section>

    <!-- Organic wave + Join Us Dark Green Carousel Band + Organic wave bottom -->
    <div class="mt-10">
      <OrganicWave top-color="#ffffff" bottom-color="#054f37" accent-color="rgba(184, 232, 88, 0.35)" />
      <section class="relative topo-bg-dark py-14 md:py-20 overflow-hidden">
        <FireflyMotes />
        <FloatingLeaves tone="dark" :count="5" />

        <div class="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <h2 v-reveal class="text-center font-serif text-3xl sm:text-4xl font-bold text-white mb-10">
            Join Us: Together for a Better Future
          </h2>

          <div class="relative">
            <!-- Prev button -->
            <button
              type="button"
              aria-label="Previous campaigns"
              class="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 items-center justify-center shadow-lg transition-all hover:scale-110 active:scale-95"
              @click="scrollCarousel(-1)"
            >
              <ChevronLeft class="w-5 h-5 stroke-[2.5]" />
            </button>

            <!-- Track -->
            <div
              ref="carouselRef"
              class="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
            >
              <div
                v-for="(campaign, idx) in campaigns"
                :key="campaign.slug"
                v-reveal="{ delay: idx * 90 }"
                class="snap-start shrink-0 w-[86%] sm:w-[46%] lg:w-[41%]"
              >
                <DonationCard :campaign="campaign" />
              </div>
            </div>

            <!-- Next button -->
            <button
              type="button"
              aria-label="Next campaigns"
              class="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 items-center justify-center shadow-lg transition-all hover:scale-110 active:scale-95"
              @click="scrollCarousel(1)"
            >
              <ChevronRight class="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </section>
      <OrganicWave top-color="#ffffff" bottom-color="#054f37" accent-color="rgba(184, 232, 88, 0.35)" flip />
    </div>

    <!-- What's New bento grid -->
    <section class="relative max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-20">
      <div v-reveal class="text-center mb-10">
        <span class="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-forest-700 mb-2">
          <Leaf class="w-4 h-4" />
          Field Journal
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-ink-900">
          What’s New
        </h2>
      </div>

      <div class="grid lg:grid-cols-12 gap-6 items-stretch">
        <!-- Featured left card -->
        <NuxtLink
          v-if="featuredPost"
          v-reveal="{ variant: 'left' }"
          :to="`/blog/${featuredPost.slug}`"
          class="nature-card lg:col-span-6 group flex flex-col bg-white rounded-2xl border border-ink-200/80 overflow-hidden"
        >
          <div class="aspect-[4/3] overflow-hidden bg-ink-100">
            <img
              :src="featuredPost.image"
              :alt="featuredPost.title"
              class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              loading="lazy"
            />
          </div>
          <div class="p-6 flex flex-col flex-1 justify-between">
            <h3 class="text-[20px] font-bold text-ink-900 group-hover:text-forest-900 transition-colors">
              {{ featuredPost.title }}
            </h3>
            <div class="mt-5 flex items-center justify-between">
              <span class="text-[12.5px] text-ink-400">{{ featuredPost.date }}</span>
              <span class="rounded-full bg-ink-100 group-hover:bg-lime-300 text-ink-700 group-hover:text-forest-950 text-[12px] font-semibold px-4 py-1.5 transition-colors">
                Read more
              </span>
            </div>
          </div>
        </NuxtLink>

        <!-- Stacked right cards -->
        <div class="lg:col-span-6 flex flex-col gap-5 justify-between">
          <NuxtLink
            v-for="(post, idx) in secondaryPosts"
            :key="post.slug"
            v-reveal="{ delay: idx * 90, variant: 'right' }"
            :to="`/blog/${post.slug}`"
            class="nature-card group flex flex-col sm:flex-row bg-white rounded-2xl border border-ink-200/80 overflow-hidden flex-1"
          >
            <div class="sm:w-[44%] aspect-[16/10] sm:aspect-auto overflow-hidden bg-ink-100 shrink-0">
              <img
                :src="post.image"
                :alt="post.title"
                class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />
            </div>
            <div class="p-5 flex flex-col justify-between flex-1">
              <h3 class="text-[16px] font-bold text-ink-900 leading-snug group-hover:text-forest-900 transition-colors">
                {{ post.title }}
              </h3>
              <div class="mt-4 flex items-center justify-between gap-2">
                <span class="text-[12px] text-ink-400">{{ post.date }}</span>
                <span class="rounded-full bg-ink-100 group-hover:bg-lime-300 text-ink-700 group-hover:text-forest-950 text-[12px] font-semibold px-4 py-1.5 transition-colors shrink-0">
                  Read more
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <NatureGallery
      :photos="homeNatureGallery"
      eyebrow="Wild Earth Showcase"
      heading="Beauty Worth Protecting"
      subheading="Click any photograph to inspect the real forests, wildlife, and oceans our guardians safeguard every day."
      layout="bento"
      bg="white"
    />

    <TestimonialsSection />

    <PartnersStrip />

    <StayConnected />

    <VideoModal
      :open="modalOpen"
      :title="modalTitle"
      :subtitle="modalSubtitle"
      :poster="modalPoster"
      @close="modalOpen = false"
    />

    <!-- Volunteer join modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="joinProject"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/60 backdrop-blur-xs"
          @click.self="joinProject = null"
        >
          <div class="w-full max-w-md bg-white rounded-3xl p-7 shadow-2xl">
            <template v-if="!joinSubmitted">
              <p class="text-xs font-semibold uppercase tracking-wider text-forest-700">Volunteer Signup</p>
              <h3 class="mt-1 font-serif text-2xl font-bold text-ink-900">{{ joinProject.title }}</h3>
              <p class="mt-2 text-[13.5px] text-ink-500">
                Location: {{ joinProject.location }} · {{ joinProject.volunteers }} active volunteers
              </p>
              <form class="mt-5 space-y-3" @submit.prevent="submitJoin">
                <input
                  v-model="joinEmail"
                  type="email"
                  required
                  placeholder="Enter your email to join"
                  class="w-full rounded-xl border border-ink-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                />
                <div class="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    class="rounded-full px-5 py-2 text-sm font-medium text-ink-500 hover:bg-ink-100"
                    @click="joinProject = null"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    class="btn-nature rounded-full bg-forest-900 hover:bg-forest-800 text-white text-sm font-semibold px-6 py-2"
                  >
                    Confirm
                  </button>
                </div>
              </form>
            </template>
            <template v-else>
              <h3 class="font-serif text-2xl font-bold text-forest-900">You’re on the list!</h3>
              <p class="mt-2 text-sm text-ink-500">
                We’ve sent orientation details for <strong>{{ joinProject.title }}</strong> to your inbox.
              </p>
              <button
                type="button"
                class="btn-nature mt-6 w-full rounded-full bg-forest-900 text-white text-sm font-semibold py-2.5"
                @click="joinProject = null"
              >
                Done
              </button>
            </template>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
