<script setup lang="ts">
import ContactSection from '~/components/contact/ContactSection.vue'
import { useI18n } from '~/composables/useI18n'
import { useAppSchema } from '~/composables/useAppSchema'

const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string) || 'https://juanmiguelruiz.lat'

const { t } = useI18n()
const {
  getContactPageSchema,
  getPersonSchema,
  getBreadcrumbSchema,
  createSchemaGraph
} = useAppSchema()

useSeoMeta({
  title: computed(() => t('seo.contact.title')),
  description: computed(() => t('seo.contact.description')),
  keywords: computed(() => t('seo.contact.keywords')),
  ogTitle: computed(() => t('seo.contact.ogTitle')),
  ogDescription: computed(() => t('seo.contact.ogDescription')),
  ogUrl: `${siteUrl}/contacto`,
  ogType: 'website',
  ogImage: `${siteUrl}/icons/pwa-512x512.png`,
  twitterCard: 'summary_large_image'
})

useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/contacto` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() => JSON.stringify(
        createSchemaGraph([
          getContactPageSchema(siteUrl, {
            name: (t('seo.contact.title') as string),
            description: (t('seo.contact.description') as string),
            path: '/contacto'
          }),
          getPersonSchema(siteUrl, t),
          getBreadcrumbSchema(siteUrl, [
            { name: (t('nav.links.home') as string) || 'Inicio', path: '/' },
            { name: (t('nav.links.contact') as string) || 'Contacto', path: '/contacto' }
          ], '/contacto')
        ])
      ))
    }
  ]
})
</script>

<template>
  <div class="space-y-0 py-4 sm:py-8 lg:py-12">
    <ContactSection  />
  </div>
</template>
