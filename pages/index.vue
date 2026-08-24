<script setup lang="ts">
import { useI18n } from '~/composables/useI18n'
import { useAppSchema } from '~/composables/useAppSchema'

const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string) || 'https://juanmiguelruiz.lat'

const { data, pending, error, refresh } = useLazyFetch<any[]>('/api/github')

const featuredProjects = computed(() => {
  if (!data.value) return []
  return data.value.slice(0, 6)
})

const { t, locale } = useI18n()
const {
  getPersonSchema,
  getProfessionalServiceSchema,
  getWebSiteSchema,
  getFAQSchema,
  createSchemaGraph
} = useAppSchema()

useSeoMeta({
  title: computed(() => t('seo.index.title')),
  description: computed(() => t('seo.index.description')),
  keywords: computed(() => t('seo.index.keywords')),
  ogTitle: computed(() => t('seo.index.ogTitle')),
  ogDescription: computed(() => t('seo.index.ogDescription')),
  ogUrl: siteUrl,
  ogType: 'website',
  ogLocale: computed(() => t('seo.locale')),
  ogSiteName: 'Juan Miguel Ruiz Supelano',
  ogImage: `${siteUrl}/og-portfolio.jpg`,
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('seo.index.twitterTitle')),
  twitterDescription: computed(() => t('seo.index.twitterDescription')),
  twitterImage: `${siteUrl}/og-portfolio.jpg`
})

useHead({
  link: [
    { rel: 'canonical', href: siteUrl }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() => JSON.stringify(
        createSchemaGraph([
          getPersonSchema(siteUrl, t),
          getProfessionalServiceSchema(siteUrl, t),
          getWebSiteSchema(siteUrl, t),
          getFAQSchema(siteUrl, t('faq.items'))
        ])
      ))
    }
  ]
})
</script>

<template>
  <div class="space-y-0">
    <HeroSection />
    <AboutSection />
    <ProjectsSection
      :projects="featuredProjects"
      :pending="pending"
      :error="error"
      :on-refresh="refresh"
    />
    <FaqSection />
    <ContactSection />
  </div>
</template>
