import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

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
  const catalog = { product_id: 2, product_slug: 'midorivpn', plans: [] }
  const fetchCatalog = vi.fn<typeof fetch>()

  beforeEach(() => {
    fetchCatalog.mockReset().mockImplementation(async () => Response.json(catalog))
    vi.stubGlobal('fetch', fetchCatalog)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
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

  it('retries the MidoriVPN catalog and only shows active plans for that product', async () => {
    setLocale('en')
    const paidPlan = {
      id: 9,
      product_id: 2,
      is_active: true,
      name: 'MidoriVPN One',
      description: 'For all your devices',
      monthly_price: 999,
      yearly_price: 9588,
      features: ['10 devices'],
    }
    fetchCatalog
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(Response.json({
        ...catalog,
        plans: [
          paidPlan,
          { ...paidPlan, id: 10, name: 'Retired VPN plan', is_active: false },
          { ...paidPlan, id: 11, name: 'Another product', product_id: 3 },
        ],
      }))
    const wrapper = mount(LandingView, { global: { stubs: { RouterLink: true } } })
    await flushPromises()
    const pricing = wrapper.get('#pricing')
    expect(pricing.text()).toContain('The plans could not be loaded.')
    await pricing.get('.pricing-status button').trigger('click')
    await flushPromises()

    expect(fetchCatalog).toHaveBeenCalledTimes(2)
    expect(fetchCatalog).toHaveBeenLastCalledWith('/catalog/midorivpn/plans', expect.objectContaining({
      credentials: 'omit',
    }))
    expect(pricing.findAll('article h3').map((heading) => heading.text())).toEqual(['MidoriVPN One'])
    expect(pricing.text()).toContain('10 devices')
    expect(pricing.get('.plan-price').text()).toContain('$95.88')
    const checkout = pricing.get('article a')
    expect(checkout.text()).toBe('Continue to checkout')
    expect(checkout.attributes('href')).toBe(
      'https://payments.astian.org/checkout?product=2&plan=9&period=yearly&currency=USD&locale=en',
    )
    await pricing.get('.billing-toggle button:first-child').trigger('click')
    expect(pricing.get('.plan-price').text()).toContain('$9.99')
    expect(checkout.attributes('href')).toBe(
      'https://payments.astian.org/checkout?product=2&plan=9&period=monthly&currency=USD&locale=en',
    )
    expect(fetchCatalog).toHaveBeenCalledTimes(2)
    wrapper.unmount()
  })

  it('links the free plan and only offers paid checkout for an available billing period', async () => {
    fetchCatalog.mockResolvedValueOnce(Response.json({
      ...catalog,
      plans: [
        { id: 8, product_id: 2, is_active: true, name: 'MidoriVPN Free', monthly_price: 0, yearly_price: 0 },
        { id: 9, product_id: 2, is_active: true, name: 'MidoriVPN One', monthly_price: 999, yearly_price: 0 },
      ],
    }))
    const wrapper = mount(LandingView, { global: { stubs: { RouterLink: true } } })
    await flushPromises()
    const pricing = wrapper.get('#pricing')
    const [free, paid] = pricing.findAll('article')
    expect(free.get('a').text()).toBe('Elegir plan gratis')
    expect(free.get('a').attributes('href')).toBe(
      'https://payments.astian.org/checkout?product=2&plan=8&period=yearly&currency=USD&locale=es',
    )
    expect(paid.get('.plan-price').text()).toBe('No disponible para este periodo.')
    expect(paid.find('a').exists()).toBe(false)

    await pricing.get('.billing-toggle button:first-child').trigger('click')
    expect(paid.get('a').text()).toBe('Continuar al pago')
    expect(paid.get('a').attributes('href')).toContain('plan=9&period=monthly')
    wrapper.unmount()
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
