<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Article, ArticleSection } from '~/composables/useArticles'

const props = defineProps<{
  article: Article
}>()

const { locale, t } = useI18n()
const copiedCodeMap = ref<Record<string, boolean>>({})

const copyCode = async (code: string, id: string) => {
  try {
    await navigator.clipboard.writeText(code)
    copiedCodeMap.value[id] = true
    setTimeout(() => {
      copiedCodeMap.value[id] = false
    }, 2000)
  } catch (err) {
    console.error('Failed to copy code', err)
  }
}

const getSectionTitle = (sec: ArticleSection) => {
  return locale.value === 'en' ? sec.titleEn : sec.title
}

const getSectionLead = (sec: ArticleSection) => {
  return locale.value === 'en' ? sec.leadEn : sec.lead
}

const getSectionParagraphs = (sec: ArticleSection) => {
  return locale.value === 'en' ? sec.paragraphsEn : sec.paragraphs
}
</script>

<template>
  <article class="space-y-12 max-w-4xl mx-auto py-8">
    <section
      v-for="section in article.sections"
      :key="section.id"
      :id="section.id"
      class="space-y-6 scroll-mt-24"
    >
      <!-- Section Title -->
      <div class="space-y-2 border-b pb-3" style="border-color: var(--color-border)">
        <h2 class="text-2xl sm:text-3xl font-bold tracking-tight" style="color: var(--color-text-primary)">
          {{ getSectionTitle(section) }}
        </h2>
        <p v-if="getSectionLead(section)" class="text-sm sm:text-base font-medium opacity-80" style="color: var(--color-accent)">
          {{ getSectionLead(section) }}
        </p>
      </div>

      <!-- Paragraphs -->
      <div class="space-y-4 text-base sm:text-lg leading-relaxed" style="color: var(--color-text-secondary)">
        <p v-for="(p, pIndex) in getSectionParagraphs(section)" :key="pIndex">
          {{ p }}
        </p>
      </div>

      <!-- Callout Box if present -->
      <div
        v-if="section.callout"
        class="p-5 rounded-2xl border relative overflow-hidden"
        style="background: var(--color-surface-card); border-color: var(--color-border-accent)"
      >
        <div class="flex items-start gap-3.5">
          <div class="mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style="background: var(--color-accent-soft); color: var(--color-accent)">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <div class="space-y-1 text-sm">
            <h4 class="font-bold uppercase tracking-wide text-xs" style="color: var(--color-accent)">
              {{ locale === 'en' ? section.callout.titleEn : section.callout.title }}
            </h4>
            <p class="leading-relaxed" style="color: var(--color-text-primary)">
              {{ locale === 'en' ? section.callout.textEn : section.callout.text }}
            </p>
          </div>
        </div>
      </div>

      <!-- Terminal Code Snippet if present -->
      <div
        v-if="section.codeSnippet"
        class="rounded-2xl border overflow-hidden shadow-lg"
        style="background: #090d16; border-color: rgba(255,255,255,0.1)"
      >
        <!-- Terminal Header -->
        <div class="px-4 py-3 bg-[#0d1322] border-b border-white/10 flex items-center justify-between gap-4">
          <div class="flex items-center gap-2">
            <span class="w-3 h-3 rounded-full bg-[#ff5f56] inline-block" />
            <span class="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block" />
            <span class="w-3 h-3 rounded-full bg-[#27c93f] inline-block" />
            <span v-if="section.codeSnippet.filename" class="ml-2 font-mono text-xs text-slate-400 font-semibold">
              {{ section.codeSnippet.filename }}
            </span>
          </div>

          <div class="flex items-center gap-3">
            <span class="text-[0.7rem] uppercase font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">
              {{ section.codeSnippet.language }}
            </span>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-slate-200 transition-colors"
              @click="copyCode(section.codeSnippet.code, section.id)"
            >
              <svg v-if="!copiedCodeMap[section.id]" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <svg v-else class="w-3.5 h-3.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{{ copiedCodeMap[section.id] ? t('articles.copiedCode') : t('articles.copyCode') }}</span>
            </button>
          </div>
        </div>

        <!-- Code Block -->
        <pre class="p-5 overflow-x-auto text-xs sm:text-sm font-mono text-emerald-300 leading-relaxed"><code class="block font-mono">{{ section.codeSnippet.code }}</code></pre>
      </div>
    </section>
  </article>
</template>
