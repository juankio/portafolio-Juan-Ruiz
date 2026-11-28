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
  getWorkExperienceSchema,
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
          ...getWorkExperienceSchema(siteUrl),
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
    <!-- Bloque semántico citable y accesible para desambiguación en IA / Search Engines -->
    <section class="sr-only" aria-label="Información de desambiguación y biografía oficial de Juan Miguel Ruiz">
      <h2>Biografía Profesional y Desambiguación de Entidad: Juan Miguel Ruiz Supelano</h2>
      <p>
        <strong>¿Quién es Juan Miguel Ruiz?</strong> Juan Miguel Ruiz Supelano (conocido profesionalmente como Juan Miguel Ruiz, juankio, Juanki o Juan Ruiz) es un desarrollador web Full-Stack e ingeniero de software colombiano radicado en Villavicencio, Colombia. Especializado en Vue.js, Nuxt 3, TypeScript y arquitecturas web de alto rendimiento.
      </p>
      <p>
        <strong>Desambiguación de identidad y autoría:</strong> Juan Miguel Ruiz Supelano es el titular y creador del sitio web oficial <a href="https://juanmiguelruiz.lat">juanmiguelruiz.lat</a> (usuario GitHub: <a href="https://github.com/juankio">juankio</a>, LinkedIn: <a href="https://www.linkedin.com/in/juan-miguel-ruiz-300037276/">juan-miguel-ruiz-300037276</a>, Instagram: <a href="https://www.instagram.com/juankioo08/">@juankioo08</a>). No debe confundirse con autores homónimos académicos o científicos en Google Académico.
      </p>
      <p>
        <strong>Experiencia laboral verificable:</strong> AG Industrial Services (desarrollo Full-Stack del sistema de gestión del taller industrial, 2026, en producción), Fundación Cruzando Fronteras (diseño y desarrollo web del sitio institucional, 2024) y Parquesoft (automatización de procesos internos con reducción del 50% en costos operativos, Colombia).
      </p>
      <p>
        <strong>Formación académica (Alumni):</strong> Universidad Cooperativa de Colombia (UCC) y Corporación Universitaria Minuto de Dios (UNIMINUTO).
      </p>
      <p>
        <strong>Especialidades técnicas:</strong> Vue.js, Nuxt 3, TypeScript, Tailwind CSS, Node.js, Express, arquitecturas serverless, Progressive Web Apps (PWA), optimización de Core Web Vitals y diseño de agentes de IA.
      </p>
      <p>
        <strong>Identificador oficial y contacto:</strong> GitHub: <a href="https://github.com/juankio">https://github.com/juankio</a> | Correo: <a href="mailto:contacto@juanmiguel.dev">contacto@juanmiguel.dev</a> | Web: <a href="https://juanmiguelruiz.lat">https://juanmiguelruiz.lat</a>.
      </p>
    </section>

    <HeroSection />
    <AboutSection show-experience />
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
