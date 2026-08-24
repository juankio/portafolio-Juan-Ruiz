<script setup lang="ts">
import { inject, ref, computed } from 'vue'
import type { Article } from '~/composables/useArticles'
import GlowCard from '~/components/ui/GlowCard.vue'

const props = defineProps<{
  article: Article
  index?: number
}>()

const isLight = inject('isLight', ref(false))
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
    month: 'short',
    day: 'numeric'
  })
})

const mainTag = computed(() => props.article.tags[0] || 'Tech')
const accentColor = computed(() => props.article.accentColor || 'var(--color-accent)')
</script>

<template>
  <GlowCard
    card-class="article-card flex flex-col justify-between h-full group"
    body-padding="p-6 sm:p-7"
    rounded="rounded-2xl"
    :delay="(index || 0) * 80"
  >
    <div class="space-y-4 flex-1">
      <!-- Header row: Main Tag sticker & Read Time -->
      <div class="flex items-center justify-between gap-3 flex-wrap">
        <span
          class="tag-sticker font-bold uppercase tracking-wider text-xs shadow-sm"
          :style="{ background: accentColor, color: '#0f172a' }"
        >
          {{ mainTag }}
        </span>
        <div class="flex items-center gap-2 text-xs font-semibold" style="color: var(--color-text-secondary)">
          <svg class="w-3.5 h-3.5 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>{{ displayReadTime }}</span>
        </div>
      </div>

      <!-- Title -->
      <h3 class="text-xl font-bold leading-snug group-hover:text-[var(--color-accent)] transition-colors duration-200">
        <NuxtLink :to="`/articulos/${article.slug}`" class="focus:outline-none focus:underline">
          {{ displayTitle }}
        </NuxtLink>
      </h3>

      <!-- Description -->
      <p class="text-sm leading-relaxed line-clamp-3" style="color: var(--color-text-secondary)">
        {{ displayDescription }}
      </p>
    </div>

    <!-- Footer row: Date, secondary tags, and Read link -->
    <div class="pt-6 mt-4 border-t flex items-center justify-between gap-3 flex-wrap" style="border-color: var(--color-border)">
      <div class="flex items-center gap-2 text-xs" style="color: var(--color-text-secondary)">
        <svg class="w-3.5 h-3.5 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <span>{{ formattedDate }}</span>
      </div>

      <NuxtLink
        :to="`/articulos/${article.slug}`"
        class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 group-hover:translate-x-1"
        :style="{ color: accentColor }"
      >
        <span>{{ t('articles.readArticle') }}</span>
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </NuxtLink>
    </div>
  </GlowCard>
</template>

<style scoped>
.article-card {
  transition: transform 0.25s var(--ease-spring), box-shadow 0.25s ease, border-color 0.25s ease;
}

.article-card:hover {
  border-color: var(--color-border-accent);
  box-shadow: var(--shadow-glow);
}
</style>
