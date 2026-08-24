<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  item: { question: string; answer: string }
  index: number
}>()

const formattedIndex = computed(() => {
  const num = props.index + 1
  return num < 10 ? `0${num}` : `${num}`
})
const rotation = computed(() => {
  const angles = [-1.5, 1.2, -1.0, 1.8, -1.2, 1.5]
  return angles[props.index % angles.length]
})
const tagAccent = computed(() => {
  const colors = ['var(--spray-red)', 'var(--spray-cyan)', 'var(--spray-yellow)', 'var(--spray-pink)', 'var(--spray-orange)']
  return colors[props.index % colors.length]
})
</script>

<template>
  <article
    class="faq-card group relative flex flex-col justify-between p-5 sm:p-6 transition-all duration-300"
    :style="{
      '--tag-rotate': `${rotation}deg`,
      '--tag-accent': tagAccent,
      transform: `rotate(${rotation}deg)`
    }"
  >
    <span class="faq-tape font-marker" aria-hidden="true">#{{ formattedIndex }}</span>
    <span class="faq-watermark font-marker" aria-hidden="true">{{ formattedIndex }}</span>

    <div class="relative z-10 flex flex-col h-full justify-between">
      <div>
        <h3 class="faq-question">{{ item.question }}</h3>
        <div class="faq-divider" aria-hidden="true" />
      </div>
      <p class="faq-answer">{{ item.answer }}</p>
    </div>
  </article>
</template>

<style scoped>
.faq-card {
  position: relative;
  border-radius: 6px 16px 8px 14px;
  border: 1.5px solid var(--color-border);
  background: var(--color-surface-card);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  transition: transform 0.3s var(--ease-spring, cubic-bezier(0.34, 1.56, 0.64, 1)), box-shadow 0.3s ease, border-color 0.3s ease;
}
.faq-card:hover {
  transform: rotate(0deg) scale(1.02) !important;
  border-color: var(--tag-accent, var(--color-accent));
  box-shadow: 0 0 16px var(--tag-accent, var(--color-accent)), 0 8px 24px rgba(0, 0, 0, 0.25);
}
.faq-tape {
  position: absolute;
  top: -1px;
  right: 1.25rem;
  background: var(--tag-accent, var(--color-accent));
  color: #ffffff;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  padding: 3px 10px 4px;
  border-radius: 0 0 4px 4px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  transform: rotate(-1.5deg);
  z-index: 20;
  transition: transform 0.2s ease;
}
.faq-card:hover .faq-tape { transform: rotate(0deg) scale(1.05); }
.faq-watermark {
  position: absolute;
  right: 0.5rem;
  bottom: -0.75rem;
  font-size: 5.5rem;
  line-height: 1;
  color: var(--tag-accent, var(--color-accent));
  opacity: 0.06;
  pointer-events: none;
  user-select: none;
  z-index: 1;
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.faq-card:hover .faq-watermark { opacity: 0.15; transform: translateY(-4px) scale(1.04); }
.faq-divider {
  border-bottom: 1px dashed var(--color-border);
  margin: 0.85rem 0;
  width: 100%;
  transition: border-color 0.3s ease;
}
.faq-card:hover .faq-divider { border-color: var(--tag-accent, var(--color-accent)); opacity: 0.6; }
.faq-question {
  font-family: 'Inter', system-ui, -apple-system, sans-serif !important;
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: normal !important;
  color: var(--color-text-primary);
  padding-right: 2.25rem;
}
.faq-answer {
  font-family: 'Inter', system-ui, -apple-system, sans-serif !important;
  font-size: 0.8125rem;
  line-height: 1.55;
  letter-spacing: normal !important;
  color: var(--color-text-secondary);
}
</style>
