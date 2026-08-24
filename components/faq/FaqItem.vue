<script setup lang="ts">
import { computed } from 'vue'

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
    class="faq-item group relative transition-all duration-300"
    :class="[
      isOpen ? 'faq-item--open' : 'faq-item--closed',
      isLight ? 'faq-item--light' : 'faq-item--dark'
    ]"
  >
    <!-- Accent indicator bar -->
    <div
      class="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl transition-all duration-300"
      :class="isOpen ? 'bg-[var(--color-accent)] opacity-100' : 'bg-transparent opacity-0 group-hover:opacity-40 group-hover:bg-[var(--color-accent)]'"
    />

    <h3>
      <button
        :id="itemButtonId"
        type="button"
        class="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-2xl"
        :aria-expanded="isOpen"
        :aria-controls="itemContentId"
        @click="emit('toggle', index)"
      >
        <div class="flex items-center gap-3.5">
          <!-- Tag Number -->
          <span
            class="tag-number font-mono text-xs font-bold px-2 py-1 rounded-md transition-colors duration-200"
            :class="isOpen ? 'text-white bg-[var(--color-accent)]' : 'text-[var(--color-accent)] bg-[var(--color-accent-soft)]'"
          >
            {{ formattedIndex }}
          </span>

          <span
            class="text-base sm:text-lg font-bold transition-colors duration-200"
            :class="isOpen ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]'"
          >
            {{ item.question }}
          </span>
        </div>

        <!-- SVG Toggle Icon -->
        <span
          class="toggle-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-transform duration-300"
          :class="[
            isOpen ? 'rotate-180 bg-[var(--color-accent)] text-white' : 'bg-[var(--color-accent-soft)] text-[var(--color-accent)]'
          ]"
          aria-hidden="true"
        >
          <svg
            class="h-4 w-4"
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
        <div class="px-5 pb-5 pt-1 sm:px-6 sm:pb-6 text-sm sm:text-base leading-relaxed text-[var(--color-text-secondary)] border-t border-[var(--color-border-subtle)] mt-1">
          <p class="pt-3">
            {{ item.answer }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.faq-item {
  border: 1px solid var(--color-border);
  background: var(--color-surface-card);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(12px);
}

.faq-item:hover {
  border-color: var(--color-border-accent);
  transform: translateY(-2px);
}

.faq-item--open {
  border-color: var(--color-border-accent);
  box-shadow: var(--shadow-glow);
}

.tag-number {
  box-shadow: 1px 1px 0 rgba(0, 0, 0, 0.15);
}

.toggle-icon {
  box-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}
</style>
