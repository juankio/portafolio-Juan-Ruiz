<script setup lang="ts">
defineProps<{
  searchQuery: string
  selectedTag: string
  allTags: string[]
}>()

const emit = defineEmits<{
  'update:searchQuery': [value: string]
  'update:selectedTag': [value: string]
}>()

const { t } = useI18n()

const chipRotations = ['-1.5deg', '1deg', '-2deg', '2.5deg', '-1deg', '1.5deg', '-2.5deg']
</script>

<template>
  <div class="flex flex-col gap-4 pt-2 lg:flex-row lg:items-center lg:justify-between">
    <div class="relative max-w-md flex-1 lg:min-w-[240px]">
      <input
        :value="searchQuery"
        type="search"
        :placeholder="t('articles.searchPlaceholder')"
        :aria-label="t('articles.searchPlaceholder')"
        class="search-input font-mono w-full rounded-2xl py-2.5 pl-10 pr-4 text-xs uppercase tracking-wider transition-all"
        @input="emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
      >
      <svg class="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    </div>

    <div class="flex items-center gap-2 overflow-x-auto py-1.5">
      <button
        type="button"
        class="filter-chip"
        :class="{ 'tag-sticker filter-chip--active': selectedTag === 'ALL' }"
        :style="{ '--chip-rotate': chipRotations[0] }"
        :aria-pressed="selectedTag === 'ALL'"
        @click="emit('update:selectedTag', 'ALL')"
      >
        {{ t('articles.allTags') }}
      </button>
      <button
        v-for="(tag, i) in allTags"
        :key="tag"
        type="button"
        class="filter-chip"
        :class="{ 'tag-sticker filter-chip--active': selectedTag === tag }"
        :style="{ '--chip-rotate': chipRotations[(i + 1) % chipRotations.length] }"
        :aria-pressed="selectedTag === tag"
        @click="emit('update:selectedTag', tag)"
      >
        {{ tag }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.search-input {
  border: 1px solid var(--color-border-accent);
  background: var(--color-surface-card);
  color: var(--color-text-primary);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.search-input::placeholder {
  color: var(--color-text-secondary);
  opacity: 0.7;
}

.search-input:focus {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-accent-softer), 0 0 18px var(--color-accent-soft);
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  padding: 0.4rem 0.9rem;
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border-radius: 9999px;
  border: 1px solid var(--color-border);
  background: var(--color-surface-card);
  color: var(--color-text-secondary);
  white-space: nowrap;
  cursor: pointer;
  transform: rotate(var(--chip-rotate, -1.5deg));
  transition: all 0.25s var(--ease-spring);
}

.filter-chip:hover {
  transform: rotate(0deg) scale(1.06);
  color: var(--color-text-primary);
  border-color: var(--color-border-accent);
  text-shadow: var(--spray-shadow-hard), 0 0 14px var(--color-accent-soft);
}

.filter-chip--active {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: #ffffff;
  transform: rotate(var(--chip-rotate, -1.5deg)) scale(1.04);
  box-shadow: var(--spray-shadow-hard), 0 0 16px var(--color-accent-soft);
}

.filter-chip--active:hover {
  transform: rotate(0deg) scale(1.08);
  color: #ffffff;
  text-shadow: none;
}
</style>
