<template>
  <UApp>
    <div class="min-h-screen bg-[#050506] text-zinc-100 flex flex-col font-sans selection:bg-red-600 selection:text-white overflow-x-hidden">
      <a
        href="#main-content"
        class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-red-600 focus:px-4 focus:py-2.5 focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <main id="main-content" class="flex-1 flex flex-col">
        <NuxtPage />
      </main>
    </div>
  </UApp>
</template>

<script setup lang="ts">
const siteName = 'Twisted Octane Moto Shed'

useHead({
  titleTemplate: `%s | ${siteName}`,
  htmlAttrs: {
    lang: 'en-CA'
  },
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
    { name: 'theme-color', content: '#050506' },
    { name: 'mobile-web-app-capable', content: 'yes' },
    { name: 'apple-mobile-web-app-capable', content: 'yes' },
    { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
    { name: 'apple-mobile-web-app-title', content: 'Twisted Octane' },
    { name: 'application-name', content: siteName },
    { name: 'msapplication-TileColor', content: '#050506' }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
    { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
    { rel: 'manifest', href: '/site.webmanifest' }
  ]
})

useSeoMeta({
  ogSiteName: siteName,
  ogLocale: 'en_CA',
  ogType: 'website',
  ogImage: 'https://twistedoctane.ca/og-twisted-octane-moto-shed.jpg',
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: siteName,
  twitterCard: 'summary_large_image',
  twitterImage: 'https://twistedoctane.ca/og-twisted-octane-moto-shed.jpg'
})
</script>
