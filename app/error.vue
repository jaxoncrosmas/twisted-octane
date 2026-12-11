<template>
  <UApp>
    <div class="min-h-screen bg-[#050506] text-zinc-100 flex flex-col items-center justify-center px-4 py-12 font-sans selection:bg-red-600 selection:text-white">
      <div class="w-full max-w-md text-center rounded-2xl bg-black border border-zinc-800/90 px-6 py-10 sm:px-10 sm:py-12">
        <div class="mx-auto mb-6 flex justify-center">
          <img
            :src="brandLogos.icon.src1x"
            :srcset="brandLogos.icon.srcset"
            :width="brandLogos.icon.width"
            :height="brandLogos.icon.height"
            alt="Twisted Octane Moto Shed"
            class="w-28 h-28 rounded-lg object-contain border border-zinc-800"
          >
        </div>

        <p class="text-xs font-bold uppercase tracking-[0.2em] text-red-500 mb-2">
          Error {{ error?.statusCode || 404 }}
        </p>

        <h1 class="text-2xl sm:text-3xl font-black uppercase tracking-wider text-white mb-3">
          Page Not Found
        </h1>

        <p class="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8">
          The page you are looking for doesn't exist yet.
        </p>

        <UButton
          color="primary"
          size="lg"
          @click="handleError"
        >
          Back to Home
        </UButton>
      </div>
    </div>
  </UApp>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'
import { brandLogos } from '~/utils/brandImages'

defineProps<{
  error?: NuxtError
}>()

useHead({
  title: 'Page Not Found | Twisted Octane Moto Shed',
  htmlAttrs: {
    lang: 'en-CA'
  }
})

const handleError = () => clearError({ redirect: '/' })
</script>
