// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: ['@nuxt/ui'],
  css: ['@/assets/css/main.css'],

  icon: {
    clientBundle: {
      // Bundle the icons we use so they are in the server-rendered HTML.
      // @nuxt/icon cannot fetch them during SSR here, so they would pop in after hydration.
      // data/ is listed because the scanner skips .ts files by default.
      scan: {
        globInclude: ['**/*.vue', 'data/**/*.ts'],
      },
    },
  },

  nitro: {
    // The Node server does not compress files itself, so make compressed copies at build time.
    compressPublicAssets: true,
  },

  hooks: {
    // Nuxt prefetches every image in the build, so phones would download both hero images.
    'build:manifest'(manifest) {
      for (const file of Object.values(manifest)) {
        if (file.resourceType === 'image') {
          file.prefetch = false
        }
      }
    },
  },

  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  typescript: {
    strict: true,
    typeCheck: true,
  },

  vite: {
    server: {
      watch: {
        usePolling: true,
      },
    },
  },
})
