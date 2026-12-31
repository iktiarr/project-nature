<script setup lang="ts">
import { Share2, Check, MapPin } from 'lucide-vue-next'
import type { ProjectItem } from '~/data/site'

const props = defineProps<{
  project: ProjectItem
}>()

const emit = defineEmits<{
  join: [project: ProjectItem]
}>()

const copied = ref(false)

const handleShare = async () => {
  const shareUrl = `${window.location.origin}/programs#${props.project.id}`
  try {
    await navigator.clipboard.writeText(shareUrl)
  } catch {
    // fallback ignored
  }
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1800)
}
</script>

<template>
  <article
    :id="project.id"
    class="nature-card group flex flex-col bg-white rounded-2xl border border-ink-200/80 overflow-hidden"
  >
    <div class="relative aspect-[16/10] overflow-hidden bg-ink-100">
      <img
        :src="project.image"
        :alt="project.title"
        class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-forest-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <span class="absolute top-3 left-3 inline-flex items-center rounded-full bg-white/90 backdrop-blur-sm text-forest-900 text-[11px] font-bold px-3 py-1 shadow-xs">
        {{ project.category }}
      </span>
      <span class="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-forest-950/70 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        <MapPin class="w-3 h-3 text-lime-300" />
        {{ project.location }}
      </span>
    </div>

    <div class="flex flex-col flex-1 p-5 sm:p-6">
      <h3 class="text-[17px] font-bold leading-snug text-ink-900 group-hover:text-forest-900 transition-colors">
        {{ project.title }}
      </h3>
      <p class="mt-2 text-[13px] leading-relaxed text-ink-500 flex-1">
        {{ project.shortDescription }}
      </p>

      <div class="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          class="btn-nature inline-flex items-center justify-center rounded-full bg-forest-900 hover:bg-forest-800 text-white text-[12.5px] font-semibold px-6 py-2"
          @click="emit('join', project)"
        >
          Join us
        </button>

        <button
          type="button"
          class="w-9 h-9 rounded-full flex items-center justify-center text-ink-400 hover:text-forest-900 hover:bg-lime-100 transition-all duration-200 hover:scale-110 active:scale-95"
          :aria-label="`Share ${project.title}`"
          :title="copied ? 'Link copied!' : 'Share project'"
          @click="handleShare"
        >
          <Check v-if="copied" class="w-4 h-4 text-forest-700" />
          <Share2 v-else class="w-4 h-4" />
        </button>
      </div>
    </div>
  </article>
</template>
