import { defineOrganization } from 'nuxt-schema-org/schema'

const siteMeta = {
  url: 'https://twistedoctane.ca',
  name: 'Twisted Octane Moto Shed',
  description: 'Twisted Octane Moto Shed — Website coming soon.',
  locale: 'en-CA'
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devServer: {
    host: 'localhost'
  },
  nitro: {
    preset: 'static'
  },
  css: ['~/assets/css/main.css'],
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxtjs/seo'
  ],
  ui: {
    colorMode: false,
    fonts: false
  },
  site: {
    url: siteMeta.url,
    name: siteMeta.name,
    description: siteMeta.description,
    defaultLocale: siteMeta.locale,
    // Flip to `true` once the full website is ready for search engines
    indexable: false
  },
  sitemap: {
    zeroRuntime: true
  },
  schemaOrg: {
    identity: defineOrganization({
      name: siteMeta.name,
      url: siteMeta.url,
      description: siteMeta.description,
      logo: {
        '@type': 'ImageObject',
        url: `${siteMeta.url}/android-chrome-512x512.png`,
        width: 512,
        height: 512
      },
      image: {
        '@type': 'ImageObject',
        url: `${siteMeta.url}/og-twisted-octane-moto-shed.jpg`,
        width: 1200,
        height: 630
      }
    })
  },
  aiReady: false,
  skewProtection: false,
  ogImage: false,
  icon: {
    clientBundle: {
      scan: {
        globInclude: ['app/**/*.{vue,ts}']
      },
      sizeLimitKb: 256
    },
    serverBundle: 'local'
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  telemetry: false
})
