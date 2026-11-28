<script setup lang="ts">
import { inject, ref, computed } from 'vue'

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

const rowAccent = (idx: number): string => {
  const colors = ['var(--spray-red)', 'var(--spray-cyan)', 'var(--spray-yellow)']
  return colors[idx % colors.length]
}
</script>

<template>
  <article class="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm animate-item opacity-0">
    <div class="relative z-10 p-6">
      <h3 class="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-5 inline-block">
        {{ t('experience.sectionTitle') }}
      </h3>

      <ul class="space-y-3">
        <li
          v-for="(entry, idx) in entries"
          :key="entry.entity"
          class="group flex items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-card)] p-3 transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:shadow-md"
        >
          <div class="flex min-w-0 items-center gap-3">
            <span class="h-2.5 w-2.5 shrink-0 rounded-full" :style="{ background: rowAccent(idx) }" aria-hidden="true" />
            <div class="min-w-0">
              <p class="truncate text-sm font-semibold" :class="isLight ? 'text-slate-700' : 'text-slate-200'">
                {{ entry.entity }}
              </p>
              <p class="truncate text-xs" :class="isLight ? 'text-slate-500' : 'text-slate-400'">
                {{ entry.role }}
              </p>
            </div>
          </div>
          <span
            v-if="entry.period"
            class="shrink-0 font-mono text-[0.6rem] uppercase tracking-wider text-[var(--color-accent)]"
          >
            {{ entry.period }}
          </span>
        </li>
      </ul>

      <NuxtLink
        to="/sobre-mi#experiencia"
        class="group/cta mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)] transition-opacity hover:opacity-80"
      >
        {{ t('experience.stripCta') }}
        <UIcon
          name="i-heroicons-arrow-right-20-solid"
          class="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5"
        />
      </NuxtLink>
    </div>
  </article>
</template>
