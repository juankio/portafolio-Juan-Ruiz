export interface ArticleSection {
  id: string
  title: string
  titleEn: string
  lead?: string
  leadEn?: string
  paragraphs: string[]
  paragraphsEn: string[]
  codeSnippet?: {
    language: string
    filename?: string
    code: string
  }
  callout?: {
    type: 'tip' | 'warning' | 'info' | 'architecture'
    title: string
    titleEn: string
    text: string
    textEn: string
  }
}

export interface Article {
  slug: string
  title: string
  titleEn: string
  description: string
  descriptionEn: string
  date: string
  dateModified?: string
  readTime: string
  readTimeEn: string
  tags: string[]
  keywords: string[]
  accentColor?: string
  sections: ArticleSection[]
}

export const technicalArticles: Article[] = [
  {
    slug: 'optimizacion-nuxt-3-core-web-vitals',
    title: 'Cómo optimizar Nuxt 3 y Tailwind para lograr 100/100 en Core Web Vitals',
    titleEn: 'How to Optimize Nuxt 3 and Tailwind for a 100/100 Core Web Vitals Score',
    description: 'Estrategias avanzadas de renderizado híbrido, optimización de fuentes sin FOUT, tree-shaking agresivo en Tailwind v4 y carga diferida de scripts para alcanzar puntuaciones perfectas en Lighthouse y PageSpeed.',
    descriptionEn: 'Advanced strategies for hybrid rendering, zero-FOUT font optimization, aggressive Tailwind v4 tree-shaking, and deferred script loading to achieve perfect 100/100 Lighthouse and PageSpeed scores.',
    date: '2026-08-15',
    dateModified: '2026-08-24',
    readTime: '7 min de lectura',
    readTimeEn: '7 min read',
    tags: ['Nuxt 3', 'Tailwind CSS', 'Web Vitals', 'Performance', 'SSR'],
    keywords: [
      'nuxt 3 core web vitals',
      'optimizacion nuxt 3',
      'tailwind css rendimiento',
      'lcp nuxt',
      'inp vue',
      'cls nuxt 3',
      'lighthouse 100 nuxt',
      'web performance 2026'
    ],
    accentColor: '#ef4444',
    sections: [
      {
        id: 'diagnostico-metricas',
        title: '1. Diagnóstico de Core Web Vitals en el Stack Nuxt 3',
        titleEn: '1. Diagnosing Core Web Vitals in the Nuxt 3 Stack',
        lead: 'Comprender los cuellos de botella reales entre SSR, hidratación del cliente y renderizado en el navegador.',
        leadEn: 'Understanding real bottlenecks across SSR, client hydration, and browser rendering.',
        paragraphs: [
          'En aplicaciones modernas con Nuxt 3, los tres pilares de Core Web Vitals (LCP, INP y CLS) suelen degradarse por patrones comunes: sobrecarga en el bundle de hidratación del cliente, fuentes web bloqueantes sin fallback de métricas exactas, y scripts de terceros ejecutándose en el hilo principal.',
          'Para LCP (Largest Contentful Paint < 1.2s), el objetivo es servir el HTML con el nodo visual crítico pre-renderizado desde el servidor Nitro y pre-cargar imágenes prioritarias con atributos fetchpriority="high" antes de que comience el análisis del DOM.',
          'Para INP (Interaction to Next Paint < 100ms), es imperativo evitar hidratar componentes estáticos que no requieren interactividad reactiva, fragmentando la ejecución de JavaScript en micro-tareas.'
        ],
        paragraphsEn: [
          'In modern Nuxt 3 web applications, Core Web Vitals (LCP, INP, and CLS) often degrade due to common pitfalls: excessive client hydration bundle sizes, render-blocking web fonts without exact metric fallbacks, and third-party scripts hogging the main thread.',
          'For LCP (Largest Contentful Paint < 1.2s), the goal is serving critical visual nodes pre-rendered via Nitro SSR and preloading hero assets with fetchpriority="high" before DOM parsing finishes.',
          'For INP (Interaction to Next Paint < 100ms), we must eliminate hydration on static components that require no reactive interactivity, breaking JS execution into micro-tasks.'
        ],
        callout: {
          type: 'architecture',
          title: 'Regla de Oro de Rendimiento',
          titleEn: 'Golden Rule of Performance',
          text: 'Si un componente solo muestra texto o estructura estática, no debe penalizar el bundle cliente. Usa islas o componentes de servidor cuando la interactividad no sea requerida.',
          textEn: 'If a component only displays text or static layout, it should never penalize the client bundle. Use island or server components when interactivity is unnecessary.'
        }
      },
      {
        id: 'optimizacion-fuentes-css',
        title: '2. Cero FOUT con @nuxt/fonts y Carga Crítica en Tailwind v4',
        titleEn: '2. Zero FOUT with @nuxt/fonts and Critical CSS in Tailwind v4',
        lead: 'Cómo eliminar el salto de diseño acumulado (CLS: 0.00) y acelerar el First Contentful Paint.',
        leadEn: 'How to eliminate Cumulative Layout Shift (CLS: 0.00) and accelerate First Contentful Paint.',
        paragraphs: [
          'El Cumulative Layout Shift (CLS) ocurre casi siempre por fuentes externas que cambian las dimensiones del texto tras descargarse. El módulo oficial @nuxt/fonts resuelve esto generando automáticamente métricas de ajuste (@font-face fallbacks con size-adjust, ascent-override y descent-override) que coinciden exactamente con la fuente de respaldo del sistema.',
          'En combinación con Tailwind CSS v4, el nuevo motor Rust compila CSS atómico con cero reglas no utilizadas y genera un subconjunto crítico ultra-ligero que se inyecta directamente en el <head> de la respuesta SSR.'
        ],
        paragraphsEn: [
          'Cumulative Layout Shift (CLS) is overwhelmingly caused by web fonts swapping dimensions upon download. The official @nuxt/fonts module resolves this by automatically generating exact font metric override fallbacks (size-adjust, ascent-override, and descent-override) matching system font geometry.',
          'Combined with Tailwind CSS v4, the new engine compiles atomic CSS with zero unused classes and generates an ultra-light critical subset delivered inline in the initial SSR payload.'
        ],
        codeSnippet: {
          language: 'typescript',
          filename: 'nuxt.config.ts',
          code: `export default defineNuxtConfig({
  modules: ['@nuxt/fonts', '@nuxt/image'],
  fonts: {
    families: [
      { name: 'Inter', provider: 'google', weights: [400, 600, 700] },
      { name: 'Bangers', provider: 'google', weights: [400] }
    ],
    defaults: {
      fallbacks: {
        'sans-serif': ['system-ui', 'Segoe UI', 'Roboto', 'Arial']
      },
      preload: true
    }
  },
  image: {
    format: ['webp', 'avif'],
    quality: 85
  }
})`
        }
      },
      {
        id: 'ssr-nitro-prerender',
        title: '3. Pre-renderizado Selectivo en Nitro y Defer de Scripts',
        titleEn: '3. Selective Pre-rendering in Nitro and Script Deferral',
        lead: 'Tiempos de respuesta Time to First Byte (TTFB) menores a 60ms en edge servers.',
        leadEn: 'Time to First Byte (TTFB) under 60ms on global edge servers.',
        paragraphs: [
          'Nitro permite combinar páginas estáticas pre-generadas (SSG) con rutas dinámicas SSR mediante routeRules. Al configurar nitro.prerender.routes para las páginas principales del portafolio o producto, el servidor web entrega archivos HTML puros pre-optimizados directamente desde CDN.',
          'Para scripts de analíticas o widgets no esenciales, se debe postergar su inyección hasta el evento idle del navegador usando requestIdleCallback o componentes auxiliares de carga diferida.'
        ],
        paragraphsEn: [
          'Nitro lets you blend static pre-rendered routes (SSG) with dynamic SSR routes via routeRules. By configuring nitro.prerender.routes for portfolio and content pages, your host serves raw pre-optimized HTML directly from edge CDNs.',
          'For analytics or non-essential third-party widgets, defer execution until the browser idle period using requestIdleCallback or lazy hydration wrappers.'
        ],
        codeSnippet: {
          language: 'javascript',
          filename: 'nuxt.config.js',
          code: `export default defineNuxtConfig({
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sobre-mi', '/proyectos', '/contacto', '/articulos']
    }
  },
  routeRules: {
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400'
      }
    }
  }
})`
        }
      },
      {
        id: 'conclusion-checklist',
        title: '4. Checklist de Producción para 100/100',
        titleEn: '4. Production Checklist for a Perfect 100/100',
        lead: 'Pasos concretos antes de desplegar tu aplicación Nuxt 3.',
        leadEn: 'Concrete validation steps before deploying your Nuxt 3 application.',
        paragraphs: [
          '1. Servir imágenes en formato AVIF/WebP con dimensiones explícitas (width y height) en el componente NuxtImg.',
          '2. Preconectar orígenes externos críticos (fuentes, CDN de imágenes) en nuxt.config app.head.',
          '3. Habilitar compresión Brotli/Gzip en el servidor o CDN de borde.',
          '4. Auditar el tamaño del bundle con npx nuxi analyze para eliminar librerías duplicadas o de excesivo peso en runtime.'
        ],
        paragraphsEn: [
          '1. Serve AVIF/WebP image formats with explicit width and height on NuxtImg elements.',
          '2. Preconnect critical external origins (fonts, image CDNs) in nuxt.config app.head.',
          '3. Enable Brotli/Gzip compression on your hosting edge tier.',
          '4. Audit bundle size via npx nuxi analyze to strip duplicate or heavy runtime libraries.'
        ]
      }
    ]
  },
  {
    slug: 'animaciones-60fps-vue-animejs',
    title: 'Animaciones a 60 FPS en interfaces Vue 3 con Anime.js sin sobrecargar el DOM',
    titleEn: '60 FPS Animations in Vue 3 Interfaces with Anime.js Without DOM Thrashing',
    description: 'Técnicas para orquestar micro-interacciones complejas y efectos cinéticos en el ecosistema Vue 3. Cómo evitar el layout thrashing, aprovechar transforms acelerados por GPU y coordinar timelines reactivos con lifecycle hooks.',
    descriptionEn: 'Techniques for orchestrating complex micro-interactions and kinetic effects in the Vue 3 ecosystem. Avoid layout thrashing, leverage GPU composite layers, and sync reactive timelines with lifecycle hooks.',
    date: '2026-08-18',
    dateModified: '2026-08-24',
    readTime: '6 min de lectura',
    readTimeEn: '6 min read',
    tags: ['Vue 3', 'Anime.js', 'Motion UI', 'Performance', 'Animation'],
    keywords: [
      'animejs vue 3',
      'animaciones 60fps vue',
      'micro-interacciones vue',
      'motion design nuxt',
      'layout thrashing vue',
      'requestanimationframe vue 3',
      'composables animejs'
    ],
    accentColor: '#10b981',
    sections: [
      {
        id: 'el-problema-del-layout-thrashing',
        title: '1. Anatomía del Rendimiento: Por qué 60 FPS requieren Compositing',
        titleEn: '1. Performance Anatomy: Why 60 FPS Requires GPU Compositing',
        lead: 'Evitar recalcular geometría (Reflow) y repintado (Repaint) en cada frame.',
        leadEn: 'Avoiding geometry reflows and repaints during each animation frame.',
        paragraphs: [
          'Cuando el motor JavaScript anima propiedades como top, left, width o margin, el navegador se ve forzado a recalcular el árbol de diseño (Layout/Reflow) y re-renderizar los píxeles (Paint) para cada frame. En pantallas de 60Hz o 120Hz, esto consume el presupuesto de 16.6ms o 8.3ms por cuadro, causando micro-cortes y jank.',
          'La solución arquitectónica es limitar estrictamente las animaciones a propiedades procesadas en la capa de composición de la GPU: transform (translate3d, scale, rotate) y opacity. Anime.js sobresale aquí gracias a su motor de interpolación matemática optimizado.'
        ],
        paragraphsEn: [
          'When JavaScript animates properties like top, left, width, or margin, the browser is forced into full Layout and Paint recalculations for every single frame. On 60Hz or 120Hz displays, this quickly exhausts the 16.6ms or 8.3ms frame budget, producing stutter and frame drops.',
          'The architectural solution is restricting continuous motion to GPU composite layers: transform (translate3d, scale, rotate) and opacity. Anime.js shines in this arena due to its lightweight mathematical interpolation engine.'
        ],
        callout: {
          type: 'tip',
          title: 'Regla del Frame Budget',
          titleEn: 'Frame Budget Rule',
          text: 'Nunca animes height o width para colapsar paneles o menús. Usa scaleY() o transform combinados con transform-origin para lograr 60 FPS constantes.',
          textEn: 'Never animate height or width to collapse accordions or modals. Use scaleY() or transform-origin transforms to lock solid 60 FPS.'
        }
      },
      {
        id: 'composable-use-anime',
        title: '2. Encapsulación Limpia: El Composable useAnime',
        titleEn: '2. Clean Encapsulation: The useAnime Composable',
        lead: 'Ciclo de vida sincronizado con onMounted y limpieza estricta en onUnmounted.',
        leadEn: 'Lifecycle synchronization with onMounted and strict cleanup in onUnmounted.',
        paragraphs: [
          'En Vue 3 Composition API, las instancias de animación no deben crearse libremente en el setup. Deben vincularse a referencias reactivas (ref) del DOM después de que el elemento esté montado, y detenerse activamente antes de que el componente sea destruido para prevenir fugas de memoria (memory leaks).'
        ],
        paragraphsEn: [
          'In Vue 3 Composition API, animation instances should not be scattered loosely inside setup. They must attach to reactive DOM template refs after mounting, and be explicitly paused and destroyed on unmount to prevent memory leaks.'
        ],
        codeSnippet: {
          language: 'typescript',
          filename: 'composables/useAnime.ts',
          code: `import anime, { type AnimeParams, type AnimeInstance } from 'animejs'
import { ref, onMounted, onUnmounted, type Ref } from 'vue'

export function useAnime(targetRef: Ref<HTMLElement | null>, options: AnimeParams) {
  const animation = ref<AnimeInstance | null>(null)

  onMounted(() => {
    if (targetRef.value) {
      animation.value = anime({
        targets: targetRef.value,
        ...options
      })
    }
  })

  onUnmounted(() => {
    if (animation.value) {
      animation.value.pause()
      anime.remove(targetRef.value)
    }
  })

  return { animation }
}`
        }
      },
      {
        id: 'stagger-micro-interacciones',
        title: '3. Stagger Cinético y Respeto a prefers-reduced-motion',
        titleEn: '3. Kinetic Stagger and prefers-reduced-motion Compliance',
        lead: 'Diseño accesible y micro-interacciones que mejoran la experiencia de usuario.',
        leadEn: 'Accessible motion design and micro-interactions that elevate user experience.',
        paragraphs: [
          'El efecto stagger (aparición escalonada de elementos de una lista o tarjetas) otorga dinamismo y ritmo visual a las interfaces. Con Anime.js, la función anime.stagger(50, { start: 100, easing: "easeOutQuad" }) calcula los desfases sin necesidad de CSS manual complejo.',
          'Es un requisito innegociable de accesibilidad (a11y) comprobar window.matchMedia("(prefers-reduced-motion: reduce)"). Si el usuario tiene activada la reducción de movimiento en su sistema operativo, las animaciones deben resolverse instantáneamente sin transiciones cinéticas.'
        ],
        paragraphsEn: [
          'Stagger effects (sequential entrance of list items or project cards) infuse rhythm and polish into digital interfaces. With Anime.js, anime.stagger(50, { start: 100, easing: "easeOutQuad" }) computes clean millisecond offsets with zero CSS boilerplate.',
          'Accessibility (a11y) mandates checking window.matchMedia("(prefers-reduced-motion: reduce)"). If the user prefers reduced motion, animations must resolve immediately without spatial transforms.'
        ],
        codeSnippet: {
          language: 'typescript',
          filename: 'components/StreetCardList.vue',
          code: `const animateCards = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  anime({
    targets: '.stagger-card',
    translateY: [24, 0],
    opacity: [0, 1],
    delay: anime.stagger(60, { start: 150 }),
    easing: 'cubicBezier(0.22, 1, 0.36, 1)',
    duration: 650
  })
}`
        }
      },
      {
        id: 'resumen-motion',
        title: '4. Principios de Motion UI de Alto Rendimiento',
        titleEn: '4. High-Performance Motion UI Principles',
        lead: 'Buenas prácticas para mantener interfaces ultra-reactivas.',
        leadEn: 'Best practices for keeping UI interactions ultra-responsive.',
        paragraphs: [
          '1. Utiliza will-change con moderación únicamente en elementos que se van a animar activamente durante el hover o scroll.',
          '2. Mantén duraciones entre 200ms y 400ms para micro-interacciones de feedback y hasta 600ms para transiciones de pantalla completa.',
          '3. Combina Anime.js con curvas cúbicas personalizadas (spring physics) para que el movimiento se sienta orgánico y táctil.'
        ],
        paragraphsEn: [
          '1. Apply will-change sparingly and only on elements actively transitioning during hover or scroll events.',
          '2. Keep interaction durations between 200ms and 400ms for UI feedback, and up to 600ms for full-page entrances.',
          '3. Combine Anime.js with custom cubic-bezier curves (spring easing) for tactile and organic movement.'
        ]
      }
    ]
  },
  {
    slug: 'pwa-offline-nuxt-nitro-workbox',
    title: 'Arquitectura PWA offline en producción con Nitro y Workbox',
    titleEn: 'Production Offline PWA Architecture with Nuxt 3, Nitro, and Workbox',
    description: 'Guía paso a paso para implementar Service Workers resilientes, cache-first para assets inmutables, stale-while-revalidate para APIs y fallback offline elegante con Vite PWA en Nuxt 3.',
    descriptionEn: 'Step-by-step guide to deploying resilient Service Workers, cache-first for immutable assets, stale-while-revalidate for APIs, and elegant offline fallbacks with Vite PWA in Nuxt 3.',
    date: '2026-08-20',
    dateModified: '2026-08-24',
    readTime: '8 min de lectura',
    readTimeEn: '8 min read',
    tags: ['PWA', 'Nuxt 3', 'Workbox', 'Service Worker', 'Nitro'],
    keywords: [
      'pwa nuxt 3',
      'vite-pwa nuxt',
      'workbox offline caching',
      'service worker nitro',
      'pwa produccion',
      'offline first vue',
      'background sync pwa'
    ],
    accentColor: '#fbbf24',
    sections: [
      {
        id: 'fundamentos-pwa-nitro',
        title: '1. El Ciclo de Vida del Service Worker en Nuxt 3',
        titleEn: '1. The Service Worker Lifecycle in Nuxt 3',
        lead: 'Construyendo aplicaciones web que funcionan sin conexión con experiencia nativa.',
        leadEn: 'Engineering offline-first web applications with true native feel.',
        paragraphs: [
          'Una Progressive Web App (PWA) de nivel de producción no se limita a tener un archivo manifest.json para ser instalable. Su verdadero poder reside en un Service Worker programado para interceptar peticiones de red (Fetch Events), servir recursos desde Cache Storage y gestionar caídas de conectividad de forma invisible para el usuario.',
          'En el ecosistema Nuxt 3, el módulo @vite-pwa/nuxt se integra con el pipeline de construcción de Vite y el servidor Nitro, pre-cacheando el App Shell y generando estrategias de runtime caching parametrizadas con Workbox.'
        ],
        paragraphsEn: [
          'A production-grade Progressive Web App (PWA) goes far beyond having a simple manifest.json file for installability. Its real power lies in a finely tuned Service Worker intercepting network Fetch events, serving assets instantly from Cache Storage, and managing offline scenarios transparently.',
          'Within Nuxt 3, the @vite-pwa/nuxt module integrates directly into the Vite build and Nitro runtime, precaching the application shell and generating runtime caching rules with Workbox.'
        ],
        callout: {
          type: 'info',
          title: 'App Shell vs Contenido Dinámico',
          titleEn: 'App Shell vs Dynamic Content',
          text: 'El App Shell (HTML, CSS crítico, JS de la app) debe servirse mediante CacheFirst. Las APIs dinámicas deben usar StaleWhileRevalidate con límites estrictos de expiración.',
          textEn: 'The App Shell (HTML, critical CSS, core JS) must use CacheFirst. Dynamic APIs should rely on StaleWhileRevalidate with strict TTL limits.'
        }
      },
      {
        id: 'estrategias-workbox-config',
        title: '2. Configuración de Estrategias de Caché con Workbox',
        titleEn: '2. Configuring Workbox Cache Strategies',
        lead: 'Cómo cachear fuentes, imágenes y respuestas JSON de la API.',
        leadEn: 'How to cache web fonts, images, and JSON API payloads.',
        paragraphs: [
          'Diferentes recursos requieren diferentes políticas de persistencia. Los assets estáticos generados por Nuxt incluyen hashes inmutables en su nombre de archivo, lo que permite cachearlos agresivamente con CacheFirst por hasta un año.',
          'Para fuentes de Google o CDNs externas, StaleWhileRevalidate permite servir la versión local al instante mientras se comprueba en segundo plano si existe una actualización.'
        ],
        paragraphsEn: [
          'Different assets demand tailored persistence policies. Nuxt build artifacts contain immutable content hashes, enabling aggressive CacheFirst strategies with up to 1-year expiration.',
          'For external fonts and third-party CDNs, StaleWhileRevalidate delivers the cached local copy instantly while validating updates in the background.'
        ],
        codeSnippet: {
          language: 'typescript',
          filename: 'nuxt.config.ts',
          code: `export default defineNuxtConfig({
  modules: ['@vite-pwa/nuxt'],
  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'Juan Miguel Ruiz | Software Engineer',
      short_name: 'Juan Miguel',
      theme_color: '#ef4444',
      background_color: '#0f172a',
      display: 'standalone',
      start_url: '/'
    },
    workbox: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,png,svg,ico,woff2}'],
      runtimeCaching: [
        {
          urlPattern: /^https:\\/\\/fonts\\.googleapis\\.com\\/.*/i,
          handler: 'CacheFirst',
          options: {
            cacheName: 'google-fonts-cache',
            expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 }
          }
        },
        {
          urlPattern: /^https:\\/\\/api\\.github\\.com\\/.*/i,
          handler: 'StaleWhileRevalidate',
          options: {
            cacheName: 'github-api-cache',
            expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 2 }
          }
        }
      ]
    }
  }
})`
        }
      },
      {
        id: 'detector-estado-offline',
        title: '3. Detección Reactiva de Conexión en Vue 3',
        titleEn: '3. Reactive Network State Detection in Vue 3',
        lead: 'Informar al usuario de cambios de red y sincronizar datos en segundo plano.',
        leadEn: 'Informing users of network transitions and syncing state seamlessly.',
        paragraphs: [
          'Utilizando los eventos nativos online y offline del navegador junto con la reactividad de Vue 3 (o el composable useNetwork de @vueuse/core), podemos mostrar indicadores de estado sutiles y almacenar peticiones pendientes en IndexedDB para transmitirlas cuando la conexión se restablezca.'
        ],
        paragraphsEn: [
          'By leveraging native online and offline browser events alongside Vue 3 reactivity (or useNetwork from @vueuse/core), we can render subtle UI badges and queue offline requests inside IndexedDB to synchronize upon reconnection.'
        ],
        codeSnippet: {
          language: 'typescript',
          filename: 'composables/useNetworkStatus.ts',
          code: `import { ref, onMounted, onUnmounted } from 'vue'

export function useNetworkStatus() {
  const isOnline = ref(true)

  const updateStatus = () => {
    isOnline.value = navigator.onLine
  }

  onMounted(() => {
    isOnline.value = navigator.onLine
    window.addEventListener('online', updateStatus)
    window.addEventListener('offline', updateStatus)
  })

  onUnmounted(() => {
    window.removeEventListener('online', updateStatus)
    window.removeEventListener('offline', updateStatus)
  })

  return { isOnline }
}`
        }
      },
      {
        id: 'resumen-pwa',
        title: '4. Checklist de Validación PWA para Producción',
        titleEn: '4. Production PWA Validation Checklist',
        lead: 'Garantizar compatibilidad completa en iOS Safari, Android Chrome y Desktop.',
        leadEn: 'Ensuring total compatibility across iOS Safari, Android Chrome, and Desktop.',
        paragraphs: [
          '1. Incluir iconos maskable y estándar de 192x192 y 512x512 en el manifest.',
          '2. Configurar meta tags específicos para iOS: apple-mobile-web-app-capable y apple-touch-icon.',
          '3. Validar que la navegación fuera de línea cargue la página de fallback sin errores de red.',
          '4. Probar la actualización suave del Service Worker cuando se publica una nueva versión de la aplicación.'
        ],
        paragraphsEn: [
          '1. Include both maskable and standard 192x192 and 512x512 icon assets in the manifest.',
          '2. Configure iOS-specific tags: apple-mobile-web-app-capable and apple-touch-icon.',
          '3. Verify that offline navigation successfully serves the cached App Shell without network crashes.',
          '4. Test seamless Service Worker background updates when deploying a new release.'
        ]
      }
    ]
  },
  {
    slug: 'geo-iao-optimizacion-motores-ia',
    title: 'Cómo estructurar tu web para motores de IA generativa (GEO/IAO) en 2026',
    titleEn: 'How to Structure Your Website for Generative AI Search Engines (GEO/IAO) in 2026',
    description: 'Más allá del SEO tradicional: cómo optimizar sitios web para ser citados y comprendidos por ChatGPT, Claude, Perplexity y Gemini usando llms.txt, JSON-LD estructurado y semántica modular.',
    descriptionEn: 'Beyond legacy SEO: how to optimize websites for citations and understanding across ChatGPT, Claude, Perplexity, and Gemini using llms.txt, structured JSON-LD graphs, and modular semantics.',
    date: '2026-08-22',
    dateModified: '2026-08-24',
    readTime: '9 min de lectura',
    readTimeEn: '9 min read',
    tags: ['GEO / IAO', 'AI SEO', 'Schema.org', 'llms.txt', 'AI Engines'],
    keywords: [
      'geo generative engine optimization',
      'iao ai search optimization',
      'llms txt standard',
      'schema org techarticle',
      'chatgpt bot indexing',
      'claude bot seo',
      'perplexity optimization'
    ],
    accentColor: '#22d3ee',
    sections: [
      {
        id: 'que-es-geo-iao',
        title: '1. El Cambio de Paradigma: De Motores de Búsqueda a Motores de Respuesta',
        titleEn: '1. The Paradigm Shift: From Search Engines to Answer Engines',
        lead: 'Por qué los algoritmos de IA no leen tu web como Googlebot de 2015.',
        leadEn: 'Why AI algorithms ingest your website differently than legacy web crawlers.',
        paragraphs: [
          'Los usuarios están cambiando la forma en que buscan soluciones técnicas y contratan profesionales. En lugar de buscar palabras clave aisladas en Google, le preguntan a modelos de lenguaje como Claude, ChatGPT o Perplexity: "¿Quién es el mejor desarrollador Nuxt 3 para construir una PWA en Colombia?" o "¿Cómo resolver este error de SSR en Nitro?".',
          'La Optimización para Motores Generativos (GEO - Generative Engine Optimization) e IAO (AI Search Optimization) es la disciplina de diseñar la arquitectura, metadata y contenido de un sitio web para que los agentes y modelos RAG puedan extraer hechos verificables, atribuir fuentes y citar tu URL con alta confianza.'
        ],
        paragraphsEn: [
          'Users are drastically shifting how they discover technical solutions and talent. Instead of typing fragmented keywords into legacy search engines, they query conversational models like Claude, ChatGPT, or Perplexity: "Who is an expert Nuxt 3 engineer to build an offline PWA in Colombia?" or "How to solve this SSR hydration issue in Nitro?".',
          'Generative Engine Optimization (GEO) and AI Search Optimization (IAO) comprise the architectural discipline of structuring web metadata, semantics, and facts so RAG agents can extract verifiable truth, attribute sources, and cite your URLs with high authority.'
        ],
        callout: {
          type: 'architecture',
          title: 'El Factor de Densidad de Hechos (Fact Density)',
          titleEn: 'The Fact Density Factor',
          text: 'Los LLMs penalizan el texto de relleno ("fluff"). Prefieren estructuras claras con especificaciones numéricas, tecnologías nombradas explícitamente y relaciones sujeto-verbo-objeto directas.',
          textEn: 'LLMs penalize marketing fluff. They prioritize dense factual structures with concrete numbers, explicitly named technologies, and direct subject-verb-predicate assertions.'
        }
      },
      {
        id: 'estandar-llms-txt',
        title: '2. Implementación del Estándar llms.txt y llms-full.txt',
        titleEn: '2. Implementing the llms.txt and llms-full.txt Standard',
        lead: 'Proporcionar una vía rápida y curada para la ingestión de contexto en modelos de lenguaje.',
        leadEn: 'Providing a curated, ultra-fast context ingestion highway for language models.',
        paragraphs: [
          'El archivo /llms.txt actúa como el robots.txt de la era de la IA. Es un archivo en formato Markdown plano ubicado en la raíz del dominio que resume la entidad, las secciones clave del sitio y los enlaces hacia documentación detallada (/llms-full.txt).',
          'Esto reduce el consumo de tokens y errores de alucinación cuando un agente web como PerplexityBot o ClaudeBot rastrea tu dominio.'
        ],
        paragraphsEn: [
          'The /llms.txt file is the robots.txt of the AI generation. It is a clean Markdown document served at the root domain summarizing identity, core offerings, key URLs, and deeper documentation links (/llms-full.txt).',
          'This drastically minimizes token ingestion overhead and hallucination rates when AI crawlers like PerplexityBot or ClaudeBot parse your domain.'
        ],
        codeSnippet: {
          language: 'markdown',
          filename: 'public/llms.txt',
          code: `# Juan Miguel Ruiz - Full-Stack Software Engineer

> Full-Stack Software Engineer based in Colombia specializing in Vue 3, Nuxt 3, and high-performance web systems.

## Navigation & Sections
- [Inicio](https://juanmiguelruiz.lat/): Portfolio overview and value proposition.
- [Sobre mí](https://juanmiguelruiz.lat/sobre-mi): Technical background, stack, and education.
- [Proyectos](https://juanmiguelruiz.lat/proyectos): Web applications, PWAs, and production repos.
- [Artículos](https://juanmiguelruiz.lat/articulos): Deep technical architecture articles.
- [Contacto](https://juanmiguelruiz.lat/contacto): Direct brief submission and hiring inquiries.`
        }
      },
      {
        id: 'schema-org-grafos-jsonld',
        title: '3. Grafos de Conocimiento JSON-LD Multi-Entidad con Schema.org',
        titleEn: '3. Multi-Entity Schema.org JSON-LD Knowledge Graphs',
        lead: 'Conectar Person, WebSite, TechArticle y ProfessionalService en un solo @graph.',
        leadEn: 'Interlinking Person, WebSite, TechArticle, and ProfessionalService in a single @graph.',
        paragraphs: [
          'Los motores generativos construyen mapas de entidades basados en ontologías reconocidas. Inyectar múltiples bloques <script type="application/ld+json"> inconexos genera fragmentación. La mejor práctica es utilizar un único @graph estructurado que vincule al autor con sus artículos, servicios y perfiles sociales (sameAs).'
        ],
        paragraphsEn: [
          'Generative engines construct entity graphs based on recognized web ontologies. Emitting isolated <script type="application/ld+json"> fragments hinders context linking. The best practice is using a unified @graph schema linking the Person entity to authored articles, services, and verified social profiles (sameAs).'
        ],
        codeSnippet: {
          language: 'typescript',
          filename: 'composables/useAppSchema.ts',
          code: `export function getTechArticleSchema(siteUrl: string, article: TechArticleInput) {
  return {
    '@type': 'TechArticle',
    '@id': \`\${siteUrl}/articulos/\${article.slug}/#article\`,
    headline: article.headline,
    description: article.description,
    inLanguage: article.inLanguage || 'es',
    author: {
      '@type': 'Person',
      '@id': \`\${siteUrl}/#person\`,
      name: 'Juan Miguel Ruiz Supelano'
    },
    publisher: {
      '@type': 'Person',
      '@id': \`\${siteUrl}/#person\`
    }
  }
}`
        }
      },
      {
        id: 'estrategia-futuro-iao',
        title: '4. Checklist para Dominar GEO e IAO en 2026',
        titleEn: '4. Checklist to Master GEO and IAO in 2026',
        lead: 'Directivas técnicas esenciales para la web del futuro.',
        leadEn: 'Essential technical directives for modern web architecture.',
        paragraphs: [
          '1. Configurar robots.txt permitiendo expresamente los User-Agents de IA: GPTBot, ClaudeBot, PerplexityBot, Applebot-Extended y OAI-SearchBot.',
          '2. Publicar un endpoint estructurado en JSON (/about.json) que sirva tu perfil profesional o catálogo de servicios validado con Zod.',
          '3. Redactar artículos técnicos con estructura diáfana (H1, H2, H3, snippets de código y callouts) amigables para algoritmos RAG.',
          '4. Mantener canonicals absolutos y fechas de publicación y modificación precisas (datePublished, dateModified).'
        ],
        paragraphsEn: [
          '1. Configure robots.txt to explicitly allow AI User-Agents: GPTBot, ClaudeBot, PerplexityBot, Applebot-Extended, and OAI-SearchBot.',
          '2. Expose a machine-readable JSON endpoint (/about.json) serving your verified profile or service catalog validated with Zod.',
          '3. Author technical write-ups with clear semantic structure (H1, H2, H3, code snippets, callouts) optimized for RAG chunking.',
          '4. Maintain absolute canonical URLs alongside accurate ISO datePublished and dateModified timestamps.'
        ]
      }
    ]
  }
]

export function getAllArticles(): Article[] {
  return technicalArticles
}

export function getArticleBySlug(slug: string): Article | undefined {
  return technicalArticles.find(article => article.slug === slug)
}

export const useArticles = () => {
  return {
    articles: technicalArticles,
    getAllArticles,
    getArticleBySlug
  }
}
