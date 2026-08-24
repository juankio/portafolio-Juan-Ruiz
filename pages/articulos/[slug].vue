<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getArticleBySlug } from '~/composables/useArticles'
import { useI18n } from '~/composables/useI18n'
import { useAppSchema } from '~/composables/useAppSchema'
import ArticleHeader from '~/components/articles/ArticleHeader.vue'
import ArticleContent from '~/components/articles/ArticleContent.vue'
import ArticleAuthorBio from '~/components/articles/ArticleAuthorBio.vue'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const article = getArticleBySlug(slug.value)

if (!article) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Artículo no encontrado / Article not found',
    fatal: true
  })
}

const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string) || 'https://juanmiguelruiz.lat'
const { locale, t } = useI18n()
const { getTechArticleSchema, getPersonSchema, getBreadcrumbSchema, createSchemaGraph } = useAppSchema()

const pageTitle = computed(() => {
  const currentTitle = locale.value === 'en' ? article.titleEn : article.title
  return `${currentTitle} — Juan Miguel Ruiz`
})

const pageDesc = computed(() => {
  return locale.value === 'en' ? article.descriptionEn : article.description
})

const articlePath = `/articulos/${article.slug}`
const articleUrl = `${siteUrl}${articlePath}`

useSeoMeta({
  title: pageTitle,
  description: pageDesc,
  keywords: article.keywords.join(', '),
  ogTitle: pageTitle,
  ogDescription: pageDesc,
  ogUrl: articleUrl,
  ogType: 'article',
  ogImage: `${siteUrl}/icons/pwa-512x512.png`,
  articlePublishedTime: article.date,
  articleModifiedTime: article.dateModified || article.date,
  articleAuthor: ['Juan Miguel Ruiz Supelano'],
  articleTag: article.tags,
  twitterCard: 'summary_large_image',
  twitterTitle: pageTitle,
  twitterDescription: pageDesc
})

useHead({
  link: [{ rel: 'canonical', href: articleUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() => JSON.stringify(
        createSchemaGraph([
          getTechArticleSchema(siteUrl, {
            headline: locale.value === 'en' ? article.titleEn : article.title,
            description: locale.value === 'en' ? article.descriptionEn : article.description,
            path: articlePath,
            url: articleUrl,
            datePublished: article.date,
            dateModified: article.dateModified || article.date,
            keywords: article.keywords,
            inLanguage: locale.value || 'es',
            about: article.tags
          }),
          getPersonSchema(siteUrl, t),
          getBreadcrumbSchema(siteUrl, [
            { name: (t('nav.links.home') as string) || 'Inicio', path: '/' },
            { name: (t('nav.links.articles') as string) || 'Artículos', path: '/articulos' },
            { name: locale.value === 'en' ? article.titleEn : article.title, path: articlePath }
          ], articlePath)
        ])
      ))
    }
  ]
})
</script>

<template>
  <div class="py-8 sm:py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
    <ArticleHeader :article="article" />
    <ArticleContent :article="article" />
    <ArticleAuthorBio />
  </div>
</template>
