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
</script>

<template>
  <div class="pt-4 flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
    <!-- Search Input -->
    <div class="relative flex-1 max-w-md">
      <input
        :value="searchQuery"
        type="search"
        :placeholder="t('articles.searchPlaceholder')"
        class="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-all"
        style="background: var(--color-surface-card); border-color: var(--color-border); color: var(--color-text-primary)"
        @input="emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
      >
      <svg class="w-4 h-4 absolute left-3.5 top-3.5 opacity-50 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    </div>

    <!-- Tag Filters -->
    <div class="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
      <button
        type="button"
        class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border shrink-0"
        :style="{
          background: selectedTag === 'ALL' ? 'var(--color-accent)' : 'var(--color-surface-card)',
          color: selectedTag === 'ALL' ? '#ffffff' : 'var(--color-text-secondary)',
          borderColor: selectedTag === 'ALL' ? 'var(--color-accent)' : 'var(--color-border)'
        }"
        @click="emit('update:selectedTag', 'ALL')"
      >
        {{ t('articles.allTags') }}
      </button>
      <button
        v-for="tag in allTags"
        :key="tag"
        type="button"
        class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border shrink-0"
        :style="{
          background: selectedTag === tag ? 'var(--color-accent)' : 'var(--color-surface-card)',
          color: selectedTag === tag ? '#ffffff' : 'var(--color-text-secondary)',
          borderColor: selectedTag === tag ? 'var(--color-accent)' : 'var(--color-border)'
        }"
        @click="emit('update:selectedTag', tag)"
      >
        {{ tag }}
      </button>
    </div>
  </div>
</template>
