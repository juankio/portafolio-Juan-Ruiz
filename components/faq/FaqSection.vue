<script setup lang="ts">
import { inject, ref, computed } from 'vue'
import FaqItem from './FaqItem.vue'
import SectionHeader from '~/components/ui/SectionHeader.vue'
import StreetButton from '~/components/ui/StreetButton.vue'
import SpraySplatter from '~/components/graffiti/SpraySplatter.vue'

const isLight = inject('isLight', ref(false))
const { t } = useI18n()

const openIndices = ref<number[]>([0])

const toggleItem = (index: number) => {
  if (openIndices.value.includes(index)) {
    openIndices.value = openIndices.value.filter((i) => i !== index)
  } else {
    openIndices.value.push(index)
  }
}

const faqItems = computed(() => {
  const items = t('faq.items')
  return Array.isArray(items) ? items : []
})

useScrollAnimation('.faq-animate-trigger', {
  animation: {
    translateY: [40, 0],
    opacity: [0, 1],
    easing: 'easeOutExpo',
    duration: 1000
  },
  stagger: 100
})
</script>

<template>
  <section id="faq" class="relative py-16 sm:py-24 faq-animate-trigger animate-group overflow-hidden">
    <!-- Street graffiti background splatters -->
    <SpraySplatter
      class="absolute top-10 -left-10 pointer-events-none"
      size="lg"
      :opacity="0.08"
    />
    <SpraySplatter
      class="absolute bottom-16 -right-8 pointer-events-none"
      size="md"
      :opacity="0.06"
      color="var(--spray-cyan)"
    />

    <UContainer class="relative z-10">
      <!-- Header -->
      <div class="mb-12 sm:mb-16 text-center max-w-3xl mx-auto space-y-4 animate-item opacity-0">
        <SectionHeader
          :overline="t('faq.badge')"
          :lead="t('faq.headline.lead')"
          :accent="t('faq.headline.accent')"
          :tail="t('faq.headline.tail')"
        >
          <p class="font-body font-normal text-sm sm:text-base text-[var(--color-text-secondary)] mt-2 leading-relaxed tracking-normal">
            {{ t('faq.subtitle') }}
          </p>
        </SectionHeader>
      </div>

      <!-- FAQ Items List -->
      <div class="max-w-4xl mx-auto grid gap-4 sm:gap-5 animate-item opacity-0">
        <FaqItem
          v-for="(item, index) in faqItems"
          :key="index"
          :item="item"
          :index="index"
          :is-open="openIndices.includes(index)"
          :is-light="isLight"
          @toggle="toggleItem"
        />
      </div>

      <!-- Bottom Quick Contact Banner -->
      <div class="mt-12 sm:mt-16 text-center animate-item opacity-0">
        <div
          class="inline-flex flex-col sm:flex-row items-center gap-4 px-6 py-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-card)] backdrop-blur-md shadow-[var(--shadow-card)] transition-all duration-300 hover:border-[var(--color-border-accent)]"
        >
          <div class="flex items-center gap-2 text-sm font-body text-[var(--color-text-secondary)]">
            <svg
              class="h-5 w-5 text-[var(--color-accent)] shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>{{ t('faq.contactCta.text') }}</span>
          </div>

          <StreetButton
            to="/contacto"
            variant="primary"
            class="street-btn--sm"
          >
            {{ t('faq.contactCta.button') }}
          </StreetButton>
        </div>
      </div>
    </UContainer>
  </section>
</template>