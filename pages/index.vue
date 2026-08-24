<script setup lang="ts">
const runtimeConfig = useRuntimeConfig()
const siteUrl = runtimeConfig.public.siteUrl || 'https://juanmiguelruiz.lat'

const { data, pending, error, refresh } = useLazyFetch<any[]>('/api/github')

const featuredProjects = computed(() => {
  if (!data.value) return []
  return data.value.slice(0, 6)
})

const { t, locale } = useI18n()

const faqEntities = computed(() => {
  const items = t('faq.items')
  if (!Array.isArray(items)) return []
  return items.map((item: { question: string; answer: string }) => ({
    '@type': 'Question',
    'name': item.question,
    'acceptedAnswer': {
      '@type': 'Answer',
      'text': item.answer
    }
  }))
})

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
      innerHTML: computed(() => JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Person',
            '@id': `${siteUrl}/#person`,
            'name': 'Juan Miguel Ruiz Supelano',
            'alternateName': ['Juan Miguel Ruiz', 'juankio', 'Juanki'],
            'url': siteUrl,
            'image': `${siteUrl}/icons/pwa-512x512.png`,
            'jobTitle': t('seo.schema.jobTitle'),
            'description': t('seo.schema.description'),
            'email': 'mailto:contacto@juanmiguel.dev',
            'gender': 'https://schema.org/Male',
            'nationality': {
              '@type': 'Country',
              'name': 'Colombia'
            },
            'homeLocation': {
              '@type': 'Place',
              'name': 'Villavicencio, Meta, Colombia',
              'address': {
                '@type': 'PostalAddress',
                'addressLocality': 'Villavicencio',
                'addressRegion': 'Meta',
                'addressCountry': 'CO'
              }
            },
            'worksFor': {
              '@type': 'Organization',
              'name': 'Freelance Software Engineer'
            },
            'knowsAbout': [
              'Vue.js',
              'Vue 3',
              'Nuxt 3',
              'TypeScript',
              'JavaScript (ESNext)',
              'Tailwind CSS',
              'React',
              'Svelte',
              'Angular',
              'Node.js',
              'Express',
              'Python',
              'GraphQL',
              'PostgreSQL',
              'MongoDB',
              'Three.js',
              'WebGL',
              'GSAP',
              'Anime.js',
              'Progressive Web Apps (PWA)',
              'Server-Side Rendering (SSR)',
              'Artificial Intelligence',
              'AI Agents & LLMs',
              'Prompt Engineering',
              'Technical SEO & Core Web Vitals',
              'GEO (Generative Engine Optimization)',
              'IAO (AI Search Optimization)'
            ],
            'knowsLanguage': [
              { '@type': 'Language', 'name': 'Spanish', 'alternateName': 'es' },
              { '@type': 'Language', 'name': 'English', 'alternateName': 'en' }
            ],
            'sameAs': [
              'https://github.com/juankio',
              'https://www.linkedin.com/in/juan-miguel-ruiz-300037276/',
              'https://twitter.com/juankiodev'
            ]
          },
          {
            '@type': 'ProfessionalService',
            '@id': `${siteUrl}/#service`,
            'name': 'Juan Miguel Ruiz | Desarrollo Web & Software',
            'alternateName': 'Juan Miguel Ruiz Web Development Services',
            'url': siteUrl,
            'image': `${siteUrl}/og-portfolio.jpg`,
            'logo': `${siteUrl}/icons/pwa-512x512.png`,
            'description': 'Servicios profesionales de desarrollo web Full-Stack, páginas web ultrarrápidas, aplicaciones con Vue 3 / Nuxt 3, arquitecturas con IA y PWAs a medida.',
            'provider': { '@id': `${siteUrl}/#person` },
            'email': 'contacto@juanmiguel.dev',
            'priceRange': '$$',
            'address': {
              '@type': 'PostalAddress',
              'addressLocality': 'Villavicencio',
              'addressRegion': 'Meta',
              'addressCountry': 'CO'
            },
            'geo': {
              '@type': 'GeoCoordinates',
              'latitude': '4.1420',
              'longitude': '-73.6266'
            },
            'areaServed': [
              { '@type': 'Country', 'name': 'Colombia' },
              { '@type': 'AdministrativeArea', 'name': 'Latinoamérica' },
              { '@type': 'AdministrativeArea', 'name': 'North America' },
              { '@type': 'Place', 'name': 'Worldwide / Global Remote' }
            ],
            'availableLanguage': ['Spanish', 'English'],
            'hasOfferCatalog': {
              '@type': 'OfferCatalog',
              'name': 'Servicios de Desarrollo de Software',
              'itemListElement': [
                {
                  '@type': 'Offer',
                  'itemOffered': {
                    '@type': 'Service',
                    'name': 'Desarrollo de Aplicaciones Web Full-Stack (Vue 3 / Nuxt 3 / Node.js)',
                    'description': 'Desarrollo a medida de aplicaciones interactivas, reactivas y de alto rendimiento.'
                  }
                },
                {
                  '@type': 'Offer',
                  'itemOffered': {
                    '@type': 'Service',
                    'name': 'Páginas Web Ultrarrápidas, Landing Pages & Tiendas Virtuales',
                    'description': 'Sitios web con 100 de Core Web Vitals, SSR y optimizados para SEO y conversión.'
                  }
                },
                {
                  '@type': 'Offer',
                  'itemOffered': {
                    '@type': 'Service',
                    'name': 'Integración de Agentes de IA y Modelos LLM',
                    'description': 'Automatizaciones de negocio, agentes de IA conversacionales y tool calling con Claude, OpenAI y Gemini.'
                  }
                },
                {
                  '@type': 'Offer',
                  'itemOffered': {
                    '@type': 'Service',
                    'name': 'Desarrollo de PWAs (Progressive Web Apps) y Motion UI',
                    'description': 'Aplicaciones web instalables, soporte offline y micro-interacciones fluidas con Anime.js y GSAP.'
                  }
                }
              ]
            }
          },
          {
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            'url': siteUrl,
            'name': 'Juan Miguel Ruiz | Desarrollador Web Full-Stack',
            'alternateName': 'Juan Miguel Ruiz Portfolio',
            'description': 'Portafolio profesional y servicios de desarrollo web de Juan Miguel Ruiz. Creación de software a medida, páginas web ultrarrápidas y soluciones con IA.',
            'inLanguage': ['es', 'en'],
            'publisher': { '@id': `${siteUrl}/#person` }
          },
          {
            '@type': 'FAQPage',
            '@id': `${siteUrl}/#faq`,
            'mainEntity': faqEntities.value
          }
        ]
      }))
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
