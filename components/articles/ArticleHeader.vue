<script setup lang="ts">
import { computed } from 'vue'
import type { Article } from '~/composables/useArticles'

const props = defineProps<{
  article: Article
}>()

const { locale, t } = useI18n()

const displayTitle = computed(() => {
  return locale.value === 'en' ? props.article.titleEn : props.article.title
})

const displayDescription = computed(() => {
  return locale.value === 'en' ? props.article.descriptionEn : props.article.description
})

const displayReadTime = computed(() => {
  return locale.value === 'en' ? props.article.readTimeEn : props.article.readTime
})

const formattedDate = computed(() => {
  if (!props.article.date) return ''
  const dateObj = new Date(props.article.date + 'T12:00:00Z')
  return dateObj.toLocaleDateString(locale.value === 'en' ? 'en-US' : 'es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})
</script>

<template>
  <header class="space-y-6 max-w-4xl mx-auto">
    <!-- Back to Articles -->
    <div class="flex items-center justify-between">
      <NuxtLink
        to="/articulos"
        class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all duration-200 border"
        style="color: var(--color-text-secondary); border-color: var(--color-border); background: var(--color-surface-card)"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        <span>{{ t('articles.backToArticles') }}</span>
      </NuxtLink>

      <div class="flex items-center gap-2 text-xs font-semibold" style="color: var(--color-text-secondary)">
        <svg class="w-3.5 h-3.5 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span>{{ displayReadTime }}</span>
      </div>
    </div>

    <!-- Tags & Date row -->
    <div class="flex flex-wrap items-center gap-3 pt-2">
      <span
        v-for="tag in article.tags"
        :key="tag"
        class="tag-sticker font-bold uppercase text-[0.7rem] tracking-wider"
        :style="{ background: article.accentColor || 'var(--color-accent)', color: '#0f172a' }"
      >
        {{ tag }}
      </span>
      <span class="text-xs font-medium opacity-60" style="color: var(--color-text-secondary)">
        {{ t('articles.publishedOn') }} {{ formattedDate }}
      </span>
    </div>

    <!-- Title & Lead -->
    <div class="space-y-4">
      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight" style="color: var(--color-text-primary)">
        {{ displayTitle }}
      </h1>
      <p class="text-lg sm:text-xl leading-relaxed opacity-90 font-medium" style="color: var(--color-text-secondary)">
        {{ displayDescription }}
      </p>
    </div>

    <!-- Canonical Authorship Banner -->
    <div
      class="p-4 rounded-xl border flex items-center justify-between gap-4 flex-wrap text-xs"
      style="background: var(--color-surface-card); border-color: var(--color-border-accent)"
    >
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white shadow-sm" style="background: var(--color-accent)">
          JM
        </div>
        <div>
          <p class="font-bold text-sm" style="color: var(--color-text-primary)">Juan Miguel Ruiz</p>
          <p class="opacity-70 text-[0.75rem]" style="color: var(--color-text-secondary)">{{ t('articles.originalAuthor') }}</p>
        </div>
      </div>
      <span class="text-[0.7rem] px-2.5 py-1 rounded-md font-mono border" style="border-color: var(--color-border); color: var(--color-text-secondary)">
        Canonical: juanmiguelruiz.lat/articulos/{{ article.slug }}
      </span>
    </div>
  </header>
</template>
