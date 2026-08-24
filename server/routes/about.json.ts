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
    twitter: z.string().url()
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
      twitter: 'https://twitter.com/juankiodev'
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
