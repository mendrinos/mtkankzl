export default defineNuxtConfig({
  modules: [
    '@nuxtjs/i18n',
  ],

  compatibilityDate: '2025-09-17',

  devServer: {
    host: '127.0.0.1',
    port: 3100,
  },

  i18n: {
    strategy: 'no_prefix',
    langDir: 'locales',
    defaultLocale: 'en',
    locales: [
      { code: 'en', language: 'en-US', file: 'en-US.json' },
      { code: 'el', language: 'el', file: 'el.json' },
    ],
  },
})
