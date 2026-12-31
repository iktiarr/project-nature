<script setup lang="ts">
import { Search } from 'lucide-vue-next'
import { blogPosts, blogTopics, fieldGallery } from '~/data/site'

useHead({
  title: 'Blog — The Nature Guardians',
})

const categories = ['All', 'Articles', 'News', 'Resources'] as const
const activeCategory = ref<(typeof categories)[number]>('All')
const searchQuery = ref('')
const showAll = ref(false)

const newsletterEmail = ref('')
const subscribed = ref(false)

const featuredPost = computed(() => blogPosts.find(p => p.featured) || blogPosts[0])

const filteredPosts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return blogPosts.filter((post) => {
    if (post.slug === featuredPost.value?.slug && !q && activeCategory.value === 'All') {
      return false
    }
    const matchesCat = activeCategory.value === 'All' || post.category === activeCategory.value
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q)
    return matchesCat && matchesQuery
  })
})

const visiblePosts = computed(() =>
  showAll.value ? filteredPosts.value : filteredPosts.value.slice(0, 5),
)

const subscribeNewsletter = () => {
  if (!newsletterEmail.value.trim()) return
  subscribed.value = true
  newsletterEmail.value = ''
  setTimeout(() => {
    subscribed.value = false
  }, 4500)
}
</script>

<template>
  <div class="pb-16">
    <!-- Top 2-column hero -->
    <section class="relative nature-hero-glow overflow-hidden">
      <BotanicalBranch side="right" tone="soft" variant="fern" class="hidden lg:block absolute -right-12 top-0 w-44 opacity-60" />

      <div class="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-12">
        <div class="grid md:grid-cols-12 gap-8 md:gap-10 items-start">
          <!-- Left search + filters -->
          <div v-reveal="{ variant: 'left' }" class="md:col-span-6">
            <h1 class="font-serif text-4xl sm:text-[42px] font-bold text-ink-900">
              What’s New
            </h1>
            <p class="mt-3 text-[14px] leading-relaxed text-ink-500 max-w-md">
              Stories, field updates, and practical conservation guides from our teams protecting forests, wildlife, and oceans around the world.
            </p>

            <div class="mt-6 relative max-w-md">
              <Search class="w-4 h-4 text-ink-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                v-model="searchQuery"
                type="search"
                placeholder="Search"
                class="w-full rounded-xl border border-ink-200 bg-white pl-11 pr-4 py-2.5 text-[14px] text-ink-900 placeholder:text-ink-400 focus:border-forest-700 focus:outline-none transition-colors shadow-xs"
              />
            </div>

            <div class="mt-5 flex flex-wrap gap-2">
              <button
                v-for="cat in categories"
                :key="cat"
                type="button"
                class="rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-all duration-200 hover:-translate-y-0.5"
                :class="
                  activeCategory === cat
                    ? 'bg-forest-900 text-white shadow-xs'
                    : 'bg-ink-100 text-ink-700 hover:bg-lime-100 hover:text-forest-900'
                "
                @click="activeCategory = cat"
              >
                {{ cat }}
              </button>
            </div>
          </div>

          <!-- Right featured card -->
          <div v-reveal="{ variant: 'right' }" class="md:col-span-6">
            <NuxtLink
              v-if="featuredPost"
              :to="`/blog/${featuredPost.slug}`"
              class="nature-card group block bg-white rounded-2xl border border-ink-200/80 overflow-hidden"
            >
              <div class="aspect-[16/9.5] overflow-hidden bg-ink-100">
                <img
                  :src="featuredPost.image"
                  :alt="featuredPost.title"
                  class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
              <div class="p-5 sm:p-6">
                <h2 class="text-[19px] font-bold text-ink-900 group-hover:text-forest-900 transition-colors">
                  {{ featuredPost.title }}
                </h2>
                <div class="mt-4 flex items-center justify-between">
                  <span class="text-[12.5px] text-ink-400">{{ featuredPost.date }}</span>
                  <span class="rounded-full bg-ink-100 group-hover:bg-lime-300 text-ink-700 group-hover:text-forest-950 text-[12px] font-semibold px-4 py-1.5 transition-colors">
                    Read more
                  </span>
                </div>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter dark green banner -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 pt-6 pb-12">
      <div v-reveal="{ variant: 'scale' }" class="relative topo-bg-dark rounded-2xl sm:rounded-3xl px-7 sm:px-12 py-10 sm:py-12 overflow-hidden shadow-md">
        <FireflyMotes />
        <div class="relative z-10 grid md:grid-cols-12 gap-6 items-center">
          <h2 class="md:col-span-5 font-serif text-2xl sm:text-[32px] font-bold text-lime-300 leading-tight">
            Subscribe to our newsletter today!
          </h2>

          <div class="md:col-span-7">
            <form
              class="bg-white rounded-full p-1.5 pl-5 flex items-center gap-2 max-w-md md:ml-auto shadow-md"
              @submit.prevent="subscribeNewsletter"
            >
              <input
                v-model="newsletterEmail"
                type="email"
                required
                placeholder="Your email"
                class="flex-1 min-w-0 bg-transparent text-[14px] text-ink-900 placeholder:text-ink-400 focus:outline-none"
              />
              <button
                type="submit"
                class="btn-nature rounded-full bg-lime-400 hover:bg-lime-300 text-forest-950 text-[13px] font-semibold px-6 py-2 shrink-0"
              >
                Submit
              </button>
            </form>
            <p v-if="subscribed" class="mt-2.5 text-[13px] text-lime-200 md:text-right">
              You’re subscribed! Welcome to Nature News.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stacked horizontal blog list -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8">
      <div v-if="visiblePosts.length" class="space-y-5">
        <NuxtLink
          v-for="(post, idx) in visiblePosts"
          :key="post.slug"
          v-reveal="{ delay: idx * 60 }"
          :to="`/blog/${post.slug}`"
          class="nature-card group flex flex-col sm:flex-row bg-white rounded-2xl border border-ink-200/80 overflow-hidden"
        >
          <div class="sm:w-[38%] aspect-[16/10] sm:aspect-auto overflow-hidden bg-ink-100 shrink-0">
            <img
              :src="post.image"
              :alt="post.title"
              class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              loading="lazy"
            />
          </div>
          <div class="p-6 flex flex-col justify-between flex-1">
            <div>
              <h3 class="text-[18px] sm:text-[19px] font-bold text-ink-900 leading-snug group-hover:text-forest-900 transition-colors">
                {{ post.title }}
              </h3>
              <p class="mt-2 text-[13.5px] leading-relaxed text-ink-500 line-clamp-2">
                {{ post.excerpt }}
              </p>
            </div>
            <div class="mt-5 flex items-center justify-between">
              <span class="text-[12.5px] text-ink-400">{{ post.date }}</span>
              <span class="rounded-full bg-ink-100 group-hover:bg-lime-300 text-ink-700 group-hover:text-forest-950 text-[12px] font-semibold px-4 py-1.5 transition-colors">
                Read more
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>

      <div v-else class="text-center py-14 rounded-2xl border border-dashed border-ink-200 text-ink-500">
        No articles matched your search. Try clearing the filter.
      </div>

      <div v-if="filteredPosts.length > 5 && !showAll" class="mt-12 text-center">
        <button
          type="button"
          class="btn-nature inline-flex items-center justify-center rounded-full border border-forest-900/70 text-forest-900 hover:bg-lime-100 text-[13.5px] font-semibold px-9 py-2.5"
          @click="showAll = true"
        >
          View more
        </button>
      </div>
    </section>

    <!-- Popular Topics visual grid -->
    <section class="max-w-5xl mx-auto px-5 sm:px-8 pt-16 pb-8">
      <div v-reveal class="text-center mb-10">
        <h2 class="font-serif text-3xl font-bold text-ink-900">Explore by Topic</h2>
        <p class="mt-2 text-[14px] text-ink-500">Jump straight into the stories and field guides that interest you most.</p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <button
          v-for="(topic, idx) in blogTopics"
          :key="topic.label"
          v-reveal="{ delay: idx * 75 }"
          type="button"
          class="relative h-36 rounded-2xl overflow-hidden group text-left shadow-sm"
          @click="activeCategory = topic.name as (typeof categories)[number]; searchQuery = ''"
        >
          <img :src="topic.image" :alt="topic.label" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/35 to-transparent" />
          <div class="absolute bottom-4 left-4 right-4 text-white">
            <p class="text-[11px] font-semibold text-lime-300">{{ topic.count }}</p>
            <p class="font-serif text-[17px] font-bold leading-tight">{{ topic.label }}</p>
          </div>
        </button>
      </div>
    </section>

    <!-- Field Photo Dispatch Gallery (8 real photos with lightbox) -->
    <NatureGallery
      :photos="fieldGallery"
      eyebrow="Photo Dispatches"
      heading="Snapshots from the Field"
      subheading="Click any photo to view full size with keyboard or arrow navigation."
      layout="grid4"
      bg="lime"
    />
  </div>
</template>
