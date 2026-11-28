<script setup lang="ts">
import StreetButton from '~/components/ui/StreetButton.vue'

interface ExperienceItem {
  entity: string
  kind: string
  role: string
  period: string
  description: string
  highlights?: string[]
  url?: string
}

const props = defineProps<{
  entry: ExperienceItem
  idx: number
  isLight: boolean
}>()

const { t } = useI18n()

const rotation = computed(() => {
  const angles = [-0.7, 0.6, -0.4]
  return angles[props.idx % angles.length]
})
</script>

<template>
  <article class="xp-flyer group relative h-full" :style="{ transform: `rotate(${rotation}deg)` }">
    <div class="xp-flyer__pin" aria-hidden="true" />

    <span v-if="entry.period" class="xp-flyer__tape font-mono uppercase" aria-hidden="true">
      {{ entry.period }}
    </span>

    <div class="flex items-center gap-2 mb-2">
      <UIcon name="i-heroicons-building-office-2-20-solid" class="w-4 h-4 text-[var(--color-accent)]" />
      <span class="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[var(--color-accent)]">
        {{ entry.kind }}
      </span>
    </div>

    <h3 class="text-xl font-bold text-spray" :class="isLight ? 'text-slate-700' : 'text-white'">
      {{ entry.entity }}
    </h3>

    <p class="font-mono text-xs uppercase tracking-wider mt-1.5" :class="isLight ? 'text-slate-500' : 'text-slate-400'">
      {{ entry.role }}
    </p>

    <p class="text-sm mt-3 leading-relaxed" :class="isLight ? 'text-slate-500' : 'text-slate-400'">
      {{ entry.description }}
    </p>

    <ul v-if="entry.highlights?.length" class="flex flex-wrap gap-2 mt-4">
      <li
        v-for="highlight in entry.highlights"
        :key="highlight"
        class="font-mono text-[0.65rem] uppercase tracking-wide px-2 py-1 rounded border border-dashed border-[var(--color-border-accent)] text-[var(--color-accent)]"
      >
        {{ highlight }}
      </li>
    </ul>

    <div v-if="entry.url" class="mt-4">
      <StreetButton
        :href="entry.url"
        target="_blank"
        rel="noopener noreferrer"
        variant="ghost"
        class="street-btn--sm gap-2"
        :aria-label="`${t('experience.repoLabel')}: ${entry.entity}`"
      >
        <UIcon name="i-simple-icons-github" class="w-4 h-4" />
        {{ t('experience.repoLabel') }}
      </StreetButton>
    </div>

    <div class="xp-flyer__spray" aria-hidden="true" />
  </article>
</template>

<style scoped>
.xp-flyer {
  padding: 1.5rem 1.5rem 1.5rem 1.25rem;
  border: 2px solid var(--color-border);
  border-radius: 3px 12px 6px 10px;
  background: var(--color-surface-card);
  backdrop-filter: blur(8px);
  transition: all 0.3s var(--ease-spring);
}

.xp-flyer:hover {
  transform: rotate(0deg) scale(1.02) !important;
  border-color: var(--color-accent);
  box-shadow: var(--shadow-neon);
}

.xp-flyer__pin {
  position: absolute;
  top: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-accent);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3), inset 0 -2px 3px rgba(0, 0, 0, 0.2);
}

.xp-flyer__tape {
  position: absolute;
  top: -1px;
  right: 0.75rem;
  background: var(--color-accent);
  color: white;
  font-size: 0.6rem;
  letter-spacing: 0.06em;
  padding: 2px 8px;
  border-radius: 0 0 3px 3px;
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.2);
  transform: rotate(1deg);
}

.xp-flyer__spray {
  position: absolute;
  bottom: -0.25rem;
  right: -0.25rem;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 9999px;
  background: var(--color-accent);
  opacity: 0;
  filter: blur(8px);
  transition: opacity 0.3s ease;
}

.xp-flyer:hover .xp-flyer__spray {
  opacity: 0.15;
}
</style>
