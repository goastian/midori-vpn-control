import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useLocale } from './lib/i18n'
import './assets/main.css'

useLocale()

async function bootstrap() {
  const pinia = createPinia()
  // The static document contains only the public view, not App's validated
  // session/error-boundary tree. Let the router own session restoration (public
  // information and OAuth callbacks bypass it), then mount instead of hydrating
  // incompatible trees or treating prerendered markup as authenticated state.
  const app = createApp(App)
  app.use(pinia)
  app.use(router)

  app.config.errorHandler = (err, _instance, info) => {
    console.error(`[Vue Error] ${info}:`, err)
  }

  await router.isReady()
  app.mount('#app')
}

void bootstrap().finally(() => document.documentElement.removeAttribute('data-session-restore'))
