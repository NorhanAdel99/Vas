export default defineNuxtConfig({
  app: {
    pageTransition: {
      name: "bounce",
      mode: "out-in",
    },
    head: {
      title: "Vas",
      htmlAttrs: {
        lang: "ar",
      },
      meta: [
        {
          name: "description",
          content: "",
        },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/logo.svg" },
        {
          rel: "stylesheet",
          href: "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css",
        },
      ],
    },
  },

  css: [
    "@fortawesome/fontawesome-svg-core/styles.css",
    "bootstrap/dist/css/bootstrap.rtl.css",
    "primeicons/primeicons.css",
    "/node_modules/primeflex/primeflex.css",
    "primevue/resources/themes/lara-light-green/theme.css",
    "~/assets/css/main.scss",
  ],

  runtimeConfig: {
    public: {
      base_url: "https://dashboard.calla-app.com/api/",
    },
  },
  modules: [
    "nuxt-primevue",
    "@pinia/nuxt",
    "@pinia-plugin-persistedstate/nuxt",
    "vue3-carousel-nuxt",
    "nuxt-swiper",
    "@nuxtjs/i18n",
  ],
  vue: {
    compilerOptions: {
      isCustomElement: (tag) => tag.startsWith("swiper-"),
    },
  },
  unhead: {
    legacy: true,
  },
  plugins: ["~/plugins/fontawesome.js"],
  build: {
    transpile: [
      "@fortawesome/vue-fontawesome",
      "@fortawesome/fontawesome-svg-core",
      "@fortawesome/free-solid-svg-icons",
      "@fortawesome/free-regular-svg-icsons",
    ],
  },

  devtools: { enabled: true },
  compatibilityDate: "2024-10-26",
});
