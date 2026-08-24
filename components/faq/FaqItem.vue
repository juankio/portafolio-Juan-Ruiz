<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  item: {
    question: string
    answer: string
  }
  index: number
}>()

const formattedIndex = computed(() => {
  const num = props.index + 1
  return num < 10 ? `0${num}` : `${num}`
})
</script>

<template>
  <article
    class="faq-card group relative flex flex-col justify-between p-5 sm:p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-card)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[var(--color-accent)]/50 hover:shadow-[0_0_16px_var(--color-accent-softer)] overflow-hidden"
  >
    <!-- Urban Tape Accent on Corner -->
    <div
      class="absolute -top-1.5 right-6 w-9 sm:w-11 h-3 bg-white/25 dark:bg-white/10 backdrop-blur-xs border border-white/30 dark:border-white/10 -rotate-3 rounded-xs pointer-events-none z-10 transition-opacity duration-300 opacity-40 group-hover:opacity-85"
      aria-hidden="true"
    />

    <!-- Header Block: Street Tag Number & Indicator -->
    <div class="flex items-center justify-between gap-2 mb-3">
      <span
        class="font-marker text-xs sm:text-sm tracking-wider px-2.5 py-0.5 rounded-md border border-[var(--color-accent-soft)] bg-[var(--color-accent-softer)] text-[var(--color-accent)] group-hover:scale-105 transition-transform duration-300 shrink-0"
      >
        #{{ formattedIndex }}
      </span>

      <!-- Mini spray dot indicator -->
      <span
        class="w-2 h-2 rounded-full bg-[var(--color-accent)] opacity-40 group-hover:opacity-100 group-hover:shadow-[0_0_8px_var(--color-accent)] transition-all duration-300"
        aria-hidden="true"
      />
    </div>

    <!-- Body Block: Question & Answer -->
    <div class="flex-1 flex flex-col">
      <h3 class="faq-question text-base sm:text-lg font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] leading-snug transition-colors duration-200">
        {{ item.question }}
      </h3>

      <!-- Horizontal Divider -->
      <div
        class="border-b border-dashed border-[var(--color-border)] my-3 w-full group-hover:border-[var(--color-accent)]/40 transition-colors duration-300"
        aria-hidden="true"
      />

      <p class="faq-answer text-sm leading-relaxed text-[var(--color-text-secondary)]">
        {{ item.answer }}
      </p>
    </div>
  </article>
</template>

<style scoped>
.faq-card {
  box-shadow: var(--shadow-card);
}

.faq-question,
.faq-answer {
  font-family: 'Inter', system-ui, -apple-system, sans-serif !important;
  letter-spacing: normal !important;
}
</style>
