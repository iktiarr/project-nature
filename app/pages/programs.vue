<script setup lang="ts">
import { MapPin, Calendar, Users, ArrowRight } from 'lucide-vue-next'
import { projects, upcomingEvents, programsNatureGallery, type ProjectItem } from '~/data/site'

const categories = ['All', 'Forests', 'Ocean', 'Wildlife', 'Community'] as const
const activeCategory = ref<(typeof categories)[number]>('All')

const filteredProjects = computed(() =>
  activeCategory.value === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory.value),
)

const joinEvent = (evt: (typeof upcomingEvents)[number]) => {
  openJoin({
    id: evt.id,
    title: evt.title,
    shortDescription: `${evt.month} ${evt.day} · ${evt.location}`,
    image: '/images/forest-canopy.png',
    category: evt.category as ProjectItem['category'],
    location: evt.location,
    volunteers: evt.spotsLeft,
  })
}

useHead({
  title: 'Programs — The Nature Guardians',
})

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
</script>

<template>
  <div>
    <!-- Dark green photo-tinted banner with slow Ken Burns + fireflies + wave bottom -->
    <section class="relative overflow-hidden bg-forest-900 py-20 sm:py-24 text-center">
      <img
        src="/images/hands-banner.png"
        alt=""
        aria-hidden="true"
        class="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity animate-ken-burns"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-forest-900/75 via-forest-900/80 to-forest-900/95" />
      <FireflyMotes />
      <FloatingLeaves tone="dark" :count="5" />

      <div class="relative z-10 max-w-4xl mx-auto px-5 sm:px-8">
        <h1 v-reveal class="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
          Projects for a Sustainable Future
        </h1>
        <p v-reveal="{ delay: 120 }" class="mt-4 text-[14.5px] text-lime-200/90 max-w-xl mx-auto">
          Hands-on conservation programs restoring forests, oceans, and wildlife habitats with local communities.
        </p>
      </div>
    </section>
    <OrganicWave top-color="#ffffff" bottom-color="#054f37" accent-color="rgba(184, 232, 88, 0.3)" flip />

    <!-- 3x2 Projects grid with category filter -->
    <section class="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-20">
      <div v-reveal class="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="rounded-full px-5 py-2 text-[13px] font-semibold transition-all duration-200 hover:-translate-y-0.5"
          :class="
            activeCategory === cat
              ? 'bg-forest-900 text-white shadow-sm'
              : 'bg-ink-100 text-ink-700 hover:bg-lime-100 hover:text-forest-900'
          "
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        <ProjectCard
          v-for="(project, idx) in filteredProjects"
          :key="project.id"
          v-reveal="{ delay: idx * 75 }"
          :project="project"
          @join="openJoin"
        />
      </div>
    </section>

    <!-- How Volunteering Works -->
    <section class="bg-lime-50/70 py-14 md:py-16">
      <div class="max-w-5xl mx-auto px-5 sm:px-8">
        <div v-reveal class="text-center mb-10">
          <h2 class="font-serif text-3xl font-bold text-ink-900">How Volunteering Works</h2>
          <p class="mt-2 text-[14px] text-ink-500">Three easy steps to join our field teams.</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div v-reveal="{ delay: 0 }" class="bg-white rounded-2xl border border-lime-200 p-6">
            <span class="font-serif text-2xl font-bold text-forest-700">01</span>
            <h3 class="mt-2 text-[16.5px] font-bold text-ink-900">Pick a Program</h3>
            <p class="mt-1.5 text-[13.5px] text-ink-500">Choose a restoration, marine rescue, or citizen science team near you.</p>
          </div>
          <div v-reveal="{ delay: 90 }" class="bg-white rounded-2xl border border-lime-200 p-6">
            <span class="font-serif text-2xl font-bold text-forest-700">02</span>
            <h3 class="mt-2 text-[16.5px] font-bold text-ink-900">Brief Orientation</h3>
            <p class="mt-1.5 text-[13.5px] text-ink-500">Receive safety guidelines, equipment checklist, and event meeting coordinates.</p>
          </div>
          <div v-reveal="{ delay: 180 }" class="bg-white rounded-2xl border border-lime-200 p-6">
            <span class="font-serif text-2xl font-bold text-forest-700">03</span>
            <h3 class="mt-2 text-[16.5px] font-bold text-ink-900">Make Real Impact</h3>
            <p class="mt-1.5 text-[13.5px] text-ink-500">Work side by side with local stewards and log your verified conservation hours.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Upcoming Field Events -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 py-16 md:py-20">
      <div v-reveal class="text-center mb-12">
        <span class="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-forest-700 mb-2">
          <Calendar class="w-4 h-4" />
          Field Calendar
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-ink-900">
          Upcoming Volunteer Events
        </h2>
      </div>

      <div class="space-y-4">
        <article
          v-for="(evt, idx) in upcomingEvents"
          :key="evt.id"
          v-reveal="{ delay: idx * 70 }"
          class="nature-card flex flex-col sm:flex-row sm:items-center justify-between gap-5 bg-white rounded-2xl border border-ink-200/80 p-5 sm:p-6"
        >
          <div class="flex items-center gap-5">
            <div class="w-16 h-16 rounded-2xl bg-forest-900 text-white flex flex-col items-center justify-center shrink-0">
              <span class="font-serif text-xl font-bold leading-none">{{ evt.day }}</span>
              <span class="text-[10.5px] font-bold tracking-wider text-lime-300 mt-1">{{ evt.month }}</span>
            </div>
            <div>
              <span class="inline-block rounded-full bg-lime-100 text-forest-900 text-[11px] font-bold px-2.5 py-0.5 mb-1">
                {{ evt.category }}
              </span>
              <h3 class="text-[17px] font-bold text-ink-900">{{ evt.title }}</h3>
              <div class="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-ink-500">
                <span class="inline-flex items-center gap-1"><MapPin class="w-3.5 h-3.5 text-forest-700" /> {{ evt.location }}</span>
                <span class="inline-flex items-center gap-1"><Users class="w-3.5 h-3.5 text-forest-700" /> {{ evt.spotsLeft }} spots left</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            class="btn-nature inline-flex items-center justify-center gap-2 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-[13px] font-semibold px-6 py-2.5 shrink-0"
            @click="joinEvent(evt)"
          >
            Reserve Spot
            <ArrowRight class="w-4 h-4" />
          </button>
        </article>
      </div>
    </section>

    <NatureGallery
      :photos="programsNatureGallery"
      eyebrow="In the Field"
      heading="Moments From Our Programs"
      subheading="Explore real restoration sites, diving checks, and thriving biodiversity zones across our network."
      layout="grid3"
      bg="white"
    />

    <TestimonialsSection
      heading="Volunteer Stories"
      subheading="Hear from everyday people turning weekends into lasting habitat protection."
    />

    <FaqAccordion />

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
              <p class="text-xs font-semibold uppercase tracking-wider text-forest-700">Join Program</p>
              <h3 class="mt-1 font-serif text-2xl font-bold text-ink-900">{{ joinProject.title }}</h3>
              <p class="mt-2 text-[13.5px] text-ink-500">
                {{ joinProject.location }} · {{ joinProject.volunteers }} volunteers active
              </p>
              <form class="mt-5 space-y-3" @submit.prevent="submitJoin">
                <input
                  v-model="joinEmail"
                  type="email"
                  required
                  placeholder="Your email address"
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
                    Sign up
                  </button>
                </div>
              </form>
            </template>
            <template v-else>
              <h3 class="font-serif text-2xl font-bold text-forest-900">Welcome aboard!</h3>
              <p class="mt-2 text-sm text-ink-500">
                Thanks for joining <strong>{{ joinProject.title }}</strong>. We’ll reach out with upcoming field dates soon.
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
