<script setup lang="ts">
import { computed } from 'vue'
import type { Article } from '~/composables/useArticles'
import SpraySplatter from '~/components/graffiti/SpraySplatter.vue'
import PaintDrip from '~/components/graffiti/PaintDrip.vue'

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

const accentColor = computed(() => props.article.accentColor || 'var(--color-accent)')

const tagRotations = ['-2deg', '1.5deg', '-1deg', '2.5deg', '-2.5deg', '1deg']
</script>

<template>
  <header class="relative mx-auto max-w-5xl space-y-7">
    <SpraySplatter
      class="absolute -left-16 -top-10 hidden md:block"
      size="md"
      :color="accentColor"
      :opacity="0.16"
    />
    <SpraySplatter
      class="absolute -right-14 top-24 hidden lg:block"
      size="sm"
      :opacity="0.1"
    />

    <div class="relative flex flex-wrap items-center justify-between gap-3">
      <NuxtLink
        to="/articulos"
        class="header-sticker tag-sticker text-xs font-bold uppercase tracking-wider"
        :style="{ background: accentColor, color: '#0f172a', '--sticker-rotate': '-1.5deg' }"
      >
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        <span>{{ t('articles.backToArticles') }}</span>
      </NuxtLink>

      <span
        class="font-mono text-[0.7rem] font-semibold uppercase tracking-widest"
        style="color: var(--color-text-secondary)"
      >
        {{ displayReadTime }}
      </span>
    </div>

    <div class="relative flex flex-wrap items-center gap-3 pt-1">
      <span
        v-for="(tag, i) in article.tags"
        :key="tag"
        class="header-sticker tag-sticker text-[0.7rem] font-bold uppercase tracking-wider"
        :style="{
          background: accentColor,
          color: '#0f172a',
          '--sticker-rotate': tagRotations[i % tagRotations.length]
        }"
      >
        {{ tag }}
      </span>
      <span
        class="font-mono text-[0.7rem] uppercase tracking-widest"
        style="color: var(--color-text-secondary)"
      >
        {{ t('articles.publishedOn') }} {{ formattedDate }}
      </span>
    </div>

    <div class="relative space-y-4">
      <h1
        class="text-spray text-3xl font-bold leading-[1.08] sm:text-4xl lg:text-5xl"
        style="color: var(--color-text-primary)"
      >
        {{ displayTitle }}
      </h1>
      <PaintDrip :color="accentColor" :count="4" class="block h-9 w-auto opacity-25" />

      <p class="text-lg font-medium leading-relaxed sm:text-xl" style="color: var(--color-text-secondary)">
        {{ displayDescription }}
      </p>
    </div>

    <div
      class="relative flex flex-wrap items-center justify-between gap-4 border-sketchy p-4 text-xs sm:p-5"
      style="background: var(--color-surface-card)"
    >
      <div class="flex items-center gap-3">
        <div
          class="header-avatar flex h-10 w-10 items-center justify-center border-2 font-bold text-white"
          style="background: var(--color-accent); border-color: rgba(255, 255, 255, 0.2); box-shadow: var(--spray-shadow-hard)"
        >
          JM
        </div>
        <div>
          <p class="text-sm font-bold" style="color: var(--color-text-primary)">Juan Miguel Ruiz</p>
          <p
            class="font-mono text-[0.65rem] uppercase tracking-widest opacity-70"
            style="color: var(--color-text-secondary)"
          >
            {{ t('articles.originalAuthor') }}
          </p>
        </div>
      </div>
      <span
        class="border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider"
        style="border-color: var(--color-border); color: var(--color-text-secondary)"
      >
        Canonical: juanmiguelruiz.lat/articulos/{{ article.slug }}
      </span>
    </div>
  </header>
</template>

<style scoped>
.header-sticker {
  transform: rotate(var(--sticker-rotate, -2deg));
}

a.header-sticker:hover {
  transform: rotate(0deg) scale(1.05);
}

.header-avatar {
  border-radius: 10px;
  transform: rotate(-3deg);
}
</style>
