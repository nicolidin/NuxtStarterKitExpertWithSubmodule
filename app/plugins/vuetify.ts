import { createLidinAppKit } from '@vueLibExo/lidinAppKitConfig/createLidinAppKit.ts'
import { DEFAULT_VUETIFY_CONFIG } from '@vueLibExo/lidinAppKitConfig/vuetifyConfig/defaultVuetifyConfig.ts'

export default defineNuxtPlugin((nuxtApp) => {
  const lidinAppKit = createLidinAppKit(DEFAULT_VUETIFY_CONFIG)

  nuxtApp.vueApp.use(lidinAppKit)
})
