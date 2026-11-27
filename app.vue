<script setup lang="ts">
import * as uiLocales from '@nuxt/ui/locale'
import { useI18n } from '~/composables/useI18n'
import { useAppSchema } from '~/composables/useAppSchema'

const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string) || 'https://juanmiguelruiz.lat'

const { locale, t } = useI18n()
const { getWebSiteSchema, createSchemaGraph } = useAppSchema()

const availableLocales = [uiLocales.es, uiLocales.en]
const currentLocale = computed(() => availableLocales.find(item => item.code === locale.value) || uiLocales.en)
const { isLight } = useThemeMode()

const lenisOptions = {
  duration: 1.0,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 1.05,
  touchMultiplier: 1.8,
  lerp: 0.12,
}

// Inyectar script blocking en <head> del HTML y Schema.org global de WebSite
useHead({
  htmlAttrs: {
    lang: computed(() => locale.value || 'es'),
  },
  script: [
    {
      key: 'theme-init',
      innerHTML: `(function(){try{if(localStorage.getItem('theme-mode')==='light'){document.documentElement.classList.add('theme-light')}}catch(e){}})()`,
    },
    // El splash muere anclado a DOMContentLoaded, no a la hidratación: en dev la cascada de módulos Vite retrasa el montaje ~1s y el usuario no debe esperarla.
    {
      key: 'splash-retire',
      innerHTML: `(function(){try{var r=function(){setTimeout(function(){document.documentElement.classList.add('splash-retired')},250)};if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',r,{once:true})}else{r()}}catch(e){}})()`,
    },
    {
      key: 'global-schema-website',
      type: 'application/ld+json',
      innerHTML: computed(() => JSON.stringify(
        createSchemaGraph([
          getWebSiteSchema(siteUrl, t)
        ])
      ))
    }
  ]
})

</script>

<template>
  <UApp :locale="currentLocale">
    <AppLoader />
    <NuxtLoadingIndicator color="var(--color-accent)" :height="3" />
    <VueLenis root :options="lenisOptions">
      <NuxtLayout>
        <NuxtPage :transition="{ name: 'page', mode: 'out-in' }" />
      </NuxtLayout>
    </VueLenis>
  </UApp>
</template>

