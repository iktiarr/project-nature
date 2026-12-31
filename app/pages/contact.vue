<script setup lang="ts">
import { Send, Mail, Phone, Clock, MapPin, Newspaper, HeartHandshake, Users, ArrowRight } from 'lucide-vue-next'
import { regionalOffices, contactNatureGallery } from '~/data/site'

useHead({
  title: 'Contact us — The Nature Guardians',
})

const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: '',
})
const sent = ref(false)

const submitContact = () => {
  if (!form.name.trim() || !form.email.trim()) return
  sent.value = true
  form.name = ''
  form.email = ''
  form.phone = ''
  form.message = ''
  setTimeout(() => {
    sent.value = false
  }, 5000)
}
</script>

<template>
  <div>
    <!-- Hero split -->
    <section class="relative nature-hero-glow overflow-hidden py-14 sm:py-20">
      <BotanicalBranch side="left" tone="soft" variant="branch" class="hidden lg:block absolute -left-12 bottom-0 w-44 opacity-65" />
      <BotanicalBranch side="right" tone="soft" variant="fern" class="hidden lg:block absolute -right-12 top-6 w-44 opacity-60" />

      <div class="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        <div class="grid md:grid-cols-12 gap-10 md:gap-12 items-start">
          <!-- Left form -->
          <div v-reveal="{ variant: 'left' }" class="md:col-span-6">
            <p class="text-[13.5px] font-medium text-forest-700">Contact us</p>
            <h1 class="mt-1 font-serif text-4xl sm:text-[42px] font-bold text-ink-900 leading-tight">
              Get in touch today
            </h1>

            <form class="mt-7 space-y-4 max-w-md" @submit.prevent="submitContact">
              <input
                v-model="form.name"
                type="text"
                required
                placeholder="Your name"
                class="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-[14px] text-ink-900 placeholder:text-ink-400 focus:border-forest-700 focus:outline-none transition-colors"
              />
              <input
                v-model="form.email"
                type="email"
                required
                placeholder="Your email"
                class="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-[14px] text-ink-900 placeholder:text-ink-400 focus:border-forest-700 focus:outline-none transition-colors"
              />
              <input
                v-model="form.phone"
                type="tel"
                placeholder="Your phone number"
                class="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-[14px] text-ink-900 placeholder:text-ink-400 focus:border-forest-700 focus:outline-none transition-colors"
              />
              <textarea
                v-model="form.message"
                rows="4"
                placeholder="Your message"
                class="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-[14px] text-ink-900 placeholder:text-ink-400 focus:border-forest-700 focus:outline-none resize-none transition-colors"
              />

              <div class="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  class="btn-nature inline-flex items-center justify-center rounded-full bg-forest-900 hover:bg-forest-800 text-white text-[13.5px] font-semibold px-9 py-2.5 shadow-xs"
                >
                  Send message
                </button>
                <span v-if="sent" class="text-[13.5px] font-semibold text-forest-800">
                  Message sent! We’ll reply shortly.
                </span>
              </div>
            </form>
          </div>

          <!-- Right contact info card -->
          <div v-reveal="{ variant: 'right' }" class="md:col-span-6">
            <div class="nature-card rounded-3xl bg-white border border-ink-200/80 overflow-hidden group">
              <div class="aspect-[16/9.5] overflow-hidden bg-ink-100">
                <img
                  src="/images/contact-team.png"
                  alt="The Nature Guardians team collaborating"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div class="p-7 sm:p-8 space-y-5 text-[14.5px] text-ink-700">
                <div class="flex items-center gap-4">
                  <span class="w-9 h-9 rounded-full bg-lime-100 text-forest-900 flex items-center justify-center shrink-0">
                    <Send class="w-4 h-4" />
                  </span>
                  <span>1777 West Street, Indianapolis, IN 46225</span>
                </div>
                <a
                  href="mailto:thenatureguardians@gmail.com"
                  class="flex items-center gap-4 hover:text-forest-900 transition-colors"
                >
                  <span class="w-9 h-9 rounded-full bg-lime-100 text-forest-900 flex items-center justify-center shrink-0">
                    <Mail class="w-4 h-4" />
                  </span>
                  <span>thenatureguardians@gmail.com</span>
                </a>
                <a
                  href="tel:+19722546073"
                  class="flex items-center gap-4 hover:text-forest-900 transition-colors"
                >
                  <span class="w-9 h-9 rounded-full bg-lime-100 text-forest-900 flex items-center justify-center shrink-0">
                    <Phone class="w-4 h-4" />
                  </span>
                  <span>(972) 254-6073</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Direct Contact Channels -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-12">
      <div class="grid md:grid-cols-3 gap-6">
        <article v-reveal="{ delay: 0 }" class="nature-card rounded-2xl bg-lime-50/70 border border-lime-200/80 p-6">
          <span class="w-10 h-10 rounded-xl bg-forest-900 text-lime-300 flex items-center justify-center mb-4">
            <Users class="w-5 h-5" />
          </span>
          <h3 class="text-[16.5px] font-bold text-ink-900">Volunteer Support</h3>
          <p class="mt-1.5 text-[13px] text-ink-600">Questions about joining local tree plantings or coastal sweeps.</p>
          <p class="mt-3 text-[13px] font-bold text-forest-900">volunteers@thenatureguardians.org</p>
        </article>
        <article v-reveal="{ delay: 80 }" class="nature-card rounded-2xl bg-lime-50/70 border border-lime-200/80 p-6">
          <span class="w-10 h-10 rounded-xl bg-forest-900 text-lime-300 flex items-center justify-center mb-4">
            <HeartHandshake class="w-5 h-5" />
          </span>
          <h3 class="text-[16.5px] font-bold text-ink-900">Partnerships &amp; Grants</h3>
          <p class="mt-1.5 text-[13px] text-ink-600">Collaborate with us on corporate matching or regional grants.</p>
          <p class="mt-3 text-[13px] font-bold text-forest-900">partners@thenatureguardians.org</p>
        </article>
        <article v-reveal="{ delay: 160 }" class="nature-card rounded-2xl bg-lime-50/70 border border-lime-200/80 p-6">
          <span class="w-10 h-10 rounded-xl bg-forest-900 text-lime-300 flex items-center justify-center mb-4">
            <Newspaper class="w-5 h-5" />
          </span>
          <h3 class="text-[16.5px] font-bold text-ink-900">Media &amp; Press</h3>
          <p class="mt-1.5 text-[13px] text-ink-600">Request interviews, high-res field assets, or annual audit reports.</p>
          <p class="mt-3 text-[13px] font-bold text-forest-900">press@thenatureguardians.org</p>
        </article>
      </div>
    </section>

    <!-- Our Regional Field Hubs -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 py-10 md:py-14">
      <div v-reveal class="text-center mb-10">
        <h2 class="font-serif text-3xl sm:text-4xl font-bold text-ink-900">Our Regional Field Hubs</h2>
        <p class="mt-2.5 text-[14px] text-ink-500 max-w-md mx-auto">
          Connecting global supporters with hands-on teams across three continents.
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <article
          v-for="(hub, idx) in regionalOffices"
          :key="hub.city"
          v-reveal="{ delay: idx * 90 }"
          class="nature-card bg-white rounded-2xl border border-ink-200/80 overflow-hidden group"
        >
          <div class="aspect-[16/10] overflow-hidden bg-ink-100">
            <img :src="hub.image" :alt="hub.city" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
          </div>
          <div class="p-5">
            <p class="text-[11px] font-bold uppercase tracking-wider text-forest-700">{{ hub.label }}</p>
            <h3 class="mt-1 font-serif text-lg font-bold text-ink-900">{{ hub.city }}</h3>
            <div class="mt-3 space-y-1.5 text-[12.5px] text-ink-500">
              <p class="flex items-center gap-2"><MapPin class="w-3.5 h-3.5 text-forest-700 shrink-0" /> {{ hub.address }}</p>
              <p class="flex items-center gap-2"><Clock class="w-3.5 h-3.5 text-forest-700 shrink-0" /> {{ hub.hours }}</p>
            </div>
          </div>
        </article>
      </div>
    </section>

    <NatureGallery
      :photos="contactNatureGallery"
      eyebrow="Around Our Hubs"
      heading="Nature Near Our Stations"
      subheading="Explore the valleys, highlands, and shores where our regional teams work every day."
      layout="grid4"
      bg="lime"
    />

    <FaqAccordion />

    <!-- Community CTA banner -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 pb-16">
      <div v-reveal="{ variant: 'scale' }" class="relative topo-bg-dark rounded-3xl p-8 sm:p-12 text-center overflow-hidden">
        <FireflyMotes />
        <div class="relative z-10 max-w-xl mx-auto">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold text-white">
            Ready to protect nature together?
          </h2>
          <p class="mt-3 text-[14px] text-lime-200/90">
            Explore active volunteer initiatives or directly support a critical habitat today.
          </p>
          <div class="mt-6 flex flex-wrap justify-center gap-3.5">
            <NuxtLink
              to="/programs"
              class="btn-nature inline-flex items-center gap-2 rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 font-semibold text-[13.5px] px-7 py-2.5"
            >
              Explore Programs
              <ArrowRight class="w-4 h-4" />
            </NuxtLink>
            <NuxtLink
              to="/donate"
              class="btn-nature inline-flex items-center justify-center rounded-full border border-white/60 text-white hover:bg-white/10 font-semibold text-[13.5px] px-7 py-2.5"
            >
              Make a Donation
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
