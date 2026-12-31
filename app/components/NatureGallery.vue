<script setup lang="ts">
import { X, ChevronLeft, ChevronRight, Expand, Camera } from 'lucide-vue-next'

export interface GalleryPhoto {
  image: string
  title: string
  location: string
  tag?: string
}

const props = withDefaults(
  defineProps<{
    photos: GalleryPhoto[]
    heading?: string
    subheading?: string
    eyebrow?: string
    layout?: 'bento' | 'grid4' | 'grid3'
    bg?: 'white' | 'lime'
  }>(),
  {
    heading: 'Beauty Worth Protecting',
    subheading: 'Real moments captured from the forests, coastlines, and wildlife sanctuaries our community helps keep alive.',
    eyebrow: 'Living Planet Gallery',
    layout: 'bento',
    bg: 'white',
  },
)

const activeIndex = ref<number | null>(null)
const activePhoto = computed(() =>
  activeIndex.value !== null ? props.photos[activeIndex.value] || null : null,
)

const open = (idx: number) => {
  activeIndex.value = idx
}
const close = () => {
  activeIndex.value = null
}
const step = (dir: 1 | -1) => {
  if (activeIndex.value === null) return
  const len = props.photos.length
  activeIndex.value = (activeIndex.value + dir + len) % len
}

const onKeydown = (e: KeyboardEvent) => {
  if (activeIndex.value === null) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <section
    class="relative py-14 md:py-20 overflow-hidden"
    :class="bg === 'lime' ? 'bg-lime-50/75' : 'bg-white'"
  >
    <div class="max-w-6xl mx-auto px-5 sm:px-8">
      <div v-reveal class="text-center mb-10">
        <span class="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-forest-700 mb-2">
          <Camera class="w-4 h-4" />
          {{ eyebrow }}
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-ink-900">
          {{ heading }}
        </h2>
        <p v-if="subheading" class="mt-3 text-[14px] text-ink-500 max-w-xl mx-auto">
          {{ subheading }}
        </p>
      </div>

      <!-- Bento 8-photo magazine mosaic -->
      <div v-if="layout === 'bento'" class="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
        <button
          v-for="(photo, idx) in photos"
          :key="photo.image + idx"
          v-reveal="{ delay: (idx % 4) * 70 }"
          type="button"
          class="group relative rounded-2xl overflow-hidden bg-ink-100 text-left shadow-sm focus:outline-none"
          :class="
            idx === 0 || idx === 5
              ? 'col-span-2 aspect-[16/9]'
              : 'aspect-[4/3]'
          "
          @click="open(idx)"
        >
          <img
            :src="photo.image"
            :alt="photo.title"
            class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
          <span class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/85 text-forest-900 flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow">
            <Expand class="w-3.5 h-3.5" />
          </span>
          <div class="absolute bottom-3 left-3.5 right-3.5 text-white">
            <span v-if="photo.tag" class="inline-block rounded-full bg-lime-400/90 text-forest-950 text-[10px] font-bold px-2.5 py-0.5 mb-1">
              {{ photo.tag }}
            </span>
            <p class="font-serif text-[14px] sm:text-[15px] font-bold leading-snug drop-shadow-xs">
              {{ photo.title }}
            </p>
            <p class="text-[11.5px] text-lime-200/90">{{ photo.location }}</p>
          </div>
        </button>
      </div>

      <!-- Clean 4-column or 3-column grid -->
      <div
        v-else
        class="grid gap-4 sm:gap-5"
        :class="layout === 'grid3' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'"
      >
        <button
          v-for="(photo, idx) in photos"
          :key="photo.image + idx"
          v-reveal="{ delay: (idx % 4) * 70 }"
          type="button"
          class="nature-card group relative rounded-2xl overflow-hidden bg-ink-100 text-left aspect-[4/3] focus:outline-none"
          @click="open(idx)"
        >
          <img
            :src="photo.image"
            :alt="photo.title"
            class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/15 to-transparent" />
          <span class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/85 text-forest-900 flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow">
            <Expand class="w-3.5 h-3.5" />
          </span>
          <div class="absolute bottom-3 left-3.5 right-3.5 text-white">
            <span v-if="photo.tag" class="inline-block rounded-full bg-lime-400/90 text-forest-950 text-[10px] font-bold px-2.5 py-0.5 mb-1">
              {{ photo.tag }}
            </span>
            <p class="font-serif text-[14.5px] font-bold leading-snug">{{ photo.title }}</p>
            <p class="text-[11.5px] text-lime-200/90">{{ photo.location }}</p>
          </div>
        </button>
      </div>
    </div>

    <!-- Interactive Lightbox Modal -->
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
          v-if="activePhoto"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-ink-900/90 backdrop-blur-sm"
          @click.self="close"
        >
          <button
            type="button"
            aria-label="Close photo"
            class="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            @click="close"
          >
            <X class="w-5 h-5" />
          </button>

          <button
            v-if="photos.length > 1"
            type="button"
            aria-label="Previous photo"
            class="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 flex items-center justify-center shadow-lg transition-transform hover:scale-105"
            @click="step(-1)"
          >
            <ChevronLeft class="w-5 h-5 stroke-[2.5]" />
          </button>

          <div class="relative max-w-5xl w-full rounded-3xl overflow-hidden bg-forest-950 shadow-2xl">
            <img
              :src="activePhoto.image"
              :alt="activePhoto.title"
              class="w-full max-h-[72vh] object-contain mx-auto bg-black/40"
            />
            <div class="px-6 py-4 bg-forest-950 text-white flex flex-wrap items-center justify-between gap-2">
              <div>
                <p class="font-serif text-lg font-bold">{{ activePhoto.title }}</p>
                <p class="text-[13px] text-lime-200">{{ activePhoto.location }}</p>
              </div>
              <span class="text-[12px] text-white/65">
                {{ (activeIndex ?? 0) + 1 }} / {{ photos.length }}
              </span>
            </div>
          </div>

          <button
            v-if="photos.length > 1"
            type="button"
            aria-label="Next photo"
            class="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 flex items-center justify-center shadow-lg transition-transform hover:scale-105"
            @click="step(1)"
          >
            <ChevronRight class="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
