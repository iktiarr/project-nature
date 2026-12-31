<script setup lang="ts">
import { X, Play } from 'lucide-vue-next'

const props = defineProps<{
  open: boolean
  title: string
  subtitle?: string
  poster: string
}>()

const emit = defineEmits<{
  close: []
}>()

const playing = ref(false)

watch(() => props.open, (isOpen) => {
  if (!isOpen) playing.value = false
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/75 backdrop-blur-sm"
        @click.self="emit('close')"
      >
        <div class="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl">
          <button
            type="button"
            aria-label="Close video preview"
            class="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-ink-900 flex items-center justify-center shadow"
            @click="emit('close')"
          >
            <X class="w-5 h-5" />
          </button>

          <div class="relative aspect-video bg-forest-950 overflow-hidden">
            <img
              :src="poster"
              :alt="title"
              class="w-full h-full object-cover"
              :class="playing ? 'scale-105 transition-transform duration-[6000ms] opacity-70' : 'opacity-90'"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/20 to-transparent" />

            <div class="absolute inset-0 flex flex-col items-center justify-center text-center px-6 text-white">
              <template v-if="!playing">
                <button
                  type="button"
                  class="w-16 h-16 rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 flex items-center justify-center shadow-lg transition-transform hover:scale-105"
                  @click="playing = true"
                >
                  <Play class="w-6 h-6 ml-0.5 fill-current" />
                </button>
                <h3 class="mt-5 font-serif text-2xl sm:text-3xl font-bold">{{ title }}</h3>
                <p v-if="subtitle" class="mt-2 text-sm text-white/85 max-w-md">{{ subtitle }}</p>
              </template>
              <template v-else>
                <span class="inline-flex items-center gap-2 rounded-full bg-lime-400/20 border border-lime-300/40 px-4 py-1 text-xs font-semibold text-lime-200 mb-3">
                  <span class="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                  Field Story Preview Playing
                </span>
                <h3 class="font-serif text-2xl sm:text-3xl font-bold">{{ title }}</h3>
                <p class="mt-2 text-sm text-white/85 max-w-lg">
                  {{ subtitle || 'Exploring frontline conservation projects led by communities protecting Earth’s most vital ecosystems.' }}
                </p>
                <div class="mt-6 w-full max-w-md h-1.5 rounded-full bg-white/25 overflow-hidden">
                  <div class="h-full bg-lime-400 rounded-full animate-[pulse_2s_ease-in-out_infinite] w-2/3" />
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
