import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

vi.mock('@/stores/auth', () => ({
  useAuthStore: () => ({ isAuthenticated: false, startLogin: vi.fn() }),
}))

import LandingView from '@/views/LandingView.vue'
import { landingMessages } from '@/lib/landing-copy'
import { setLocale } from '@/lib/i18n'
import type { TranslationTree } from '@/lib/locales'

function publicKeys(tree: TranslationTree, prefix = ''): string[] {
  return Object.entries(tree).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key
    return typeof value === 'string' ? [path] : publicKeys(value, path)
  }).sort()
}

describe('landing release target', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    setLocale('es')
  })

  it('routes downloads through release status without inventing a published artifact', () => {
    const wrapper = mount(LandingView, { global: { stubs: { RouterLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } } })
    const releaseLinks = wrapper.findAll('a').filter((link) =>
      link.attributes('href')?.includes('/midori-vpn-desktop/releases/latest'),
    )

    expect(releaseLinks).toHaveLength(0)
    expect(wrapper.find('a[href="/download"]').exists()).toBe(true)
    expect(wrapper.html()).not.toMatch(/\.(?:deb|AppImage|msi|exe|dmg)/)

    wrapper.unmount()
  })

  it('keeps both public catalogs complete and the operational catalogs separate', () => {
    expect(publicKeys(landingMessages.es)).toEqual(publicKeys(landingMessages.en))
    for (const language of ['es', 'en'] as const) {
      expect(publicKeys(landingMessages[language]).length).toBeGreaterThan(100)
    }
  })

  it.each(['es', 'en'] as const)('shows truthful release status and no invented offers in %s', (language) => {
    setLocale(language)
    const wrapper = mount(LandingView, { global: { stubs: { RouterLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } } })
    expect(wrapper.text()).toContain('Linux x86_64')
    expect(wrapper.text()).not.toMatch(/Windows|macOS|\$5\.99|\$12\.99|Zero.log|cero.log/i)
    expect(wrapper.find('a[href="/terms"]').exists()).toBe(true)
    expect(wrapper.find('a[href="/privacy"]').exists()).toBe(true)
    expect(wrapper.findAll('[role="status"]').length).toBeGreaterThan(0)
    expect(wrapper.html()).not.toMatch(/landing\.(?:new|connection|everyday|faq|setup)\w*\./)
    wrapper.unmount()
  })

  it('supports scenario selection and animation controls without changing account state', async () => {
    const wrapper = mount(LandingView, { global: { stubs: { RouterLink: true } } })
    const scenarios = wrapper.findAll('.scenario-choices button')
    await scenarios[1].trigger('click')
    expect(scenarios[1].attributes('aria-pressed')).toBe('true')
    expect(scenarios[0].attributes('aria-pressed')).toBe('false')
    await wrapper.find('.motion-control').trigger('click')
    expect(wrapper.classes()).toContain('motion-paused')
    wrapper.unmount()
  })
})
