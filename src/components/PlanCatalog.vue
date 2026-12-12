<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { useLandingLocale } from '../lib/landing-copy'
import { fetchVpnPlans, type VpnPlan } from '../lib/plans'

const { t, publicLocale, localeForIntl } = useLandingLocale()
const mounted = ref(false)

const plans = ref<VpnPlan[]>([])
const plansLoading = ref(true)
const plansUnavailable = ref(false)
const annual = ref(true)
const billingPeriod = computed(() => annual.value ? 'yearly' : 'monthly')
const usd = computed(() => new Intl.NumberFormat(localeForIntl.value, {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'narrowSymbol',
}))
const pricingCards = computed(() => plans.value.map((plan) => {
  const period = billingPeriod.value
  const price = plan[`${period}_price`]
  const isFree = plan.monthly_price === 0 && plan.yearly_price === 0
  const checkoutParams = new URLSearchParams({
    product: String(plan.product_id),
    plan: String(plan.id),
    period,
    currency: 'USD',
    locale: publicLocale.value,
  })
  return {
    plan,
    price,
    isFree,
    checkoutUrl: isFree || price > 0 ? `https://payments.astian.org/checkout?${checkoutParams}` : null,
  }
}))

async function loadPlans() {
  plansLoading.value = true
  plansUnavailable.value = false
  try {
    plans.value = await fetchVpnPlans()
  } catch {
    plansUnavailable.value = true
  } finally {
    plansLoading.value = false
  }
}

onMounted(() => {
  mounted.value = true
  void loadPlans()
})
</script>

<template>
  <div class="section-heading">
    <slot />
    <div
      v-if="plans.some((plan) => plan.monthly_price > 0 || plan.yearly_price > 0)"
      class="billing-toggle"
      role="group"
      :aria-label="t('landing.billingPeriod')"
    >
      <button type="button" :aria-pressed="!annual" @click="annual = false">
        {{ t('landing.monthly') }}
      </button>
      <button type="button" :aria-pressed="annual" @click="annual = true">
        {{ t('landing.annual') }}
      </button>
    </div>
  </div>
  <div v-if="plans.length" class="pricing-grid">
    <article v-for="{ plan, price, isFree, checkoutUrl } in pricingCards" :key="plan.id" class="price-card">
      <div class="price-card-heading">
        <h3 :id="`plan-name-${plan.id}`">{{ plan.name }}</h3>
      </div>
      <p class="plan-description">{{ plan.description }}</p>
      <p v-if="price > 0" class="plan-price">
        <strong>{{ usd.format(price / 100) }}</strong>
        <span>{{ t(annual ? 'landing.usdPerYear' : 'landing.usdPerMonth') }}</span>
      </p>
      <p v-else-if="isFree" class="plan-price">
        <strong>{{ t('landing.freePlan') }}</strong>
      </p>
      <p v-else class="plan-price">{{ t('landing.billingPeriodUnavailable') }}</p>
      <a
        v-if="checkoutUrl"
        :href="checkoutUrl"
        class="vpn-button"
        :aria-labelledby="`plan-action-${plan.id} plan-name-${plan.id}`"
      >
        <span :id="`plan-action-${plan.id}`">{{ t(isFree ? 'landing.chooseFreePlan' : 'landing.continueToCheckout') }}</span>
        <AppIcon name="arrow" />
      </a>
      <ul v-if="plan.features?.length" role="list">
        <li v-for="(feature, index) in plan.features" :key="index">
          <AppIcon name="check" />{{ feature }}
        </li>
      </ul>
    </article>
  </div>
  <div v-else-if="mounted" class="pricing-status">
    <p role="status">
      {{ t(plansLoading ? 'landing.plansLoading' : plansUnavailable ? 'landing.plansUnavailable' : 'landing.plansEmpty') }}
    </p>
    <button
      v-if="plansUnavailable"
      type="button"
      class="vpn-button vpn-button-outline"
      @click="loadPlans"
    >
      {{ t('common.retry') }}
    </button>
  </div>
</template>
