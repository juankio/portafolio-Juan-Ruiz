<script setup lang="ts">
import ProjectsSection from '~/components/projects/ProjectsSection.vue'
import { useI18n } from '~/composables/useI18n'
import { useAppSchema } from '~/composables/useAppSchema'

const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string) || 'https://juanmiguelruiz.lat'

const { data, pending, error, refresh } = useLazyFetch<any[]>('/api/github')

const featuredProjects = computed(() => {
  if (!data.value) return []
  return data.value.slice(0, 12)
})

const { t } = useI18n()
const {
  getCollectionPageSchema,
  getPersonSchema,
  getBreadcrumbSchema,
  createSchemaGraph
} = useAppSchema()

useSeoMeta({
  title: computed(() => t('seo.projects.title')),
  description: computed(() => t('seo.projects.description')),
  keywords: computed(() => t('seo.projects.keywords')),
  ogTitle: computed(() => t('seo.projects.ogTitle')),
  ogDescription: computed(() => t('seo.projects.ogDescription')),
  ogUrl: `${siteUrl}/proyectos`,
  ogType: 'website',
  ogImage: `${siteUrl}/icons/pwa-512x512.png`,
  twitterCard: 'summary_large_image'
})

useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/proyectos` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() => JSON.stringify(
        createSchemaGraph([
          getCollectionPageSchema(siteUrl, {
            name: (t('seo.projects.title') as string),
            description: (t('seo.projects.description') as string),
            path: '/proyectos'
          }),
          getPersonSchema(siteUrl, t),
          getBreadcrumbSchema(siteUrl, [
            { name: (t('nav.links.home') as string) || 'Inicio', path: '/' },
            { name: (t('nav.links.projects') as string) || 'Proyectos', path: '/proyectos' }
          ], '/proyectos')
        ])
      ))
    }
  ]
})
</script>

<template>
  <div class="space-y-0 py-4 sm:py-8 lg:py-12">
    <ProjectsSection
      
      :projects="featuredProjects"
      :pending="pending"
      :error="error"
      :on-refresh="refresh"
    />
  </div>
</template>
