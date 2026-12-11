// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt()
  .override('nuxt-link-checker/valid-route', {
    rules: {
      'link-checker/valid-route': 'off'
    }
  })
