<script setup lang="ts">
import { inject, ref, computed } from 'vue'
import type { Article } from '~/composables/useArticles'
import PaintDrip from '~/components/graffiti/PaintDrip.vue'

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

const stickerRotations = ['-2deg', '1.5deg', '-1deg', '2.5deg', '-2.5deg', '3deg']
const stickerRotate = computed(() => stickerRotations[(props.index || 0) % stickerRotations.length])
</script>

<template>
  <div class="h-full animate-fade-in-up" :style="{ animationDelay: `${(index || 0) * 0.07}s` }">
    <article
      class="article-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7"
      :style="{ '--card-accent': accentColor }"
    >
      <PaintDrip :color="accentColor" class="absolute right-6 top-0 rotate-2 opacity-20" />

      <div class="relative flex flex-1 flex-col space-y-4">
        <div class="flex items-start justify-between gap-3">
          <span
            class="card-sticker tag-sticker text-xs font-bold uppercase tracking-wider"
            :style="{ background: accentColor, color: '#0f172a', '--sticker-rotate': stickerRotate }"
          >
            {{ mainTag }}
          </span>
          <span
            class="pt-1 font-mono text-[0.65rem] font-semibold uppercase tracking-widest"
            style="color: var(--color-text-secondary)"
          >
            {{ displayReadTime }}
          </span>
        </div>

        <h3
          class="card-title text-xl font-bold leading-snug transition-all duration-200"
          :class="isLight ? 'text-slate-700' : 'text-white'"
        >
          <NuxtLink :to="`/articulos/${article.slug}`" class="focus:outline-none focus:underline">
            {{ displayTitle }}
          </NuxtLink>
        </h3>

        <p class="text-sm leading-relaxed line-clamp-3" style="color: var(--color-text-secondary)">
          {{ displayDescription }}
        </p>
      </div>

      <div
        class="relative mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-5"
        style="border-color: var(--color-border)"
      >
        <span
          class="font-mono text-[0.65rem] uppercase tracking-widest"
          style="color: var(--color-text-secondary)"
        >
          {{ formattedDate }}
        </span>

        <NuxtLink
          :to="`/articulos/${article.slug}`"
          class="read-link inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest transition-transform duration-200 group-hover:translate-x-1"
          :style="{ color: accentColor }"
        >
          <span>{{ t('articles.readArticle') }}</span>
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </NuxtLink>
      </div>
    </article>
  </div>
</template>

<style scoped>
.article-card {
  border: 1px solid var(--color-border);
  background: var(--color-surface-card);
  box-shadow: var(--shadow-card);
  transition: transform 0.3s var(--ease-spring), border-color 0.3s ease, box-shadow 0.3s ease;
}

.article-card:hover {
  transform: translateY(-4px);
  border-color: var(--card-accent);
  box-shadow: 0 14px 32px -14px var(--card-accent), 0 0 0 1px var(--card-accent);
}

.card-sticker {
  transform: rotate(var(--sticker-rotate, -2deg));
}

.article-card:hover .card-sticker {
  transform: rotate(0deg) scale(1.05);
}

.article-card:hover .card-title {
  text-shadow: var(--spray-shadow-hard), var(--spray-shadow-soft), 0 0 18px var(--card-accent);
}
</style>
