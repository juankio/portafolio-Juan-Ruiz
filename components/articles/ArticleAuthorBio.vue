<script setup lang="ts">
import StreetButton from '~/components/ui/StreetButton.vue'
import GlowCard from '~/components/ui/GlowCard.vue'

const { t } = useI18n()
</script>

<template>
  <div class="max-w-4xl mx-auto pt-6 pb-12">
    <GlowCard card-class="border-sketchy" body-padding="p-6 sm:p-8" rounded="rounded-2xl">
      <div class="flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between">
        <div class="flex items-start gap-4">
          <div
            class="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-xl text-white shrink-0 border-2 -rotate-2"
            style="background: var(--color-accent); border-color: rgba(255,255,255,0.2); box-shadow: var(--spray-shadow-hard)"
          >
            JM
          </div>
          <div class="space-y-1">
            <span class="font-mono text-[0.65rem] font-semibold uppercase tracking-widest" style="color: var(--color-accent)">
              {{ t('articles.authorBioTitle') }}
            </span>
            <h3 class="text-xl font-bold" style="color: var(--color-text-primary)">
              Juan Miguel Ruiz
            </h3>
            <p class="text-xs font-medium opacity-80" style="color: var(--color-text-secondary)">
              {{ t('articles.authorRole') }}
            </p>
            <p class="text-sm leading-relaxed pt-1" style="color: var(--color-text-secondary)">
              {{ t('articles.authorBioText') }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap sm:flex-col gap-3 w-full sm:w-auto shrink-0">
          <StreetButton to="/contacto" variant="primary" class="w-full justify-center !text-xs !py-2.5">
            {{ t('articles.contactCta') }}
          </StreetButton>
          <StreetButton to="/sobre-mi" variant="ghost" class="w-full justify-center !text-xs !py-2.5">
            {{ t('articles.aboutCta') }}
          </StreetButton>
        </div>
      </div>
    </GlowCard>
  </div>
</template>
