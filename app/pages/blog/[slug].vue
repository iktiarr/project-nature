<script setup lang="ts">
import { ArrowLeft, Calendar, Clock, User } from 'lucide-vue-next'
import { blogPosts } from '~/data/site'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const post = computed(() => blogPosts.find(p => p.slug === slug.value) || blogPosts[0])

useHead(() => ({
  title: `${post.value.title} — Blog | The Nature Guardians`,
}))

const relatedPosts = computed(() =>
  blogPosts.filter(p => p.slug !== post.value.slug).slice(0, 3),
)
</script>

<template>
  <div>
    <article class="max-w-4xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-16">
      <NuxtLink
        to="/blog"
        class="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-forest-900 hover:text-forest-700 mb-6"
      >
        <ArrowLeft class="w-4 h-4" />
        Back to Blog
      </NuxtLink>

      <div class="inline-block rounded-full bg-lime-100 text-forest-900 text-[12px] font-semibold px-3.5 py-1 mb-4">
        {{ post.category }}
      </div>

      <h1 class="font-serif text-3xl sm:text-5xl font-bold text-ink-900 leading-tight">
        {{ post.title }}
      </h1>

      <div class="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink-500">
        <span class="inline-flex items-center gap-1.5">
          <User class="w-4 h-4 text-forest-700" />
          {{ post.author }}
        </span>
        <span class="inline-flex items-center gap-1.5">
          <Calendar class="w-4 h-4 text-forest-700" />
          {{ post.date }}
        </span>
        <span class="inline-flex items-center gap-1.5">
          <Clock class="w-4 h-4 text-forest-700" />
          {{ post.readTime }}
        </span>
      </div>

      <div class="mt-8 rounded-3xl overflow-hidden shadow-lg aspect-[16/9] bg-ink-100">
        <img :src="post.image" :alt="post.title" class="w-full h-full object-cover" />
      </div>

      <div class="mt-10 space-y-5 text-[16px] leading-[1.8] text-ink-700">
        <p class="font-medium text-ink-900 text-[17.5px]">{{ post.excerpt }}</p>
        <p v-for="(paragraph, i) in post.content" :key="i">{{ paragraph }}</p>
      </div>
    </article>

    <section class="bg-lime-50 py-14">
      <div class="max-w-5xl mx-auto px-5 sm:px-8">
        <h2 class="font-serif text-2xl sm:text-3xl font-bold text-ink-900 mb-8">
          More from Nature News
        </h2>
        <div class="grid sm:grid-cols-3 gap-6">
          <NuxtLink
            v-for="item in relatedPosts"
            :key="item.slug"
            :to="`/blog/${item.slug}`"
            class="group bg-white rounded-2xl border border-ink-200/80 overflow-hidden shadow-xs hover:-translate-y-1 transition-transform"
          >
            <div class="aspect-[16/10] overflow-hidden bg-ink-100">
              <img :src="item.image" :alt="item.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div class="p-4">
              <p class="text-[11.5px] font-semibold text-forest-700">{{ item.category }}</p>
              <h3 class="mt-1 text-[15px] font-bold text-ink-900 leading-snug line-clamp-2">{{ item.title }}</h3>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <StayConnected />
  </div>
</template>
