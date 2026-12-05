<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useEventListener, useMediaQuery } from '@vueuse/core'
import LanguageSelector from '../components/LanguageSelector.vue'
import LandingArtwork from '../components/LandingArtwork.vue'
import { useLocale } from '../lib/i18n'
import { publicPath } from '../lib/seo'

import BrandLogo from '../components/BrandLogo.vue'
import AppIcon from '../components/AppIcon.vue'

const { t, locale } = useLocale()
const homePath = computed(() => publicPath(locale.value === 'en' ? 'en' : 'es'))
const motionPaused = ref(false)
const mounted = ref(false)
const motionPreference = useMediaQuery('(prefers-reduced-motion: reduce)')
const reducedMotion = computed(() => mounted.value && motionPreference.value)
const activeScenario = ref('wifi')
const scenarioKeys = ['wifi', 'travel', 'devices']
const scenarioIcons = ['wifi', 'globe', 'devices']
const faqKeys = ['vpn', 'browser', 'devices', 'source', 'start']
const setupIcons = ['account', 'download', 'power']
const connectionMode = ref<'desktop' | 'browser'>('desktop')
const connectionKeys = ['traffic', 'where', 'start']
const sectionNav = ref<ReturnType<typeof document.createElement> | null>(null)
const activeSection = ref('')
const nativeSectionTracking = ref(false)
const navigationSections = ['features', 'trust', 'pricing', 'downloads']
let stopSectionObserver: (() => void) | undefined

onMounted(() => {
  mounted.value = true
  selectedOS.value = detectOS()
  const navigation = sectionNav.value
  if (!navigation) return
  if (
    window.CSS.supports('scroll-target-group: auto') &&
    window.CSS.supports('selector(:target-current)') &&
    'onscrollend' in document
  ) {
    nativeSectionTracking.value = true
    const syncSection = () => {
      activeSection.value =
        navigation.querySelector('a:target-current')?.getAttribute('href')?.slice(1) ?? ''
    }
    useEventListener(
      window,
      ['scrollend', 'hashchange', 'resize'],
      () => window.requestAnimationFrame(syncSection),
      { capture: true },
    )
    window.requestAnimationFrame(syncSection)
    return
  }
  const observer = new window.IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) activeSection.value = entry.target.id
      }
    },
    { rootMargin: '-20% 0px -55% 0px' },
  )
  for (const id of navigationSections) {
    const section = document.getElementById(id)
    if (section) observer.observe(section)
  }
  stopSectionObserver = () => observer.disconnect()
})
onUnmounted(() => stopSectionObserver?.())

// Mobile nav
const mobileMenuOpen = ref(false)
const mobileMenuToggle = ref<{ focus: () => void } | null>(null)

function closeMobileMenu() {
  if (!mobileMenuOpen.value) return
  mobileMenuOpen.value = false
  mobileMenuToggle.value?.focus()
}

// Pricing toggle
const annual = ref(true)

const plans = computed(() => [
  {
    id: 'free',
    name: t('landing.plans.free.name'),
    desc: t('landing.plans.free.desc'),
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      t('landing.plans.free.features.a'),
      t('landing.plans.free.features.b'),
      t('landing.plans.free.features.c'),
      t('landing.plans.free.features.d'),
      t('landing.plans.free.features.e'),
    ],
    cta: t('landing.plans.free.cta'),
    highlighted: false,
  },
  {
    id: 'pro',
    name: t('landing.plans.pro.name'),
    desc: t('landing.plans.pro.desc'),
    monthlyPrice: 5.99,
    annualPrice: 3.99,
    features: [
      t('landing.plans.pro.features.a'),
      t('landing.plans.pro.features.b'),
      t('landing.plans.pro.features.c'),
      t('landing.plans.pro.features.d'),
      t('landing.plans.pro.features.e'),
      t('landing.plans.pro.features.f'),
    ],
    cta: t('landing.plans.pro.cta'),
    highlighted: true,
  },
  {
    id: 'business',
    name: t('landing.plans.business.name'),
    desc: t('landing.plans.business.desc'),
    monthlyPrice: 12.99,
    annualPrice: 9.99,
    features: [
      t('landing.plans.business.features.a'),
      t('landing.plans.business.features.b'),
      t('landing.plans.business.features.c'),
      t('landing.plans.business.features.d'),
      t('landing.plans.business.features.e'),
      t('landing.plans.business.features.f'),
      t('landing.plans.business.features.g'),
    ],
    cta: t('landing.plans.business.cta'),
    highlighted: false,
  },
])

const features = computed(() => [
  {
    title: t('landing.featureCards.wireguard.title'),
    desc: t('landing.featureCards.wireguard.desc'),
    icon: 'wireguard',
  },
  {
    title: t('landing.featureCards.analytics.title'),
    desc: t('landing.featureCards.analytics.desc'),
    icon: 'chart',
  },
  {
    title: t('landing.featureCards.global.title'),
    desc: t('landing.featureCards.global.desc'),
    icon: 'globe',
  },
  {
    title: t('landing.featureCards.devices.title'),
    desc: t('landing.featureCards.devices.desc'),
    icon: 'devices',
  },
  {
    title: t('landing.featureCards.noLogs.title'),
    desc: t('landing.featureCards.noLogs.desc'),
    icon: 'lock',
  },
  {
    title: t('landing.featureCards.mesh.title'),
    desc: t('landing.featureCards.mesh.desc'),
    icon: 'mesh',
  },
])

const trustCards = computed(() => [
  {
    key: 'openSource',
    title: t('landing.trustCards.openSource.title'),
    desc: t('landing.trustCards.openSource.desc'),
  },
  {
    key: 'zeroLog',
    title: t('landing.trustCards.zeroLog.title'),
    desc: t('landing.trustCards.zeroLog.desc'),
  },
  {
    key: 'wireguard',
    title: t('landing.trustCards.wireguard.title'),
    desc: t('landing.trustCards.wireguard.desc'),
  },
  {
    key: 'gdpr',
    title: t('landing.trustCards.gdpr.title'),
    desc: t('landing.trustCards.gdpr.desc'),
  },
])

// Desktop client download: OS tabs with auto-detection
type DesktopOS = 'linux' | 'windows' | 'macos'

function detectOS(): DesktopOS {
  if (typeof navigator === 'undefined') return 'linux'
  const ua = (navigator.userAgent || '').toLowerCase()
  const platform = (navigator.platform || '').toLowerCase()
  if (ua.includes('win') || platform.includes('win')) return 'windows'
  if (ua.includes('mac') || platform.includes('mac') || ua.includes('darwin')) return 'macos'
  return 'linux'
}

const selectedOS = ref<DesktopOS>('linux')

const DESKTOP_RELEASES_URL = 'https://github.com/goastian/midori-vpn-desktop/releases/latest'

const desktopDownloads = computed<Record<DesktopOS, { label: string; ext: string; url: string }[]>>(
  () => ({
    linux: [
      { label: 'AppImage', ext: '.AppImage', url: DESKTOP_RELEASES_URL },
      { label: 'Debian / Ubuntu', ext: '.deb', url: DESKTOP_RELEASES_URL },
      { label: 'Fedora / RHEL', ext: '.rpm', url: DESKTOP_RELEASES_URL },
      { label: 'openSUSE / SUSE', ext: '.rpm', url: DESKTOP_RELEASES_URL },
    ],
    windows: [
      { label: 'Installer', ext: '.msi', url: DESKTOP_RELEASES_URL },
      { label: 'Setup', ext: '.exe', url: DESKTOP_RELEASES_URL },
    ],
    macos: [{ label: 'macOS', ext: '.dmg', url: DESKTOP_RELEASES_URL }],
  }),
)

const osTabs = computed<{ key: DesktopOS; label: string }[]>(() => [
  { key: 'linux', label: t('landing.osLinux') },
  { key: 'windows', label: t('landing.osWindows') },
  { key: 'macos', label: t('landing.osMacOS') },
])
</script>

<template>
  <div
    class="vpn-landing"
    :class="{ 'motion-paused': motionPaused || reducedMotion }"
    @keydown.esc="closeMobileMenu"
  >
    <a href="#main-content" class="skip-link">{{ t('landing.skipContent') }}</a>
    <header class="site-header">
      <nav class="site-nav" :aria-label="t('nav.general')">
        <div class="site-brands">
          <a class="astian-brand" href="https://astian.org" aria-label="Astian">
            <img src="/brand/astian-logo.webp" width="246" height="54" alt="Astian" />
          </a>
          <span class="brand-divider" aria-hidden="true"></span>
          <router-link :to="homePath" aria-label="MidoriVPN"><BrandLogo /></router-link>
        </div>
        <div
          ref="sectionNav"
          class="desktop-links"
          :class="{ 'uses-fallback': !nativeSectionTracking }"
        >
          <a
            href="#features"
            :aria-current="activeSection === 'features' ? 'location' : undefined"
            >{{ t('landing.featuresNav') }}</a
          >
          <a href="#trust" :aria-current="activeSection === 'trust' ? 'location' : undefined">{{
            t('landing.securityNav')
          }}</a>
          <a href="#pricing" :aria-current="activeSection === 'pricing' ? 'location' : undefined">{{
            t('landing.pricingNav')
          }}</a>
          <a
            href="#downloads"
            :aria-current="activeSection === 'downloads' ? 'location' : undefined"
            >{{ t('landing.footerDownload') }}</a
          >
        </div>
        <div class="desktop-actions">
          <LanguageSelector public-site />
          <router-link to="/login" class="nav-login">{{ t('landing.login') }}</router-link>
          <router-link to="/login" class="vpn-button vpn-button-small">{{
            t('landing.getStarted')
          }}</router-link>
        </div>
        <button
          ref="mobileMenuToggle"
          class="mobile-menu-toggle"
          :aria-label="mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')"
          :aria-expanded="mobileMenuOpen"
          aria-controls="landing-menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <AppIcon :name="mobileMenuOpen ? 'close' : 'menu'" />
        </button>
      </nav>
      <div v-if="mobileMenuOpen" id="landing-menu" class="mobile-site-menu">
        <a href="#features" @click="mobileMenuOpen = false">{{ t('landing.featuresNav') }}</a>
        <a href="#pricing" @click="mobileMenuOpen = false">{{ t('landing.pricingNav') }}</a>
        <a href="#trust" @click="mobileMenuOpen = false">{{ t('landing.securityNav') }}</a>
        <a href="#downloads" @click="mobileMenuOpen = false">{{ t('landing.footerDownload') }}</a>
        <LanguageSelector public-site />
        <router-link to="/login" class="vpn-button">{{ t('landing.login') }}</router-link>
      </div>
    </header>

    <main id="main-content" tabindex="-1">
      <section class="vpn-hero">
        <div class="hero-layout vpn-wrap">
          <div class="hero-copy">
            <p class="eyebrow hero-eyebrow">
              {{ t('landing.heroEyebrow') }}
            </p>
            <h1>
              {{ t('landing.newHeroTitle') }}<br />{{ ' '
              }}<strong>{{ t('landing.newHeroAccent') }}</strong>
            </h1>
            <p class="hero-description">{{ t('landing.newHeroDescription') }}</p>
            <div class="hero-actions">
              <router-link to="/login" class="vpn-button"
                >{{ t('landing.heroPrimary') }}<AppIcon name="arrow"
              /></router-link>
              <a href="#downloads" class="hero-secondary"
                >{{ t('landing.downloadApp') }}<AppIcon name="download"
              /></a>
            </div>
            <p class="hero-note">{{ t('landing.heroNote') }}</p>
            <div class="hero-platforms" role="group" :aria-label="t('landing.operatingSystem')">
              <span><AppIcon name="linux" />Linux</span
              ><span><AppIcon name="windows" />Windows</span
              ><span><AppIcon name="apple" />macOS</span>
            </div>
          </div>
          <figure class="hero-visual">
            <div class="hero-product-stage">
              <div class="hero-product-window">
                <picture>
                  <source
                    type="image/webp"
                    srcset="
                      /product/midorivpn-extension-330.webp 330w,
                      /product/midorivpn-extension-660.webp 660w
                    "
                    sizes="(max-width: 600px) 270px, 330px"
                  />
                  <img
                    src="/product/midorivpn-extension.png"
                    width="660"
                    height="920"
                    :alt="t('landing.extensionCaptureAlt')"
                    decoding="async"
                    fetchpriority="high"
                  />
                </picture>
              </div>
            </div>
            <figcaption>{{ t('landing.extensionCaptureCaption') }}</figcaption>
          </figure>
        </div>
        <div class="hero-principles vpn-wrap">
          <div>
            <AppIcon name="code" /><span
              ><strong>{{ t('landing.principleSource') }}</strong
              >{{ t('landing.principleSourceDetail') }}</span
            >
          </div>
          <div>
            <AppIcon name="wireguard" /><span
              ><strong>{{ t('landing.principleProtocol') }}</strong
              >{{ t('landing.principleProtocolDetail') }}</span
            >
          </div>
          <div>
            <AppIcon name="devices" /><span
              ><strong>{{ t('landing.principleDevices') }}</strong
              >{{ t('landing.principleDevicesDetail') }}</span
            >
          </div>
        </div>
        <div class="hero-bottom vpn-wrap">
          <a href="#everyday">{{ t('landing.scrollExplore') }}<AppIcon name="arrow-down" /></a
          ><button class="motion-control" @click="motionPaused = !motionPaused">
            <AppIcon :name="motionPaused ? 'play' : 'pause'" />{{
              t(motionPaused ? 'landing.resumeMotion' : 'landing.pauseMotion')
            }}
          </button>
        </div>
      </section>

      <section id="everyday" class="everyday-section vpn-section vpn-wrap">
        <div class="section-heading" data-reveal>
          <p class="eyebrow">{{ t('landing.everyday.eyebrow') }}</p>
          <h2>{{ t('landing.everyday.title') }}</h2>
          <p>{{ t('landing.everyday.description') }}</p>
        </div>
        <div class="scenario-layout" data-reveal>
          <div class="scenario-choices" role="group" :aria-label="t('landing.everyday.choose')">
            <button
              v-for="(key, index) in scenarioKeys"
              :key="key"
              :aria-pressed="activeScenario === key"
              aria-controls="scenario-panel"
              @click="activeScenario = key"
            >
              <AppIcon :name="scenarioIcons[index]" /><span
                ><strong>{{ t(`landing.everyday.${key}.label`) }}</strong
                ><span>{{ t(`landing.everyday.${key}.summary`) }}</span></span
              ><AppIcon name="arrow" />
            </button>
            <a href="#downloads" class="vpn-text-link"
              >{{ t('landing.downloadApp') }}<AppIcon name="arrow"
            /></a>
          </div>
          <div id="scenario-panel" class="scenario-panel" aria-live="polite" aria-atomic="true">
            <div :key="activeScenario" class="scenario-content">
              <LandingArtwork :scene="activeScenario" />
              <div class="scenario-caption">
                <span class="section-index">0{{ scenarioKeys.indexOf(activeScenario) + 1 }}</span>
                <div>
                  <h3>{{ t(`landing.everyday.${activeScenario}.title`) }}</h3>
                  <p>{{ t(`landing.everyday.${activeScenario}.description`) }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" class="vpn-section vpn-wrap" tabindex="-1">
        <div class="section-heading" data-reveal>
          <p class="eyebrow">{{ t('landing.featuresNav') }}</p>
          <h2>{{ t('landing.newFeaturesTitle') }}</h2>
          <p>{{ t('landing.newFeaturesDescription') }}</p>
        </div>
        <div class="feature-grid">
          <article
            v-for="(feature, index) in features"
            :key="feature.icon"
            class="feature-tile"
            :class="`feature-tile-${index}`"
            data-reveal
          >
            <div class="feature-art" aria-hidden="true">
              <template v-if="index === 1"
                ><svg viewBox="0 0 360 160" class="feature-chart">
                  <path class="chart-grid" d="M20 30h320M20 80h320M20 130h320" />
                  <path
                    class="chart-area"
                    d="M20 130 60 113 95 118 130 70 168 83 205 45 240 65 278 24 320 38 340 12v140H20Z"
                  />
                  <path
                    class="chart-line"
                    d="m20 130 40-17 35 5 35-48 38 13 37-38 35 20 38-41 42 14 20-26"
                  /></svg
                ><span class="chart-label">{{ t('landing.activityPreview') }}</span></template
              >
              <LandingArtwork
                v-else
                :scene="['speed', 'devices', 'globe', 'devices', 'lock', 'mesh'][index]"
              />
            </div>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.desc }}</p>
          </article>
        </div>
      </section>

      <section id="connection-options" class="connection-section vpn-wrap" tabindex="-1">
        <div class="section-heading" data-reveal>
          <p class="eyebrow">{{ t('landing.connection.eyebrow') }}</p>
          <h2>{{ t('landing.connection.title') }}</h2>
          <p>{{ t('landing.connection.description') }}</p>
        </div>
        <div class="connection-layout" data-reveal>
          <div class="connection-choice">
            <fieldset class="connection-switch">
              <legend>{{ t('landing.connection.choose') }}</legend>
              <label for="connection-desktop"
                ><input
                  id="connection-desktop"
                  v-model="connectionMode"
                  type="radio"
                  name="connection-mode"
                  value="desktop"
                /><AppIcon name="devices" /><span>{{
                  t('landing.connection.desktop.name')
                }}</span></label
              >
              <label for="connection-browser"
                ><input
                  id="connection-browser"
                  v-model="connectionMode"
                  type="radio"
                  name="connection-mode"
                  value="browser"
                /><AppIcon name="globe" /><span>{{
                  t('landing.connection.browser.name')
                }}</span></label
              >
            </fieldset>
            <div class="connection-details" aria-live="polite" aria-atomic="true">
              <h3>{{ t(`landing.connection.${connectionMode}.title`) }}</h3>
              <dl>
                <div v-for="key in connectionKeys" :key="key">
                  <dt>{{ t(`landing.connection.${key}`) }}</dt>
                  <dd>{{ t(`landing.connection.${connectionMode}.${key}`) }}</dd>
                </div>
              </dl>
              <a v-if="connectionMode === 'desktop'" href="#downloads" class="vpn-button"
                >{{ t('landing.downloadApp') }}<AppIcon name="download"
              /></a>
              <a v-else href="https://astian.org/midori-vpn/" class="vpn-button"
                >{{ t('landing.connection.browser.action') }}<AppIcon name="arrow"
              /></a>
            </div>
          </div>
          <div class="connection-preview" :class="`connection-preview-${connectionMode}`">
            <p class="connection-preview-label">{{ t('landing.connection.scope') }}</p>
            <div class="traffic-sources" aria-hidden="true">
              <div class="traffic-source is-covered">
                <AppIcon name="globe" /><span>{{ t('landing.connection.browserLabel') }}</span
                ><span class="traffic-state"
                  ><AppIcon name="check" />{{ t('landing.connection.included') }}</span
                >
              </div>
              <div class="traffic-source" :class="{ 'is-covered': connectionMode === 'desktop' }">
                <AppIcon name="devices" /><span>{{ t('landing.connection.appsLabel') }}</span
                ><span class="traffic-state"
                  ><AppIcon :name="connectionMode === 'desktop' ? 'check' : 'minus'" />{{
                    t(
                      connectionMode === 'desktop'
                        ? 'landing.connection.included'
                        : 'landing.connection.outside',
                    )
                  }}</span
                >
              </div>
            </div>
            <div class="traffic-destination" aria-hidden="true">
              <AppIcon name="lock" /><span>MidoriVPN</span
              ><span>{{
                connectionMode === 'desktop' ? 'WireGuard' : t('landing.connection.browser.name')
              }}</span>
            </div>
            <p class="connection-scope-note">
              {{ t(`landing.connection.${connectionMode}.scope`) }}
            </p>
          </div>
        </div>
      </section>

      <section id="trust" class="trust-section vpn-section" tabindex="-1">
        <div class="vpn-wrap trust-layout">
          <div class="trust-story" data-reveal>
            <p class="eyebrow">{{ t('landing.securityNav') }}</p>
            <h2>{{ t('landing.newTrustTitle') }}</h2>
            <p>{{ t('landing.newTrustDescription') }}</p>
            <a
              class="source-reference"
              href="https://github.com/goastian/midori-vpn-core"
              target="_blank"
              rel="noopener noreferrer"
              ><AppIcon name="code" /><span
                ><strong>{{ t('landing.inspectCode') }}</strong
                ><span>goastian / midori-vpn-core</span></span
              ><AppIcon name="arrow"
            /></a>
          </div>
          <div class="trust-list">
            <article v-for="(card, index) in trustCards" :key="card.key" data-reveal>
              <AppIcon :name="['code', 'lock', 'wireguard', 'globe'][index]" />
              <div>
                <h3>{{ card.title }}</h3>
                <p>{{ card.desc }}</p>
              </div>
            </article>
            <a href="https://astian.org/astian-privacy-policies/" class="vpn-text-link"
              >{{ t('landing.readPrivacy') }}<AppIcon name="arrow"
            /></a>
          </div>
        </div>
      </section>

      <section class="setup-section vpn-section vpn-wrap">
        <div class="section-heading" data-reveal>
          <p class="eyebrow">{{ t('landing.setup.eyebrow') }}</p>
          <h2>{{ t('landing.setup.title') }}</h2>
          <p>{{ t('landing.setup.description') }}</p>
        </div>
        <ol class="setup-steps" role="list">
          <li v-for="(icon, index) in setupIcons" :key="icon" data-reveal>
            <div class="setup-step-top">
              <AppIcon :name="icon" /><span>0{{ index + 1 }}</span>
            </div>
            <h3>{{ t(`landing.setup.step${index + 1}.title`) }}</h3>
            <p>{{ t(`landing.setup.step${index + 1}.description`) }}</p>
          </li>
        </ol>
      </section>

      <section id="pricing" class="vpn-section vpn-wrap" tabindex="-1">
        <div class="section-heading" data-reveal>
          <p class="eyebrow">{{ t('landing.pricingNav') }}</p>
          <h2>{{ t('landing.pricingTitle') }}</h2>
          <p>{{ t('landing.pricingSubtitle') }}</p>
          <div class="billing-toggle" role="group" :aria-label="t('landing.billingPeriod')">
            <button :aria-pressed="!annual" @click="annual = false">
              {{ t('landing.monthly') }}
            </button>
            <button :aria-pressed="annual" @click="annual = true">
              {{ t('landing.annual') }}<span>{{ t('landing.annualSaving') }}</span>
            </button>
          </div>
        </div>
        <div class="pricing-grid">
          <article
            v-for="plan in plans"
            :key="plan.id"
            class="price-card"
            :class="{ 'price-card-featured': plan.highlighted }"
            data-reveal
          >
            <div class="price-card-heading">
              <h3>{{ plan.name }}</h3>
              <span v-if="plan.highlighted" class="price-recommended">{{
                t('landing.mostPopular')
              }}</span>
            </div>
            <p class="plan-description">{{ plan.desc }}</p>
            <div class="plan-price">
              <strong
                >${{
                  (annual ? plan.annualPrice : plan.monthlyPrice).toFixed(
                    plan.monthlyPrice > 0 ? 2 : 0,
                  )
                }}</strong
              ><span>{{
                plan.monthlyPrice > 0 ? t('landing.perMonth') : t('landing.forever')
              }}</span>
            </div>
            <p class="billing-note">
              {{
                plan.monthlyPrice > 0
                  ? annual
                    ? t('landing.billedAnnually', { total: (plan.annualPrice * 12).toFixed(2) })
                    : t('landing.billedMonthly')
                  : t('landing.freePlanNote')
              }}
            </p>
            <router-link
              v-if="plan.id !== 'business'"
              to="/login"
              class="vpn-button"
              :class="{ 'vpn-button-outline': !plan.highlighted }"
              >{{ plan.cta }}</router-link
            >
            <a v-else href="https://astian.org/contact/" class="vpn-button vpn-button-outline">{{
              plan.cta
            }}</a>
            <ul role="list">
              <li v-for="feature in plan.features" :key="feature">
                <AppIcon name="check" />{{ feature }}
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section id="downloads" class="downloads-section vpn-wrap" tabindex="-1" data-reveal>
        <div class="download-copy">
          <p class="eyebrow">{{ t('landing.yourDevices') }}</p>
          <h2>{{ t('landing.downloadTitle') }}</h2>
          <p>{{ t('landing.downloadSubtitle') }}</p>
          <a
            href="https://github.com/goastian/midori-vpn-desktop/releases"
            target="_blank"
            rel="noopener noreferrer"
            class="vpn-text-link"
            >{{ t('landing.allReleases') }}</a
          >
          <div class="download-device-art" aria-hidden="true">
            <AppIcon name="devices" /><span>Linux · Windows · macOS</span>
          </div>
        </div>
        <div class="download-options">
          <div class="os-tabs" role="group" :aria-label="t('landing.operatingSystem')">
            <button
              v-for="tab in osTabs"
              :key="tab.key"
              :aria-pressed="selectedOS === tab.key"
              @click="selectedOS = tab.key"
            >
              <AppIcon :name="{ linux: 'linux', windows: 'windows', macos: 'apple' }[tab.key]" />{{
                tab.label
              }}
            </button>
          </div>
          <div class="download-files" aria-live="polite">
            <a
              v-for="option in desktopDownloads[selectedOS]"
              :key="option.label"
              :href="option.url"
              target="_blank"
              rel="noopener noreferrer"
              ><span
                ><strong>{{ option.label }}</strong
                ><span>{{ option.ext }}</span></span
              ><AppIcon name="download"
            /></a>
          </div>
          <p class="download-note">{{ t('landing.downloadReleaseNote') }}</p>
        </div>
      </section>

      <section id="help" class="help-section vpn-wrap" data-reveal>
        <div class="help-copy">
          <p class="eyebrow">{{ t('landing.help.eyebrow') }}</p>
          <h2>{{ t('landing.help.title') }}</h2>
          <p>{{ t('landing.help.description') }}</p>
          <a href="#questions" class="vpn-text-link"
            >{{ t('landing.help.questions') }}<AppIcon name="arrow-down"
          /></a>
        </div>
        <div class="help-options">
          <a href="https://astian.org/contact/"
            ><AppIcon name="support" /><span
              ><strong>{{ t('landing.help.contactTitle') }}</strong
              ><span>{{ t('landing.help.contactDescription') }}</span></span
            ><AppIcon name="arrow"
          /></a>
          <a
            href="https://github.com/goastian/midori-vpn-core/issues"
            target="_blank"
            rel="noopener noreferrer"
            ><AppIcon name="code" /><span
              ><strong>{{ t('landing.help.issueTitle') }}</strong
              ><span>{{ t('landing.help.issueDescription') }}</span></span
            ><AppIcon name="arrow"
          /></a>
        </div>
      </section>

      <section
        id="questions"
        class="faq-section vpn-section vpn-wrap"
        aria-labelledby="faq-heading"
      >
        <div class="faq-heading" data-reveal>
          <p class="eyebrow">{{ t('landing.faq.eyebrow') }}</p>
          <h2 id="faq-heading">{{ t('landing.faq.title') }}</h2>
          <p>{{ t('landing.faq.description') }}</p>
          <a href="https://astian.org/contact/" class="vpn-text-link"
            >{{ t('landing.faq.contact') }}<AppIcon name="arrow"
          /></a>
        </div>
        <div class="faq-list" data-reveal>
          <details v-for="key in faqKeys" :key="key">
            <summary>{{ t(`landing.faq.${key}.question`) }}<AppIcon name="plus" /></summary>
            <p>{{ t(`landing.faq.${key}.answer`) }}</p>
          </details>
        </div>
      </section>

      <section class="final-section vpn-section" data-reveal>
        <div class="final-layout vpn-wrap">
          <div class="final-copy">
            <h2>{{ t('landing.newCtaTitle') }}</h2>
            <p>{{ t('landing.newCtaDescription') }}</p>
          </div>
          <div class="final-actions">
            <a href="#downloads" class="vpn-button"
              >{{ t('landing.downloadApp') }}<AppIcon name="download"
            /></a>
            <router-link to="/login" class="final-login"
              >{{ t('landing.signInAstian') }}<AppIcon name="arrow"
            /></router-link>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="vpn-wrap footer-main">
        <div class="footer-brand">
          <router-link :to="homePath" aria-label="MidoriVPN"><BrandLogo /></router-link>
          <p>{{ t('landing.footerDescription') }}</p>
        </div>
        <nav :aria-label="t('landing.footerProduct')">
          <a href="#features">{{ t('landing.featuresNav') }}</a
          ><a href="#downloads">{{ t('landing.footerDownload') }}</a
          ><a
            href="https://github.com/goastian/midori-vpn-core"
            target="_blank"
            rel="noopener noreferrer"
            >GitHub</a
          >
        </nav>
        <nav :aria-label="t('landing.footerLegal')">
          <a href="https://astian.org/astian-privacy-policies/">{{ t('landing.footerPrivacy') }}</a
          ><a href="https://astian.org/terms-conditions/">{{ t('landing.footerTerms') }}</a
          ><a href="https://astian.org/contact/">{{ t('landing.footerContact') }}</a>
        </nav>
      </div>
      <div class="vpn-wrap footer-bottom">
        <p>&copy; {{ new Date().getFullYear() }} Astian. {{ t('landing.footerRights') }}</p>
        <nav aria-label="Languages" class="flex gap-4">
          <a href="/" hreflang="es" lang="es" :aria-current="locale === 'es' ? 'page' : undefined"
            >Español</a
          >
          <a
            href="/en/"
            hreflang="en"
            lang="en"
            :aria-current="locale === 'en' ? 'page' : undefined"
            >English</a
          >
        </nav>
        <LanguageSelector public-site />
      </div>
    </footer>
  </div>
</template>

<style src="../assets/landing.css"></style>
