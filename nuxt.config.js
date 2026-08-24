// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  future: { compatibilityVersion: 4 },
  ssr: true,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  srcDir: '.',
  modules: [
    '@nuxt/image', 
    '@nuxt/ui', 
    'lenis/nuxt', 
    '@nuxt/fonts',
    '@vite-pwa/nuxt',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots'
  ],
  robots: {
    groups: [
      {
        userAgent: ['*'],
        allow: '/',
      },
      {
        userAgent: [
          'GPTBot',
          'ClaudeBot',
          'PerplexityBot',
          'Google-Extended',
          'OAI-SearchBot',
          'Applebot-Extended',
          'Diffbot',
          'ChatGPT-User'
        ],
        allow: '/',
      }
    ]
  },
  routeRules: {
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'SAMEORIGIN',
        'X-XSS-Protection': '1; mode=block',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=(self)',
        'X-Robots-Tag': 'all, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      }
    },
    '/api/**': {
      cors: true,
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      }
    },
    '/about.json': {
      cors: true,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
        'X-Robots-Tag': 'all, max-image-preview:large, max-snippet:-1'
      }
    },
    '/llms.txt': {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=86400, s-maxage=604800',
        'X-Robots-Tag': 'all, max-snippet:-1'
      }
    },
    '/llms-full.txt': {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=86400, s-maxage=604800',
        'X-Robots-Tag': 'all, max-snippet:-1'
      }
    },
    '/sitemap.xml': {
      headers: {
        'X-Robots-Tag': 'all, max-snippet:-1'
      }
    },
    '/robots.txt': {
      headers: {
        'X-Robots-Tag': 'all, max-snippet:-1'
      }
    }
  },
  site: {
    url: 'https://juanmiguelruiz.lat',
    name: 'Juan Miguel Ruiz | Desarrollador Web'
  },
  sitemap: {
    sources: [
      '/api/__sitemap__/urls'
    ],
    exclude: [
      '/api/**'
    ]
  },
  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'Juan Miguel Ruiz | Portafolio',
      short_name: 'Juan Miguel',
      description: 'Portafolio de Juan Miguel Ruiz, Desarrollador Web y Creador de Páginas Rápidas en Colombia.',
      theme_color: '#ef4444',
      background_color: '#0f172a',
      display: 'standalone',
      start_url: '/',
      lang: 'es',
      icons: [
        {
          src: '/icons/pwa-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: '/icons/pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any maskable'
        }
      ]
    },
    workbox: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,png,svg,ico}']
    },
    client: {
      installPrompt: true
    },
    devOptions: {
      enabled: false
    }
  },
  image: {
    domains: ['opengraph.githubassets.com', 'avatars.githubusercontent.com', 's.wordpress.com']
  },
  ui: {
    fonts: false
  },
  icon: {
    provider: 'server',
    fallbackToApi: false,
    serverBundle: {
      collections: ['heroicons', 'ph', 'lucide', 'circle-flags', 'simple-icons']
    }
  },
  components: [{ path: '~/components', pathPrefix: false }],
  css: ['~/assets/css/tailwind.css'],
  runtimeConfig: {
    resendApiKey: process.env.RESEND_API_KEY || '',
    resendFrom: process.env.RESEND_FROM || 'Portafolio <portafolio@example.com>',
    resendFallbackFrom: process.env.RESEND_FALLBACK_FROM || '',
    contactTo: process.env.CONTACT_EMAIL || 'contacto@juanmiguel.dev',
    public: {
      siteUrl: 'https://juanmiguelruiz.lat'
    }
  },
  app: {
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'author', content: 'Juan Miguel Ruiz' },
        { name: 'theme-color', content: '#ef4444' },
        { name: 'google-site-verification', content: 'RLgwbyq0cBTAEwSW7SSmuT7Z81h3BgOYhW-N4C3h1pg' },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { name: 'googlebot', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { name: 'bingbot', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { name: 'GPTBot', content: 'index, follow' },
        { name: 'ClaudeBot', content: 'index, follow' },
        { name: 'PerplexityBot', content: 'index, follow' },
        { name: 'Google-Extended', content: 'index, follow' },
        { name: 'OAI-SearchBot', content: 'index, follow' },
        { name: 'geo.region', content: 'CO-MET' },
        { name: 'geo.placename', content: 'Villavicencio, Meta, Colombia' },
        { name: 'geo.position', content: '4.1420;-73.6266' },
        { name: 'ICBM', content: '4.1420, -73.6266' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', href: '/icons/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/icons/favicon-16x16.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icons/pwa-192x192.png' },
        { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/icons/pwa-512x512.png' },
        { rel: 'shortcut icon', href: '/icons/favicon-32x32.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/icons/apple-touch-icon.png' },
        { rel: 'apple-touch-icon', sizes: '512x512', href: '/icons/pwa-512x512.png' }
      ]
    }
  },
  experimental: {
    appManifest: false,
    inlineSSRStyles: false
  },
  nitro: {
    prerender: {
      routes: [
        '/',
        '/sobre-mi',
        '/proyectos',
        '/articulos',
        '/articulos/optimizacion-nuxt-3-core-web-vitals',
        '/articulos/animaciones-60fps-vue-animejs',
        '/articulos/pwa-offline-nuxt-nitro-workbox',
        '/articulos/geo-iao-optimizacion-motores-ia',
        '/contacto',
        '/llms.txt',
        '/llms-full.txt',
        '/about.json'
      ]
    }
  }
})
