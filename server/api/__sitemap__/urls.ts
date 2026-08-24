export default defineSitemapEventHandler(() => {
  return [
    { loc: '/', lastmod: new Date(), changefreq: 'daily', priority: 1.0 },
    { loc: '/sobre-mi', lastmod: new Date(), changefreq: 'weekly', priority: 0.8 },
    { loc: '/proyectos', lastmod: new Date(), changefreq: 'weekly', priority: 0.9 },
    { loc: '/articulos', lastmod: new Date(), changefreq: 'daily', priority: 0.9 },
    { loc: '/articulos/optimizacion-nuxt-3-core-web-vitals', lastmod: new Date(), changefreq: 'weekly', priority: 0.8 },
    { loc: '/articulos/animaciones-60fps-vue-animejs', lastmod: new Date(), changefreq: 'weekly', priority: 0.8 },
    { loc: '/articulos/pwa-offline-nuxt-nitro-workbox', lastmod: new Date(), changefreq: 'weekly', priority: 0.8 },
    { loc: '/articulos/geo-iao-optimizacion-motores-ia', lastmod: new Date(), changefreq: 'weekly', priority: 0.8 },
    { loc: '/contacto', lastmod: new Date(), changefreq: 'monthly', priority: 0.7 }
  ]
})