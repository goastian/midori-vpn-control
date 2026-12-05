import { createApp, createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useLocale } from './lib/i18n'
import { useAuthStore } from './stores/auth'
import './assets/main.css'

useLocale()

async function bootstrap() {
  const pinia = createPinia()
  const auth = useAuthStore(pinia)
  await auth.restoreSession()
  const hydrate = document.querySelector('#app')?.hasChildNodes() && !auth.isAuthenticated
  const app = hydrate ? createSSRApp(App) : createApp(App)
  app.use(pinia)
  app.use(router)

  app.config.errorHandler = (err, _instance, info) => {
    console.error(`[Vue Error] ${info}:`, err)
  }

  await router.isReady()
  app.mount('#app')
}

void bootstrap()
