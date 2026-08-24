<script setup lang="ts">
import { computed } from 'vue'
import FaqItem from './FaqItem.vue'
import SectionHeader from '~/components/ui/SectionHeader.vue'
import StreetButton from '~/components/ui/StreetButton.vue'
import SpraySplatter from '~/components/graffiti/SpraySplatter.vue'

const { t } = useI18n()

const faqItems = computed(() => {
  const items = t('faq.items')
  return Array.isArray(items) ? items : []
})

useScrollAnimation('.faq-animate-trigger', {
  animation: {
    translateY: [35, 0],
    opacity: [0, 1],
    easing: 'easeOutExpo',
    duration: 900
  },
  stagger: 75
})
</script>

<template>
  <section id="faq" class="relative py-16 sm:py-24 faq-animate-trigger animate-group overflow-hidden">
    <!-- Decoraciones de grafiti spray -->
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
      <!-- SectionHeader con texto fluido -->
      <div class="mb-12 sm:mb-16 text-center max-w-3xl mx-auto space-y-4 animate-item opacity-0">
        <SectionHeader
          :overline="t('faq.badge')"
          :lead="t('faq.headline.lead')"
          :accent="t('faq.headline.accent')"
          :tail="t('faq.headline.tail')"
        >
          <p class="faq-desc font-normal text-sm sm:text-base text-[var(--color-text-secondary)] mt-2 leading-relaxed">
            {{ t('faq.subtitle') }}
          </p>
        </SectionHeader>
      </div>

      <!-- FAQ Bento Grid (3 columnas desktop, 2 tablet, 1 mobile) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto animate-item opacity-0">
        <FaqItem
          v-for="(item, index) in faqItems"
          :key="index"
          :item="item"
          :index="index"
        />
      </div>

      <!-- Quick Contact Banner -->
      <div class="mt-12 sm:mt-16 text-center animate-item opacity-0">
        <div
          class="inline-flex flex-col sm:flex-row items-center gap-4 px-6 py-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-card)] backdrop-blur-md shadow-[var(--shadow-card)] transition-all duration-300 hover:border-[var(--color-border-accent)]"
        >
          <div class="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] faq-contact-text">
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

<style scoped>
.faq-desc,
.faq-contact-text {
  font-family: 'Inter', system-ui, -apple-system, sans-serif !important;
  letter-spacing: normal !important;
}
</style>
