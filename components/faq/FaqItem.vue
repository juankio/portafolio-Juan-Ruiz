<script setup lang="ts">
import { computed } from 'vue'
import PaintDrip from '~/components/graffiti/PaintDrip.vue'

const props = withDefaults(
  defineProps<{
    item: {
      question: string
      answer: string
    }
    index: number
    isOpen: boolean
    isLight?: boolean
  }>(),
  {
    isLight: false
  }
)

const emit = defineEmits<{
  (e: 'toggle', index: number): void
}>()

const formattedIndex = computed(() => {
  const num = props.index + 1
  return num < 10 ? `0${num}` : `${num}`
})

const itemContentId = computed(() => `faq-content-${props.index}`)
const itemButtonId = computed(() => `faq-button-${props.index}`)
</script>

<template>
  <div
    class="faq-card group relative transition-all duration-300 ease-out rounded-2xl border backdrop-blur-md"
    :class="[
      isOpen
        ? 'border-[var(--color-accent)] shadow-[0_0_18px_var(--color-accent-soft)] bg-[var(--color-surface-card)] -rotate-[0.2deg]'
        : 'border-[var(--color-border)] hover:border-[var(--color-border-accent)] hover:-rotate-[0.4deg] hover:shadow-[0_0_15px_var(--color-accent-softer)] bg-[var(--color-surface-card)]'
    ]"
  >
    <!-- Urban Tape Accent on Corner -->
    <div
      class="absolute -top-2 right-8 w-10 h-3 bg-white/25 dark:bg-white/10 backdrop-blur-xs border border-white/30 dark:border-white/10 -rotate-3 rounded-xs pointer-events-none z-10 transition-opacity duration-300"
      :class="isOpen ? 'opacity-90' : 'opacity-40 group-hover:opacity-75'"
      aria-hidden="true"
    />

    <!-- Left spray accent bar -->
    <div
      class="absolute left-0 top-3 bottom-3 w-1 rounded-r transition-all duration-300"
      :class="isOpen ? 'bg-[var(--color-accent)] opacity-100' : 'bg-transparent opacity-0 group-hover:opacity-50 group-hover:bg-[var(--color-accent)]'"
      aria-hidden="true"
    />

    <h3>
      <button
        :id="itemButtonId"
        type="button"
        class="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-2xl"
        :aria-expanded="isOpen"
        :aria-controls="itemContentId"
        @click="emit('toggle', index)"
      >
        <div class="flex items-center gap-3.5 min-w-0">
          <!-- Street Tag Number -->
          <span
            class="font-marker text-xs sm:text-sm tracking-wider px-2 py-0.5 rounded-md border shrink-0 transition-all duration-300"
            :class="isOpen
              ? 'bg-[var(--color-accent)] text-white border-[var(--color-accent)] shadow-xs scale-105'
              : 'bg-[var(--color-accent-softer)] text-[var(--color-accent)] border-[var(--color-accent-soft)] group-hover:scale-105'"
          >
            #{{ formattedIndex }}
          </span>

          <!-- Question Title (Clean font-body, bold, normal-case) -->
          <span
            class="font-body font-bold text-base sm:text-lg tracking-normal normal-case transition-colors duration-200"
            :class="isOpen ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]'"
          >
            {{ item.question }}
          </span>
        </div>

        <!-- SVG Toggle Icon -->
        <span
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-all duration-300"
          :class="[
            isOpen
              ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white rotate-180 shadow-[0_0_10px_var(--color-accent-soft)]'
              : 'border-[var(--color-border)] bg-[var(--color-accent-softer)] text-[var(--color-accent)] group-hover:border-[var(--color-accent-soft)] group-hover:scale-105'
          ]"
          aria-hidden="true"
        >
          <svg
            class="h-4 w-4 transition-transform duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
    </h3>

    <!-- Collapsible content with smooth CSS Grid 0fr -> 1fr -->
    <div
      :id="itemContentId"
      role="region"
      :aria-labelledby="itemButtonId"
      class="accordion-content grid transition-[grid-template-rows,opacity] duration-300 ease-out"
      :style="{
        gridTemplateRows: isOpen ? '1fr' : '0fr',
        opacity: isOpen ? 1 : 0
      }"
    >
      <div class="overflow-hidden">
        <div class="px-5 pb-5 pt-1 sm:px-6 sm:pb-6 border-t border-dashed border-[var(--color-border)] mt-1">
          <p class="font-body font-normal text-sm sm:text-base leading-relaxed tracking-normal text-[var(--color-text-secondary)] normal-case pt-3">
            {{ item.answer }}
          </p>
        </div>
      </div>
    </div>

    <!-- Paint Drip Corner on Open -->
    <PaintDrip
      v-if="isOpen"
      class="absolute -bottom-3 right-5 pointer-events-none opacity-40 z-10"
      :count="2"
      :animated="true"
    />
  </div>
</template>

<style scoped>
.faq-card {
  box-shadow: var(--shadow-card);
}
</style>