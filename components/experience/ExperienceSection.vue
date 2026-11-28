<script setup lang="ts">
import { inject, ref, computed } from 'vue'
import PaintDrip from '~/components/graffiti/PaintDrip.vue'
import GraffitiTag from '~/components/graffiti/GraffitiTag.vue'
import SpraySplatter from '~/components/graffiti/SpraySplatter.vue'
import ExperienceEntry from './ExperienceEntry.vue'
import { useScrollAnimation } from '~/composables/useScrollAnimation'

interface ExperienceItem {
  entity: string
  kind: string
  role: string
  period: string
  description: string
  highlights?: string[]
  url?: string
}

const isLight = inject('isLight', ref(false))
const { t } = useI18n()

const entries = computed<ExperienceItem[]>(() => {
  const value = t('experience.entries')
  return Array.isArray(value) ? value : []
})

useScrollAnimation('.experience-animate-trigger', {
  animation: {
    translateY: [40, 0],
    opacity: [0, 1],
    easing: 'easeOutExpo',
    duration: 1100
  },
  stagger: 140
})
</script>

<template>
  <UContainer
    as="section"
    id="experiencia"
    aria-labelledby="experience-section-title"
    class="relative py-14 sm:py-20"
  >
    <SpraySplatter class="absolute -top-8 -left-6" size="lg" :opacity="0.07" />

    <div class="space-y-10">
      <div class="flex flex-wrap items-end justify-between gap-4 experience-animate-trigger animate-group">
        <div class="relative animate-item opacity-0">
          <span
            class="tag-sticker text-xs uppercase tracking-widest mb-3 inline-block"
            style="transform: rotate(-2deg)"
          >
            {{ t('experience.sectionTitle') }}
          </span>
          <h2
            id="experience-section-title"
            class="text-3xl font-bold text-spray sm:text-4xl lg:text-5xl text-balance"
            :class="isLight ? 'text-slate-700' : 'text-white'"
          >
            {{ t('experience.headline') }}
            <span class="text-[var(--color-accent)]">{{ t('experience.headlineAccent') }}</span>
          </h2>
          <PaintDrip class="absolute -bottom-3 left-8" :count="2" :animated="true" />
        </div>
        <GraffitiTag class="animate-item opacity-0" :text="t('experience.hint')" :index="2" size="sm" />
      </div>

      <ol role="list" class="relative z-10 grid max-w-4xl gap-7 experience-animate-trigger animate-group">
        <li v-for="(entry, idx) in entries" :key="entry.entity" class="animate-item opacity-0">
          <ExperienceEntry :entry="entry" :idx="idx" :is-light="isLight" />
        </li>
      </ol>
    </div>
  </UContainer>
</template>
