import { z } from 'zod'

// Esquema Zod estricto para validar la estructura del perfil
const profileSchema = z.object({
  name: z.string(),
  alternateNames: z.array(z.string()),
  title: z.string(),
  role: z.string(),
  headline: z.string(),
  location: z.object({
    city: z.string(),
    region: z.string(),
    country: z.string(),
    countryCode: z.string(),
    timezone: z.string(),
    remote: z.boolean(),
    availability: z.string()
  }),
  bio: z.object({
    short: z.string(),
    full: z.string(),
    en: z.string()
  }),
  specialties: z.object({
    frontend: z.array(z.string()),
    backend: z.array(z.string()),
    databases: z.array(z.string()),
    creative_and_motion: z.array(z.string()),
    ai_and_tooling: z.array(z.string()),
    architecture_and_practices: z.array(z.string())
  }),
  services: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      titleEn: z.string(),
      description: z.string(),
      descriptionEn: z.string(),
      deliverables: z.array(z.string())
    })
  ),
  social: z.object({
    github: z.string().url(),
    linkedin: z.string().url(),
    instagram: z.string().url()
  }),
  contact: z.object({
    email: z.string().email(),
    website: z.string().url(),
    status: z.string(),
    responseTime: z.string(),
    languages: z.array(z.string())
  }),
  education: z.array(
    z.object({
      institution: z.string(),
      degree: z.string(),
      period: z.string(),
      status: z.string()
    })
  ),
  workExperience: z.array(
    z.object({
      name: z.string(),
      role: z.string(),
      description: z.string(),
      startDate: z.string().optional(),
      status: z.string().optional(),
      metrics: z.array(z.string()).optional(),
      url: z.string().url().optional()
    })
  ),
  certifications: z.array(
    z.object({
      name: z.string(),
      issuer: z.string(),
      year: z.string(),
      verificationUrl: z.string().url().optional()
    })
  ),
  articles: z.array(
    z.object({
      slug: z.string(),
      title: z.string(),
      titleEn: z.string(),
      description: z.string(),
      descriptionEn: z.string(),
      url: z.string().url(),
      datePublished: z.string(),
      readTime: z.string(),
      tags: z.array(z.string())
    })
  ),
  meta: z.object({
    version: z.string(),
    updatedAt: z.string(),
    targetAgents: z.array(z.string())
  })
})

export type ProfileData = z.infer<typeof profileSchema>

export interface ApiResponse<T> {
  success: boolean
  data: T | null
  message: string
  error: any
}

export default defineEventHandler((event): ApiResponse<ProfileData> => {
  // Headers optimizados para agentes IA, crawlers y navegadores
  setHeader(event, 'Content-Type', 'application/json; charset=utf-8')
  setHeader(event, 'Access-Control-Allow-Origin', '*')
  setHeader(event, 'Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS')
  setHeader(event, 'Cache-Control', 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400')

  const profileData: ProfileData = {
    name: 'Juan Miguel Ruiz Supelano',
    alternateNames: ['Juan Miguel Ruiz', 'juankio', 'Juanki'],
    title: 'Full-Stack Software Engineer',
    role: 'Full-Stack Software Engineer & Frontend Architect',
    headline: 'Ingeniero de Software Full-Stack en Colombia creando arquitecturas web de alto rendimiento, interfaces fluidas y soluciones potenciadas con IA.',
    location: {
      city: 'Villavicencio',
      region: 'Meta',
      country: 'Colombia',
      countryCode: 'CO',
      timezone: 'UTC-5 (America/Bogota)',
      remote: true,
      availability: 'Worldwide Remote / Remoto Global'
    },
    bio: {
      short: 'Ingeniero de Software Full-Stack especializado en Vue 3, Nuxt 3, TypeScript y aplicaciones web de alto rendimiento.',
      full: 'Juan Miguel Ruiz es un Ingeniero de Software Full-Stack radicado en Colombia, enfocado en diseñar y construir plataformas web escalables con Vue 3, Nuxt 3, TypeScript y arquitecturas backend modernas. Crea interfaces fluidas, de carga instantánea y optimizadas para rendimiento, accesibilidad e inteligencia artificial.',
      en: 'Juan Miguel Ruiz is a Full-Stack Software Engineer based in Colombia, specializing in architecting high-performance web applications with Vue 3, Nuxt 3, and TypeScript. Focused on fluid user interfaces, system architecture, and AI integrations, delivering scalable digital solutions directly and transparently.'
    },
    specialties: {
      frontend: [
        'Vue.js (Vue 3 / Composition API)',
        'Nuxt 3',
        'TypeScript',
        'JavaScript (ESNext)',
        'Tailwind CSS',
        'React',
        'Svelte',
        'Angular',
        'HTML5 Semántico',
        'CSS3 / Modern CSS',
        'Vite',
        'PWA (Progressive Web Apps)'
      ],
      backend: [
        'Node.js',
        'Express',
        'Python',
        'Flask',
        'GraphQL',
        'REST APIs',
        'Nitro / Server Engine',
        'Zod Validation',
        'Server-Side Rendering (SSR)'
      ],
      databases: [
        'PostgreSQL',
        'SQL',
        'MongoDB',
        'Supabase'
      ],
      creative_and_motion: [
        'Three.js / WebGL',
        'Anime.js',
        'GSAP',
        'UI/UX Pro Design',
        'Design Systems',
        'Micro-interacciones Fluidas'
      ],
      ai_and_tooling: [
        'Anthropic Claude 3.5',
        'Google Gemini',
        'OpenAI GPT-4',
        'AI Agents & Tool Calling',
        'Prompt Engineering Avanzado',
        'Docker',
        'Git & GitHub Actions',
        'GEO / AIO / Technical SEO'
      ],
      architecture_and_practices: [
        'Atomic Design',
        'Clean Architecture',
        'Core Web Vitals Optimization (100/100 Score)',
        'Accesibilidad Web (a11y / WCAG)',
        'Zero-Fluff Direct Communication'
      ]
    },
    services: [
      {
        id: 'fullstack-web-apps',
        title: 'Desarrollo de Aplicaciones Web Full-Stack',
        titleEn: 'Full-Stack Web Application Development',
        description: 'Desarrollo de software y plataformas web a medida escalables, robustas y reactivas usando Vue 3, Nuxt 3, TypeScript y Node.js.',
        descriptionEn: 'Custom, scalable, robust, and reactive web platforms built with Vue 3, Nuxt 3, TypeScript, and Node.js.',
        deliverables: ['Arquitectura modular', 'Testing y QA', 'Código limpio y tipado', 'Despliegue continuo']
      },
      {
        id: 'fast-sites-pwa',
        title: 'Páginas Web Ultrarrápidas y PWAs',
        titleEn: 'Ultra-Fast Websites & PWAs',
        description: 'Sitios web de máxima velocidad (100 en Core Web Vitals), renderizado híbrido/SSR, modo offline y experiencia de app nativa.',
        descriptionEn: 'Top-tier speed websites (100 Core Web Vitals), hybrid/SSR rendering, offline capability, and native app experience.',
        deliverables: ['Core Web Vitals > 95', 'PWA Manifest y Service Workers', 'SEO y GEO optimizado']
      },
      {
        id: 'frontend-uiux',
        title: 'Arquitectura Frontend y Diseño UI/UX',
        titleEn: 'Frontend Architecture & UI/UX Design',
        description: 'Interfaces modernas, sistemas de diseño con Tailwind, animaciones fluidas con Anime.js/GSAP y experiencias 3D interactivas con Three.js.',
        descriptionEn: 'Modern UI design systems with Tailwind, buttery smooth animations with Anime.js/GSAP, and interactive 3D with Three.js.',
        deliverables: ['Componentes reutilizables', 'Diseño responsive omni-dispositivo', 'Accesibilidad WCAG']
      },
      {
        id: 'ai-agents-integration',
        title: 'Integración de Inteligencia Artificial y Agentes',
        titleEn: 'AI Integrations & Autonomous Agents',
        description: 'Implementación de LLMs, agentes de IA autónomos con tool-calling, flujos de automatización y preparación de datos para IAO/GEO.',
        descriptionEn: 'LLM implementation, autonomous AI agents with tool-calling, automated workflows, and IAO/GEO optimization.',
        deliverables: ['Agentes IA personalizados', 'Tool calling & Function execution', 'Prompt Engineering avanzado']
      },
      {
        id: 'backend-api-databases',
        title: 'APIs Backend y Modelado de Bases de Datos',
        titleEn: 'Backend APIs & Database Architecture',
        description: 'Construcción de APIs REST y GraphQL seguras, validadas con Zod, integración de servicios de terceros y bases de datos relacionales/NoSQL.',
        descriptionEn: 'Secure REST and GraphQL APIs, Zod validation, third-party integrations, and relational/NoSQL databases.',
        deliverables: ['APIs REST/GraphQL documentadas', 'Validación estricta con Zod', 'Consultas optimizadas']
      }
    ],
    social: {
      github: 'https://github.com/juankio',
      linkedin: 'https://www.linkedin.com/in/juan-miguel-ruiz-300037276/',
      instagram: 'https://www.instagram.com/juankioo08/'
    },
    contact: {
      email: 'contacto@juanmiguel.dev',
      website: 'https://juanmiguelruiz.lat',
      status: 'Available for hire / Abierto a nuevos proyectos',
      responseTime: '< 24 horas',
      languages: ['Español (Nativo)', 'English (Fluent)']
    },
    education: [
      {
        institution: 'Universidad Cooperativa de Colombia (UCC)',
        degree: 'Ingeniería de Sistemas',
        period: '2025 - Presente',
        status: 'En curso'
      },
      {
        institution: 'Universidad de Monterrey (UDEM, México)',
        degree: 'Intercambio Internacional - Ingeniero en Formación',
        period: '2023',
        status: 'Completado'
      },
      {
        institution: 'Corporación Universitaria Minuto de Dios (UNIMINUTO)',
        degree: 'Tecnología en Desarrollo de Software',
        period: '2022 - 2025',
        status: 'Completado'
      }
    ],
    workExperience: [
      {
        name: 'AG Industrial Services',
        role: 'Desarrollo Full-Stack (frontend + backend + infraestructura)',
        description: 'Sistema integral de gestión de taller industrial operando en producción real: inventario, órdenes de trabajo, contabilidad con gráficos y exportación CSV, asignación de operarios con RBAC de 3 roles (dueño, operario, contadora), solicitud de materiales y tracking público de órdenes para clientes vía link mágico de WhatsApp. Stack: Nuxt 3 (mobile-first), NestJS + Prisma + SQLite (WAL), Sharp (compresión WebP), backend on-premise (Debian 12 + Docker), frontend en Vercel.',
        startDate: '2026',
        status: 'En producción',
        metrics: [
          '107/107 tests backend aprobados',
          '95/95 pruebas e2e aprobadas',
          'p95 ~109ms con 100 lecturas concurrentes (autocannon, 0 errores)',
          'PWA con Service Worker y cache headers',
          '~3 usuarios internos operando diariamente'
        ]
      },
      {
        name: 'Fundación Cruzando Fronteras',
        role: 'Diseño y desarrollo web',
        description: 'Sitio web institucional para una fundación de bienestar familiar: programas de educación, salud y recreación. Nuxt 3 + Tailwind CSS, desplegado en Vercel.',
        startDate: '2024',
        url: 'https://github.com/juankio/cruzandoFronteras'
      },
      {
        name: 'Parquesoft',
        role: 'Automatización de procesos internos',
        description: 'Automatización de procesos internos con una reducción del 50% en los costos operativos.'
      }
    ],
    certifications: [
      {
        name: 'MongoDB Associate Developer',
        issuer: 'MongoDB University',
        year: '2026'
      }
    ],
    articles: [
      {
        slug: 'optimizacion-nuxt-3-core-web-vitals',
        title: 'Cómo optimizar Nuxt 3 y Tailwind para lograr 100/100 en Core Web Vitals',
        titleEn: 'How to Optimize Nuxt 3 and Tailwind for a 100/100 Core Web Vitals Score',
        description: 'Estrategias avanzadas de renderizado híbrido, optimización de fuentes sin FOUT, tree-shaking agresivo en Tailwind v4 y carga diferida de scripts para alcanzar puntuaciones perfectas en Lighthouse y PageSpeed.',
        descriptionEn: 'Advanced strategies for hybrid rendering, zero-FOUT font optimization, aggressive Tailwind v4 tree-shaking, and deferred script loading to achieve perfect 100/100 Lighthouse and PageSpeed scores.',
        url: 'https://juanmiguelruiz.lat/articulos/optimizacion-nuxt-3-core-web-vitals',
        datePublished: '2026-08-15',
        readTime: '7 min',
        tags: ['Nuxt 3', 'Tailwind CSS', 'Web Vitals', 'Performance', 'SSR']
      },
      {
        slug: 'animaciones-60fps-vue-animejs',
        title: 'Animaciones a 60 FPS en interfaces Vue 3 con Anime.js sin sobrecargar el DOM',
        titleEn: '60 FPS Animations in Vue 3 Interfaces with Anime.js Without DOM Thrashing',
        description: 'Técnicas para orquestar micro-interacciones complejas y efectos cinéticos en el ecosistema Vue 3. Cómo evitar el layout thrashing, aprovechar transforms acelerados por GPU y coordinar timelines reactivos con lifecycle hooks.',
        descriptionEn: 'Techniques for orchestrating complex micro-interactions and kinetic effects in the Vue 3 ecosystem. Avoid layout thrashing, leverage GPU composite layers, and sync reactive timelines with lifecycle hooks.',
        url: 'https://juanmiguelruiz.lat/articulos/animaciones-60fps-vue-animejs',
        datePublished: '2026-08-18',
        readTime: '6 min',
        tags: ['Vue 3', 'Anime.js', 'Motion UI', 'Performance', 'Animation']
      },
      {
        slug: 'pwa-offline-nuxt-nitro-workbox',
        title: 'Arquitectura PWA offline en producción con Nitro y Workbox',
        titleEn: 'Production Offline PWA Architecture with Nuxt 3, Nitro, and Workbox',
        description: 'Guía paso a paso para implementar Service Workers resilientes, cache-first para assets inmutables, stale-while-revalidate para APIs y fallback offline elegante con Vite PWA en Nuxt 3.',
        descriptionEn: 'Step-by-step guide to deploying resilient Service Workers, cache-first for immutable assets, stale-while-revalidate for APIs, and elegant offline fallbacks with Vite PWA in Nuxt 3.',
        url: 'https://juanmiguelruiz.lat/articulos/pwa-offline-nuxt-nitro-workbox',
        datePublished: '2026-08-20',
        readTime: '8 min',
        tags: ['PWA', 'Nuxt 3', 'Workbox', 'Service Worker', 'Nitro']
      },
      {
        slug: 'geo-iao-optimizacion-motores-ia',
        title: 'Cómo estructurar tu web para motores de IA generativa (GEO/IAO) en 2026',
        titleEn: 'How to Structure Your Website for Generative AI Search Engines (GEO/IAO) in 2026',
        description: 'Más allá del SEO tradicional: cómo optimizar sitios web para ser citados y comprendidos por ChatGPT, Claude, Perplexity y Gemini usando llms.txt, JSON-LD estructurado y semántica modular.',
        descriptionEn: 'Beyond legacy SEO: how to optimize websites for citations and understanding across ChatGPT, Claude, Perplexity, and Gemini using llms.txt, structured JSON-LD graphs, and modular semantics.',
        url: 'https://juanmiguelruiz.lat/articulos/geo-iao-optimizacion-motores-ia',
        datePublished: '2026-08-22',
        readTime: '9 min',
        tags: ['GEO / IAO', 'AI SEO', 'Schema.org', 'llms.txt', 'AI Engines']
      }
    ],
    meta: {
      version: '1.0.0',
      updatedAt: '2026-08-24T00:00:00.000Z',
      targetAgents: [
        'ChatGPT',
        'ClaudeBot',
        'PerplexityBot',
        'Google-Extended',
        'OAI-SearchBot',
        'DeepSeek',
        'Generic-AI-Crawlers'
      ]
    }
  }

  // Validación estricta con Zod para garantizar cero fallas de integridad
  const validationResult = profileSchema.safeParse(profileData)
  if (!validationResult.success) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Error interno de validación del perfil',
      data: validationResult.error.format()
    })
  }

  return {
    success: true,
    data: validationResult.data,
    message: 'Profile data retrieved successfully',
    error: null
  }
})
