export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  devServer: { port: 3010 },
  css: ['@fontsource-variable/inter-tight', '~/assets/scss/app.scss'],
  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'robots', content: 'noindex' },
      ],
    },
  },
  runtimeConfig: { croonUrl: 'https://croon.local' },
})
