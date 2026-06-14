import { transformAssetUrls } from 'vite-plugin-vuetify'
import path from 'path'

const libSrcPath = path.resolve(
  __dirname,
  'submodule/vue-lib-submodule-kit/src',
)
const isCloudflarePreset = process.env.NUXT_PRESET === 'cloudflare-pages'

export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  ssr: true,

  modules: [
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@nuxtjs/i18n',
    '@nuxt/image',
    'nuxt-auth-utils',
  ],

  plugins: ['~/plugins/vuetify.ts'],

  nitro: {
    preset: process.env.NUXT_PRESET ?? undefined,
    debug: true,
    storage: {
      cache: { driver: 'memory' },
      kv: isCloudflarePreset
        ? { driver: 'cloudflare-kv' }
        : { driver: 'fs', base: './.cache/kv' },
    },
    devStorage: {
      kv: { driver: 'fs', base: './.cache/kv' },
    },
    alias: {
      '@vueLibExo/': `${libSrcPath}/`,
    },
  },

  routeRules: { '/': { prerender: true } },

  image: { domains: [process.env.APP_BASE_URL] },

  css: [
    '@mdi/font/css/materialdesignicons.css',
    path.resolve(libSrcPath, 'style.css'),
    path.resolve(libSrcPath, 'styles/vue-lib-exo-corrected.scss'),
    '~/assets/main.scss',
  ],

  vite: {
    cacheDir: 'node_modules/.vite',

    resolve: {
      alias: [
        { find: '@vueLibExo/', replacement: `${libSrcPath}/` },
      ],
    },

    optimizeDeps: {
      include: ['vuetify', 'vuetify/components', 'vuetify/directives'],
    },

    server: {
      fs: { allow: [path.resolve(__dirname), libSrcPath] },
    },

    css: {
      preprocessorOptions: {
        scss: {
          loadPaths: [path.join(libSrcPath, 'styles')],
          additionalData: `@use "${path.join(libSrcPath, 'styles/sfc-scss-prelude.scss').split(path.sep).join('/')}" as *;`,
        },
      },
    },
  },

  vue: { template: { transformAssetUrls } },

  build: {
    transpile: ['vuetify', /submodule\/vue-lib-submodule-kit/],
  },

  runtimeConfig: {
    public: {
      appBaseUrl: process.env.APP_BASE_URL,
      isStrapiMock: process.env.STRAPI_MOCK === 'true',
    },
    strapiBearerToken: process.env.STRAPI_BEARER_TOKEN,
    strapiBaseUrl: process.env.STRAPI_BASE_URL,
    oauth: {
      auth0: {
        clientId: process.env.NUXT_OAUTH_AUTH0_CLIENT_ID,
        clientSecret: process.env.NUXT_OAUTH_AUTH0_CLIENT_SECRET,
        domain: process.env.NUXT_OAUTH_AUTH0_DOMAIN,
      },
    },
  },

  i18n: {
    locales: ['en', 'fr'],
    defaultLocale: 'fr',
    detectBrowserLanguage: false,
    strategy: 'prefix_except_default',
    seo: true,
    vueI18n: './i18n.config.ts',
  },

  app: { rootId: 'nuxt-app' },
})
