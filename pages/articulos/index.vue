<script setup lang="ts">
import { ref, computed } from 'vue'
import { useArticles } from '~/composables/useArticles'
import { useI18n } from '~/composables/useI18n'
import { useAppSchema } from '~/composables/useAppSchema'
import SectionHeader from '~/components/ui/SectionHeader.vue'
import ArticleCard from '~/components/articles/ArticleCard.vue'
import ArticleFilters from '~/components/articles/ArticleFilters.vue'
import SpraySplatter from '~/components/graffiti/SpraySplatter.vue'

const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string) || 'https://juanmiguelruiz.lat'

const { articles } = useArticles()
const { t, locale } = useI18n()
const { getCollectionPageSchema, getPersonSchema, getBreadcrumbSchema, createSchemaGraph } = useAppSchema()

const searchQuery = ref('')
const selectedTag = ref('ALL')

const allTags = computed(() => {
  const set = new Set<string>()
  articles.forEach(a => a.tags.forEach(tag => set.add(tag)))
  return Array.from(set)
})

const filteredArticles = computed(() => {
  return articles.filter(article => {
    const matchesTag = selectedTag.value === 'ALL' || article.tags.includes(selectedTag.value)
    if (!matchesTag) return false

    const q = searchQuery.value.trim().toLowerCase()
    if (!q) return true

    const title = (locale.value === 'en' ? article.titleEn : article.title).toLowerCase()
    const desc = (locale.value === 'en' ? article.descriptionEn : article.description).toLowerCase()
    const tags = article.tags.join(' ').toLowerCase()
    const keywords = article.keywords.join(' ').toLowerCase()

    return title.includes(q) || desc.includes(q) || tags.includes(q) || keywords.includes(q)
  })
})

useSeoMeta({
  title: computed(() => t('seo.articles.title')),
  description: computed(() => t('seo.articles.description')),
  keywords: computed(() => t('seo.articles.keywords')),
  ogTitle: computed(() => t('seo.articles.ogTitle')),
  ogDescription: computed(() => t('seo.articles.ogDescription')),
  ogUrl: `${siteUrl}/articulos`,
  ogType: 'website',
  ogImage: `${siteUrl}/icons/pwa-512x512.png`,
  twitterCard: 'summary_large_image'
})

useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/articulos` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() => JSON.stringify(
        createSchemaGraph([
          getCollectionPageSchema(siteUrl, {
            name: (t('seo.articles.title') as string),
            description: (t('seo.articles.description') as string),
            path: '/articulos'
          }),
          getPersonSchema(siteUrl, t),
          getBreadcrumbSchema(siteUrl, [
            { name: (t('nav.links.home') as string) || 'Inicio', path: '/' },
            { name: (t('nav.links.articles') as string) || 'Artículos', path: '/articulos' }
          ], '/articulos')
        ])
      ))
    }
  ]
})
</script>

<template>
  <UContainer as="section" class="relative space-y-10 py-14 sm:py-20">
    <SpraySplatter class="absolute -top-6 -right-4" size="lg" :opacity="0.08" />

    <div class="relative z-10 space-y-6">
      <SectionHeader
        :overline="t('articles.sectionTitle')"
        :lead="t('articles.headline')"
        :accent="t('articles.headlineAccent')"
      >
        <p class="text-base sm:text-lg max-w-3xl leading-relaxed" style="color: var(--color-text-secondary)">
          {{ t('articles.subtitle') }}
        </p>
      </SectionHeader>

      <ArticleFilters
        v-model:search-query="searchQuery"
        v-model:selected-tag="selectedTag"
        :all-tags="allTags"
      />
    </div>

    <div
      v-if="filteredArticles.length > 0"
      class="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
    >
      <ArticleCard
        v-for="(article, idx) in filteredArticles"
        :key="article.slug"
        :article="article"
        :index="idx"
      />
    </div>

    <div
      v-else
      class="relative z-10 border-sketchy animate-fade-in-up space-y-4 py-16 text-center"
      style="background: var(--color-surface-card)"
    >
      <p class="font-mono text-sm uppercase tracking-widest" style="color: var(--color-text-secondary)">
        {{ t('articles.emptySearch') }}
      </p>
      <button
        type="button"
        class="tag-sticker cursor-pointer"
        @click="searchQuery = ''; selectedTag = 'ALL'"
      >
        {{ t('articles.clearFilters') }}
      </button>
    </div>
  </UContainer>
</template>
