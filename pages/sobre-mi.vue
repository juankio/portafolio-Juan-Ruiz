<script setup lang="ts">
import AboutSection from '~/components/about/AboutSection.vue'
import EducationSection from '~/components/education/EducationSection.vue'
import { useI18n } from '~/composables/useI18n'
import { useAppSchema } from '~/composables/useAppSchema'

const { t } = useI18n()
const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string) || 'https://juanmiguelruiz.lat'

const {
  getPersonSchema,
  getProfilePageSchema,
  getBreadcrumbSchema,
  createSchemaGraph
} = useAppSchema()

useSeoMeta({
  title: computed(() => t('seo.about.title')),
  description: computed(() => t('seo.about.description')),
  keywords: computed(() => t('seo.about.keywords')),
  ogTitle: computed(() => t('seo.about.ogTitle')),
  ogDescription: computed(() => t('seo.about.ogDescription')),
  ogUrl: `${siteUrl}/sobre-mi`,
  ogType: 'profile',
  ogImage: `${siteUrl}/icons/pwa-512x512.png`,
  twitterCard: 'summary_large_image'
})

useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/sobre-mi` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() => JSON.stringify(
        createSchemaGraph([
          getProfilePageSchema(siteUrl, {
            name: t('seo.about.title'),
            description: t('seo.about.description'),
            path: '/sobre-mi'
          }),
          getPersonSchema(siteUrl, t),
          getBreadcrumbSchema(siteUrl, [
            { name: (t('nav.links.home') as string) || 'Inicio', path: '/' },
            { name: (t('nav.links.about') as string) || 'Sobre mí', path: '/sobre-mi' }
          ], '/sobre-mi')
        ])
      ))
    }
  ]
})

const education = computed(() => {
  const value = t('education.education')
  return Array.isArray(value) ? value : []
})

const courses = computed(() => {
  const value = t('education.courses')
  return Array.isArray(value) ? value : []
})
</script>

<template>
  <div class="flex flex-col gap-8 lg:gap-12 py-4 sm:py-8 lg:py-12">
    <AboutSection  />
    <EducationSection  :education="education" :courses="courses" />
  </div>
</template>
