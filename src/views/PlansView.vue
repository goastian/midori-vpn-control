<script setup lang="ts">
import { watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PlanCatalog from '../components/PlanCatalog.vue'
import PublicPage from '../components/PublicPage.vue'
import { useLandingLocale } from '../lib/landing-copy'
import type { PublicLocale } from '../lib/seo'

const route = useRoute()
const router = useRouter()
const { t, publicLocale } = useLandingLocale()

function publicLocaleHref(locale: PublicLocale) {
  return router.resolve({ name: 'plans', query: { ...route.query, lang: locale } }).href
}

watchEffect(() => {
  document.title = `${t('landing.pricingNav')} · MidoriVPN`
})
</script>

<template>
  <PublicPage :public-locale-href="publicLocaleHref">
    <template #navigation>
      <RouterLink to="/login" class="vpn-button vpn-button-small">
        {{ t('landing.myAccount') }}
      </RouterLink>
    </template>
    <section :lang="publicLocale" aria-labelledby="plans-title">
      <PlanCatalog>
        <h1 id="plans-title" class="text-4xl font-light tracking-tight sm:text-5xl">
          {{ t('landing.pricingTitle') }}
        </h1>
        <p>{{ t('landing.pricingSubtitle') }}</p>
        <div class="mt-4 text-sm">
          <a href="https://payments.astian.org/customer/subscriptions" class="vpn-text-link">
            {{ t('landing.manageSubscription') }}
          </a>
        </div>
      </PlanCatalog>
    </section>
  </PublicPage>
</template>
