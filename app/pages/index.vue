<template>
  <div class="relative flex-1 flex flex-col justify-between overflow-hidden">
    <!-- Ambient crimson glow & subtle industrial backdrop -->
    <div
      class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(185,28,28,0.22)_0%,rgba(5,5,6,0.92)_52%,#050506_100%)]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 -z-10 h-80 w-80 sm:h-112 sm:w-112 rounded-full bg-red-700/15 blur-3xl"
      aria-hidden="true"
    />

    <!-- Main Coming Soon Section -->
    <section class="flex-1 flex items-center justify-center px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div class="w-full max-w-2xl mx-auto">
        <div class="relative overflow-hidden rounded-2xl bg-black border border-zinc-800/90 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)]">
          <!-- Racing-stripe top accent bar -->
          <div class="flex h-1 w-full" aria-hidden="true">
            <div class="flex-1 bg-red-700" />
            <div class="w-1/3 bg-zinc-100" />
            <div class="flex-1 bg-red-700" />
          </div>

          <div class="px-6 py-8 sm:px-10 sm:py-12 text-center">
            <!-- Status Badge -->
            <p class="inline-block rounded-full bg-zinc-950 border border-red-900/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-red-400 mb-6">
              Coming Soon
            </p>

            <!-- Primary Brand Logo (with text) -->
            <div class="mx-auto mb-6 flex justify-center">
              <img
                :src="brandLogos.withText.src1x"
                :srcset="brandLogos.withText.srcset"
                :width="brandLogos.withText.width"
                :height="brandLogos.withText.height"
                alt="Twisted Octane Moto Shed"
                fetchpriority="high"
                class="w-72 h-72 sm:w-96 sm:h-96 md:w-108 md:h-108 max-w-full object-contain select-none"
              >
            </div>

            <!-- Subtle divider -->
            <div class="mx-auto mb-6 h-px w-24 bg-gradient-to-r from-transparent via-red-700/80 to-transparent" aria-hidden="true" />

            <!-- Primary Heading -->
            <h1 class="text-2xl sm:text-4xl font-black uppercase tracking-wider leading-tight text-white mb-3">
              <span class="block">Twisted Octane</span>
              <span class="block">Moto Shed</span>
            </h1>

            <!-- Supporting Copy -->
            <p class="max-w-md mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed">
              Our website is currently in the works. Check back soon for more details.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Minimal Branded Footer (using icon-only logo) -->
    <footer class="py-5 px-4 border-t border-zinc-900 bg-black/60">
      <div class="max-w-2xl mx-auto flex items-center justify-center gap-3 text-xs sm:text-sm text-zinc-400">
        <img
          :src="brandLogos.icon.src1x"
          :srcset="brandLogos.icon.srcset"
          :width="brandLogos.icon.width"
          :height="brandLogos.icon.height"
          alt=""
          aria-hidden="true"
          loading="lazy"
          class="w-8 h-8 rounded object-cover border border-zinc-800 shrink-0"
        >
        <span class="font-medium text-zinc-300">&copy; {{ currentYear }} Twisted Octane Moto Shed</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { brandLogos } from '~/utils/brandImages'

const currentYear = new Date().getFullYear()

const pageTitle = 'Coming Soon'
const pageDescription = 'Twisted Octane Moto Shed — Our website is coming soon.'

useHead({
  title: pageTitle,
  link: [
    { rel: 'canonical', href: 'https://twistedoctane.ca/' }
  ]
})

useSeoMeta({
  title: pageTitle,
  ogTitle: 'Coming Soon | Twisted Octane Moto Shed',
  description: pageDescription,
  ogDescription: pageDescription,
  ogUrl: 'https://twistedoctane.ca/',
  ogImage: 'https://twistedoctane.ca/og-twisted-octane-moto-shed.jpg'
})

useSchemaOrg([
  defineWebSite({
    name: 'Twisted Octane Moto Shed',
    url: 'https://twistedoctane.ca'
  }),
  defineWebPage({
    name: 'Coming Soon | Twisted Octane Moto Shed',
    description: pageDescription
  })
])
</script>
