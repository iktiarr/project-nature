<script setup lang="ts">
import { Leaf } from 'lucide-vue-next'

const email = ref('')
const message = ref('')
const submitted = ref(false)

const handleSubmit = () => {
  if (!email.value.trim()) return
  submitted.value = true
  email.value = ''
  message.value = ''
  setTimeout(() => {
    submitted.value = false
  }, 4500)
}
</script>

<template>
  <section class="max-w-5xl mx-auto px-5 sm:px-8 py-14 md:py-20">
    <div
      v-reveal="{ variant: 'scale' }"
      class="relative bg-lime-50 border border-lime-200/70 rounded-3xl p-7 sm:p-10 md:p-12 overflow-visible"
    >
      <BotanicalBranch
        side="left"
        tone="soft"
        variant="branch"
        class="hidden lg:block absolute -left-16 -bottom-10 w-44 opacity-55"
      />

      <div class="grid md:grid-cols-12 gap-8 md:gap-6 items-center">
        <!-- Form -->
        <div class="md:col-span-6 relative z-10">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-lime-300/60 px-3 py-1 text-[11.5px] font-semibold text-forest-800 mb-3">
            <Leaf class="w-3.5 h-3.5 text-forest-700" />
            Join the movement
          </span>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold text-forest-900">
            Stay Connected
          </h2>
          <p class="mt-3 text-[13.5px] leading-relaxed text-ink-700 max-w-sm">
            Join us and give your help in the efforts to protect our green forests today so the Earth may keep breathing.
          </p>

          <form class="mt-6 space-y-3.5 max-w-md" @submit.prevent="handleSubmit">
            <input
              v-model="email"
              type="email"
              required
              placeholder="Your email"
              class="w-full rounded-lg border border-ink-200 bg-white px-4 py-2.5 text-[13.5px] text-ink-900 placeholder:text-ink-400 focus:border-forest-700 focus:outline-none transition-colors"
            />
            <textarea
              v-model="message"
              rows="3"
              placeholder="Your message"
              class="w-full rounded-lg border border-ink-200 bg-white px-4 py-2.5 text-[13.5px] text-ink-900 placeholder:text-ink-400 focus:border-forest-700 focus:outline-none resize-none transition-colors"
            />

            <div class="flex items-center gap-4 pt-1">
              <button
                type="submit"
                class="btn-nature inline-flex items-center justify-center rounded-full bg-forest-900 hover:bg-forest-800 text-white text-[13px] font-semibold px-9 py-2.5 shadow-xs"
              >
                Submit
              </button>
              <Transition
                enter-active-class="transition duration-300 ease-out"
                enter-from-class="opacity-0 translate-x-2"
                enter-to-class="opacity-100 translate-x-0"
                leave-active-class="transition duration-200"
                leave-from-class="opacity-100"
                leave-to-class="opacity-0"
              >
                <span v-if="submitted" class="text-[13px] font-semibold text-forest-800">
                  Thank you for connecting!
                </span>
              </Transition>
            </div>
          </form>
        </div>

        <!-- Collage matching mockup with subtle float animations -->
        <div class="md:col-span-6 relative min-h-[260px] sm:min-h-[300px] flex items-center justify-center">
          <!-- Decorative accent blocks -->
          <div class="hidden sm:flex absolute left-[28%] top-[10%] w-9 h-9 rounded-lg bg-forest-900 items-center justify-center animate-float-slow shadow-sm">
            <div class="w-4 h-4 rounded-sm bg-lime-400" />
          </div>
          <div class="hidden sm:flex absolute right-0 top-[42%] w-8 h-8 rounded-lg bg-lime-300 items-center justify-center animate-float-slow-alt shadow-sm">
            <div class="w-4 h-4 rounded-sm bg-white/80" />
          </div>
          <div class="hidden sm:flex absolute left-[20%] bottom-[6%] w-16 h-8 rounded-lg bg-forest-900 items-center justify-end pr-2 animate-float-slow shadow-sm">
            <div class="w-6 h-5 rounded-sm bg-lime-400" />
          </div>

          <div class="grid grid-cols-12 gap-3 w-full max-w-md md:-mr-8 items-center">
            <div class="col-span-5 pt-10 animate-float-slow-alt">
              <div class="aspect-square rounded-2xl overflow-hidden shadow-md border-4 border-white group">
                <img
                  src="/images/beach-cleanup-team.png"
                  alt="Volunteers cleaning shoreline"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
            </div>
            <div class="col-span-7 space-y-3 md:-mt-14">
              <div class="aspect-[4/4.2] w-4/5 rounded-2xl overflow-hidden shadow-md border-4 border-white animate-float-slow group">
                <img
                  src="/images/sea-turtle-underwater.png"
                  alt="Sea turtle swimming through clear ocean water"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div class="aspect-[16/9.5] w-full rounded-2xl overflow-hidden shadow-md border-4 border-white group">
                <img
                  src="/images/hands-soil.png"
                  alt="Planting seedlings in soil"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
