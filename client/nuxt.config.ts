// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

   modules: [
   '@nuxt/ui'
  ],
  css: [
    '@/assets/css/tailwind.css'
  ],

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
