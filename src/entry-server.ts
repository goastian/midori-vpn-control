import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { createMemoryHistory, createRouter } from 'vue-router'
import LandingView from './views/LandingView.vue'
import { setLocale, useLocale } from './lib/i18n'
import { publicPath, type PublicLocale } from './lib/seo'

export { renderHead, publicLocales, publicPath, SITE_URL } from './lib/seo'

export function renderSessionStatus(locale: PublicLocale) {
  setLocale(locale)
  const { t } = useLocale()
  return renderToString(createSSRApp({
    render: () => h('p', { id: 'entry-session-status', role: 'status' }, t('bootstrap.loadingTitle')),
  }))
}

export async function render(locale: PublicLocale) {
  setLocale(locale)
  const app = createSSRApp(LandingView)
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: LandingView },
      { path: '/en/', component: LandingView },
      { path: '/login', component: LandingView },
    ],
  })
  app.use(router)
  await router.push(publicPath(locale))
  await router.isReady()
  return renderToString(app)
}
