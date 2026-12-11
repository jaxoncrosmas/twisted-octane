# Twisted Octane Moto Shed

Static website for **Twisted Octane Moto Shed**, built with Nuxt 4 (SSG), Vue 3, Tailwind CSS v4, and `@nuxt/ui` v4 for Cloudflare Workers Static Assets.

**Primary Domain:** [https://twistedoctane.ca](https://twistedoctane.ca)

## Tech Stack

- **Framework**: [Nuxt 4](https://nuxt.com/) (`nuxt generate` pure SSG into `.output/public/`)
- **UI & Styling**: [Tailwind CSS v4](https://tailwindcss.com/), [`@nuxt/ui`](https://ui.nuxt.com/) v4, [`@nuxt/icon`](https://github.com/nuxt/icon)
- **SEO**: [`@nuxtjs/seo`](https://nuxtseo.com/) (currently configured with `indexable: false` for the Coming Soon launch page)
- **Hosting**: Cloudflare Workers Static Assets (`wrangler.jsonc` + `public/_headers`)
- **Tooling**: TypeScript, ESLint (`@nuxt/eslint`)

## Commands

```bash
# Install dependencies
npm install

# Start local development server (http://localhost:3000)
npm run dev

# Run ESLint
npm run lint

# Run TypeScript check
npm run typecheck

# Lint and generate static site (.output/public)
npm run generate

# Preview static production build locally
npm run preview
```
