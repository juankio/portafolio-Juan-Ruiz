export interface PersonSchema {
  '@type': 'Person'
  '@id': string
  name: string
  alternateName?: string[]
  disambiguatingDescription?: string
  identifier?: string
  url: string
  image?: string
  jobTitle?: string
  description?: string
  email?: string
  gender?: string
  nationality?: {
    '@type': 'Country'
    name: string
  }
  homeLocation?: {
    '@type': 'Place'
    name: string
    address: {
      '@type': 'PostalAddress'
      addressLocality: string
      addressRegion: string
      addressCountry: string
    }
  }
  worksFor?: {
    '@type': 'Organization'
    name: string
  }
  knowsAbout?: string[]
  knowsLanguage?: Array<{
    '@type': 'Language'
    name: string
    alternateName?: string
  }>
  sameAs?: string[]
  alumniOf?: Array<{
    '@type': 'CollegeOrUniversity'
    name: string
  }>
}

export interface ServiceOffer {
  '@type': 'Offer'
  itemOffered: {
    '@type': 'Service'
    name: string
    description: string
  }
}

export interface ProfessionalServiceSchema {
  '@type': 'ProfessionalService'
  '@id': string
  name: string
  alternateName?: string
  url: string
  image?: string
  logo?: string
  description: string
  provider: {
    '@id': string
  }
  email?: string
  priceRange?: string
  address?: {
    '@type': 'PostalAddress'
    addressLocality: string
    addressRegion: string
    addressCountry: string
  }
  geo?: {
    '@type': 'GeoCoordinates'
    latitude: string
    longitude: string
  }
  areaServed?: Array<{
    '@type': 'Country' | 'AdministrativeArea' | 'Place'
    name: string
  }>
  availableLanguage?: string[]
  hasOfferCatalog?: {
    '@type': 'OfferCatalog'
    name: string
    itemListElement: ServiceOffer[]
  }
}

export interface WebSiteSchema {
  '@type': 'WebSite'
  '@id': string
  url: string
  name: string
  alternateName?: string
  description: string
  inLanguage?: string[]
  publisher: {
    '@type'?: 'Person'
    '@id': string
    name?: string
    url?: string
  }
}

export interface FAQItem {
  question: string
  answer: string
}

export interface FAQQuestionSchema {
  '@type': 'Question'
  name: string
  acceptedAnswer: {
    '@type': 'Answer'
    text: string
  }
}

export interface FAQPageSchema {
  '@type': 'FAQPage'
  '@id': string
  mainEntity: FAQQuestionSchema[]
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export interface BreadcrumbListItemSchema {
  '@type': 'ListItem'
  position: number
  name: string
  item: string
}

export interface BreadcrumbListSchema {
  '@type': 'BreadcrumbList'
  '@id': string
  itemListElement: BreadcrumbListItemSchema[]
}

export interface WorkExperienceOrganization {
  '@type': 'Organization'
  name: string
  url?: string
}

export interface WorkExperienceNode {
  '@type': 'OrganizationRole'
  '@id': string
  name: string
  description: string
  roleName: string
  startDate?: string
  worksFor: WorkExperienceOrganization
}

export interface TechArticleInput {
  headline: string
  description: string
  url?: string
  path?: string
  image?: string
  datePublished?: string
  dateModified?: string
  keywords?: string[] | string
  articleBody?: string
  inLanguage?: string
  about?: string[] | string
}

export interface TechArticleSchema {
  '@type': 'TechArticle'
  '@id': string
  headline: string
  description: string
  url: string
  image: string
  datePublished: string
  dateModified: string
  author: {
    '@type': 'Person'
    '@id': string
    name: string
  }
  publisher: {
    '@type': 'Person'
    '@id': string
    name: string
  }
  mainEntityOfPage: {
    '@type': 'WebPage'
    '@id': string
  }
  keywords?: string
  inLanguage?: string
  about?: Array<{ '@type': 'Thing'; name: string }> | string
  articleBody?: string
}

export interface ProfilePageSchema {
  '@type': 'ProfilePage'
  '@id': string
  url: string
  name: string
  description?: string
  dateModified?: string
  mainEntity: {
    '@id': string
  }
}

export interface CollectionPageSchema {
  '@type': 'CollectionPage'
  '@id': string
  url: string
  name: string
  description?: string
  about?: {
    '@type': 'Thing'
    name: string
  }
  creator: {
    '@id': string
  }
}

export interface ContactPageSchema {
  '@type': 'ContactPage'
  '@id': string
  url: string
  name: string
  description?: string
  mainEntity: {
    '@id': string
  }
}

export interface SchemaGraph {
  '@context': 'https://schema.org'
  '@graph': any[]
}

export type I18nTranslateFn = (key: string) => any

/**
 * Normaliza una URL removiendo la barra final si existe
 */
export function cleanSiteUrl(url?: string): string {
  if (!url) return 'https://juanmiguelruiz.lat'
  return url.replace(/\/+$/, '')
}

/**
 * Genera la entidad Persona (#person) para Schema.org
 */
export function getPersonSchema(siteUrl: string, t?: I18nTranslateFn): PersonSchema {
  const base = cleanSiteUrl(siteUrl)
  const jobTitle = t ? t('seo.schema.jobTitle') : 'Full-Stack Software Engineer'
  const description = t
    ? t('seo.schema.description')
    : 'Juan Miguel Ruiz es un Ingeniero de Software Full-Stack radicado en Colombia, especializado en el diseño y construcción de plataformas web de alto rendimiento con Vue 3, Nuxt 3, TypeScript y arquitecturas backend modernas.'

  return {
    '@type': 'Person',
    '@id': `${base}/#person`,
    name: 'Juan Miguel Ruiz Supelano',
    alternateName: ['Juan Miguel Ruiz', 'juankio', 'Juanki', 'Juan Ruiz'],
    disambiguatingDescription: 'Desarrollador web Full-Stack e ingeniero de software colombiano radicado en Villavicencio, Colombia. Especializado en Vue.js, Nuxt 3 y arquitecturas web de alto rendimiento. Creador de juanmiguelruiz.lat (usuario GitHub: juankio), no confundir con autores homónimos académicos.',
    identifier: 'https://github.com/juankio',
    url: base,
    image: `${base}/icons/pwa-512x512.png`,
    jobTitle: typeof jobTitle === 'string' ? jobTitle : 'Full-Stack Software Engineer',
    description: typeof description === 'string' ? description : '',
    email: 'mailto:contacto@juanmiguel.dev',
    gender: 'https://schema.org/Male',
    nationality: {
      '@type': 'Country',
      name: 'Colombia'
    },
    homeLocation: {
      '@type': 'Place',
      name: 'Villavicencio, Meta, Colombia',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Villavicencio',
        addressRegion: 'Meta',
        addressCountry: 'CO'
      }
    },
    worksFor: {
      '@type': 'Organization',
      name: 'Freelance Software Engineer'
    },
    knowsAbout: [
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
    knowsLanguage: [
      { '@type': 'Language', name: 'Spanish', alternateName: 'es' },
      { '@type': 'Language', name: 'English', alternateName: 'en' }
    ],
    sameAs: [
      'https://github.com/juankio',
      'https://www.linkedin.com/in/juan-miguel-ruiz-300037276/',
      'https://www.instagram.com/juankioo08/'
    ],
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Universidad Cooperativa de Colombia'
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'Corporación Universitaria Minuto de Dios'
      }
    ]
  }
}

/**
 * Genera los nodos OrganizationRole de experiencia laboral verificable.
 * Patrón canónico de schema.org: el Role reifica la propiedad (worksFor) y
 * cualifica la relación con roleName y startDate.
 */
export function getWorkExperienceSchema(siteUrl: string): WorkExperienceNode[] {
  const base = cleanSiteUrl(siteUrl)

  return [
    {
      '@type': 'OrganizationRole',
      '@id': `${base}/#work-ag-industrial-services`,
      name: 'Desarrollo Full-Stack — AG Industrial Services',
      roleName: 'Desarrollo Full-Stack (frontend + backend + infraestructura)',
      startDate: '2026',
      description: 'Sistema integral de gestión de taller industrial en producción real: inventario, órdenes de trabajo, contabilidad con gráficos y exportación CSV, RBAC de 3 roles (dueño, operario, contadora), solicitud de materiales y tracking público de órdenes para clientes vía link mágico de WhatsApp. Stack: Nuxt 3 (mobile-first), NestJS + Prisma + SQLite (WAL), Sharp (compresión WebP), backend on-premise (Debian 12 + Docker), frontend en Vercel. Verificado: 107/107 tests backend, e2e 95/95, p95 ~109ms con 100 lecturas concurrentes (autocannon, 0 errores), PWA con Service Worker.',
      worksFor: { '@type': 'Organization', name: 'AG Industrial Services' }
    },
    {
      '@type': 'OrganizationRole',
      '@id': `${base}/#work-fundacion-cruzando-fronteras`,
      name: 'Diseño y desarrollo web — Fundación Cruzando Fronteras',
      roleName: 'Diseño y desarrollo web',
      startDate: '2024',
      description: 'Sitio web institucional para una fundación de bienestar familiar con programas de educación, salud y recreación. Nuxt 3 + Tailwind CSS, desplegado en Vercel. Repositorio público: https://github.com/juankio/cruzandoFronteras',
      worksFor: {
        '@type': 'Organization',
        name: 'Fundación Cruzando Fronteras',
        url: 'https://github.com/juankio/cruzandoFronteras'
      }
    },
    {
      '@type': 'OrganizationRole',
      '@id': `${base}/#work-parquesoft`,
      name: 'Automatización de procesos internos — Parquesoft',
      roleName: 'Automatización de procesos internos',
      description: 'Automatización de procesos internos en Parquesoft (Colombia) con una reducción del 50% en los costos operativos.',
      worksFor: { '@type': 'Organization', name: 'Parquesoft' }
    }
  ]
}

/**
 * Genera la entidad Servicio Profesional (#service) para Schema.org
 */
export function getProfessionalServiceSchema(siteUrl: string, _t?: I18nTranslateFn): ProfessionalServiceSchema {
  const base = cleanSiteUrl(siteUrl)

  return {
    '@type': 'ProfessionalService',
    '@id': `${base}/#service`,
    name: 'Juan Miguel Ruiz | Desarrollo Web & Software',
    alternateName: 'Juan Miguel Ruiz Web Development Services',
    url: base,
    image: `${base}/og-portfolio.jpg`,
    logo: `${base}/icons/pwa-512x512.png`,
    description: 'Servicios profesionales de desarrollo web Full-Stack, páginas web ultrarrápidas, aplicaciones con Vue 3 / Nuxt 3, arquitecturas con IA y PWAs a medida.',
    provider: { '@id': `${base}/#person` },
    email: 'contacto@juanmiguel.dev',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Villavicencio',
      addressRegion: 'Meta',
      addressCountry: 'CO'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '4.1420',
      longitude: '-73.6266'
    },
    areaServed: [
      { '@type': 'Country', name: 'Colombia' },
      { '@type': 'AdministrativeArea', name: 'Latinoamérica' },
      { '@type': 'AdministrativeArea', name: 'North America' },
      { '@type': 'Place', name: 'Worldwide / Global Remote' }
    ],
    availableLanguage: ['Spanish', 'English'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de Desarrollo de Software',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Desarrollo de Aplicaciones Web Full-Stack (Vue 3 / Nuxt 3 / Node.js)',
            description: 'Desarrollo a medida de aplicaciones interactivas, reactivas y de alto rendimiento.'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Páginas Web Ultrarrápidas, Landing Pages & Tiendas Virtuales',
            description: 'Sitios web con 100 de Core Web Vitals, SSR y optimizados para SEO y conversión.'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Integración de Agentes de IA y Modelos LLM',
            description: 'Automatizaciones de negocio, agentes de IA conversacionales y tool calling con Claude, OpenAI y Gemini.'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Desarrollo de PWAs (Progressive Web Apps) y Motion UI',
            description: 'Aplicaciones web instalables, soporte offline y micro-interacciones fluidas con Anime.js y GSAP.'
          }
        }
      ]
    }
  }
}

/**
 * Genera la entidad Sitio Web (#website) para Schema.org
 */
export function getWebSiteSchema(siteUrl: string, _t?: I18nTranslateFn): WebSiteSchema {
  const base = cleanSiteUrl(siteUrl)

  return {
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: base,
    name: 'Juan Miguel Ruiz | Desarrollador Web Full-Stack',
    alternateName: 'Juan Miguel Ruiz Portfolio',
    description: 'Portafolio profesional y servicios de desarrollo web de Juan Miguel Ruiz. Creación de software a medida, páginas web ultrarrápidas y soluciones con IA.',
    inLanguage: ['es', 'en'],
    publisher: {
      '@type': 'Person',
      '@id': `${base}/#person`,
      name: 'Juan Miguel Ruiz Supelano',
      url: base
    }
  }
}

/**
 * Genera la entidad FAQPage (#faq) para Schema.org
 */
export function getFAQSchema(siteUrl: string, faqItems: FAQItem[] | any[], path = ''): FAQPageSchema {
  const base = cleanSiteUrl(siteUrl)
  const normalizedPath = path ? (path.startsWith('/') ? path : `/${path}`) : ''
  const items = Array.isArray(faqItems) ? faqItems : []

  const mainEntity: FAQQuestionSchema[] = items.map((item: any) => {
    if (item?.['@type'] === 'Question' && item?.acceptedAnswer) {
      return item as FAQQuestionSchema
    }
    const questionText = item?.question || item?.name || ''
    const answerText = item?.answer || item?.acceptedAnswer?.text || ''
    return {
      '@type': 'Question',
      name: questionText,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answerText
      }
    }
  })

  return {
    '@type': 'FAQPage',
    '@id': `${base}${normalizedPath}/#faq`,
    mainEntity
  }
}

/**
 * Genera la entidad BreadcrumbList (#breadcrumb) para Schema.org
 */
export function getBreadcrumbSchema(siteUrl: string, items: BreadcrumbItem[], path = ''): BreadcrumbListSchema {
  const base = cleanSiteUrl(siteUrl)
  const normalizedPath = path ? (path.startsWith('/') ? path : `/${path}`) : ''

  const itemListElement: BreadcrumbListItemSchema[] = items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.path.startsWith('http')
      ? item.path
      : `${base}${item.path.startsWith('/') ? '' : '/'}${item.path}`
  }))

  return {
    '@type': 'BreadcrumbList',
    '@id': `${base}${normalizedPath}/#breadcrumb`,
    itemListElement
  }
}

/**
 * Genera la entidad TechArticle para artículos técnicos
 */
export function getTechArticleSchema(siteUrl: string, article: TechArticleInput): TechArticleSchema {
  const base = cleanSiteUrl(siteUrl)
  const articlePath = article.path ? (article.path.startsWith('/') ? article.path : `/${article.path}`) : ''
  const articleUrl = article.url || `${base}${articlePath}`
  const now = new Date().toISOString()

  const keywordsString = Array.isArray(article.keywords)
    ? article.keywords.join(', ')
    : article.keywords

  return {
    '@type': 'TechArticle',
    '@id': `${articleUrl}/#article`,
    headline: article.headline,
    description: article.description,
    url: articleUrl,
    image: article.image || `${base}/og-portfolio.jpg`,
    datePublished: article.datePublished || now,
    dateModified: article.dateModified || article.datePublished || now,
    author: {
      '@type': 'Person',
      '@id': `${base}/#person`,
      name: 'Juan Miguel Ruiz Supelano'
    },
    publisher: {
      '@type': 'Person',
      '@id': `${base}/#person`,
      name: 'Juan Miguel Ruiz Supelano'
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl
    },
    keywords: keywordsString,
    inLanguage: article.inLanguage || 'es',
    articleBody: article.articleBody,
    about: typeof article.about === 'string'
      ? article.about
      : Array.isArray(article.about)
        ? article.about.map(name => ({ '@type': 'Thing', name }))
        : undefined
  }
}

/**
 * Genera ProfilePage para Schema.org
 */
export function getProfilePageSchema(
  siteUrl: string,
  options?: { name?: string; description?: string; path?: string; dateModified?: string }
): ProfilePageSchema {
  const base = cleanSiteUrl(siteUrl)
  const pagePath = options?.path ? (options.path.startsWith('/') ? options.path : `/${options.path}`) : '/sobre-mi'

  return {
    '@type': 'ProfilePage',
    '@id': `${base}${pagePath}/#webpage`,
    url: `${base}${pagePath}`,
    name: options?.name || 'Sobre mí — Juan Miguel Ruiz | Ingeniero de Software',
    description: options?.description,
    dateModified: options?.dateModified || new Date().toISOString(),
    mainEntity: {
      '@id': `${base}/#person`
    }
  }
}

/**
 * Genera CollectionPage para páginas de colección (e.g. Proyectos)
 */
export function getCollectionPageSchema(
  siteUrl: string,
  options: { name: string; description?: string; path: string }
): CollectionPageSchema {
  const base = cleanSiteUrl(siteUrl)
  const pagePath = options.path.startsWith('/') ? options.path : `/${options.path}`

  return {
    '@type': 'CollectionPage',
    '@id': `${base}${pagePath}/#webpage`,
    url: `${base}${pagePath}`,
    name: options.name,
    description: options.description,
    about: {
      '@type': 'Thing',
      name: 'Portafolio de Proyectos de Desarrollo Web'
    },
    creator: {
      '@id': `${base}/#person`
    }
  }
}

/**
 * Genera ContactPage para página de contacto
 */
export function getContactPageSchema(
  siteUrl: string,
  options: { name: string; description?: string; path?: string }
): ContactPageSchema {
  const base = cleanSiteUrl(siteUrl)
  const pagePath = options.path ? (options.path.startsWith('/') ? options.path : `/${options.path}`) : '/contacto'

  return {
    '@type': 'ContactPage',
    '@id': `${base}${pagePath}/#webpage`,
    url: `${base}${pagePath}`,
    name: options.name,
    description: options.description,
    mainEntity: {
      '@id': `${base}/#person`
    }
  }
}

/**
 * Agrupa múltiples nodos en un único grafo JSON-LD @graph de Schema.org
 */
export function createSchemaGraph(items: any[]): SchemaGraph {
  return {
    '@context': 'https://schema.org',
    '@graph': items.filter(Boolean)
  }
}

/**
 * Composable principal de Nuxt para gestión de Schema.org
 */
export const useAppSchema = () => {
  return {
    cleanSiteUrl,
    getPersonSchema,
    getProfessionalServiceSchema,
    getWebSiteSchema,
    getFAQSchema,
    getBreadcrumbSchema,
    getTechArticleSchema,
    getProfilePageSchema,
    getCollectionPageSchema,
    getContactPageSchema,
    getWorkExperienceSchema,
    createSchemaGraph
  }
}
