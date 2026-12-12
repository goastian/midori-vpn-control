import { describe, expect, it } from 'vitest'
import { isOperationalPath, localeFromPath, pageMetadata, renderHead, structuredData } from './seo'

describe('public SEO documents', () => {
  it('uses stable public URLs independent of the current host', () => {
    expect(pageMetadata('es').url).toBe('https://vpn.astian.org/')
    expect(pageMetadata('en').url).toBe('https://vpn.astian.org/en/')
    expect(localeFromPath('/dashboard')).toBeUndefined()
    expect(localeFromPath('/enough')).toBeUndefined()
  })

  it('connects entities without fabricating commercial rich result requirements', () => {
    for (const locale of ['es', 'en'] as const) {
      const graph = structuredData(locale)['@graph']
      const ids = graph.map((entity) => entity['@id'])
      expect(new Set(ids).size).toBe(ids.length)
      for (const reference of JSON.stringify(graph).matchAll(/"@id":"([^"]+)"/g)) {
        expect(ids).toContain(reference[1])
      }
      expect(graph.find((entity) => entity['@type'] === 'WebPage')?.inLanguage).toBe(locale)
      expect(JSON.stringify(graph)).not.toMatch(
        /Offer|aggregateRating|Review|FAQPage|HowTo|SearchAction/,
      )
    }
  })

  it('provides reciprocal alternates and social metadata in initial HTML', () => {
    for (const locale of ['es', 'en'] as const) {
      const head = renderHead(locale)
      expect(head).toContain('hreflang="es" href="https://vpn.astian.org/"')
      expect(head).toContain('hreflang="en" href="https://vpn.astian.org/en/"')
      expect(head).toContain(`https://vpn.astian.org/social/midorivpn-${locale}.jpg`)
      expect(head).toContain('summary_large_image')
      expect(head).toContain('max-image-preview:large')
    }
  })

  it('keeps private and error documents out of search without public canonicals or schema', () => {
    for (const path of [
      '/login',
      '/auth/callback',
      '/extension/callback',
      '/dashboard',
      '/servers',
      '/connections',
      '/download',
      '/privacy',
      '/terms',
      '/plans',
      '/proxy',
      '/admin/health',
      '/admin/clusters',
      '/admin/extensions',
      '/admin/proxy-plans',
      '/admin/users/123',
      '/admin/audit',
    ]) {
      expect(isOperationalPath(path)).toBe(true)
    }
    expect(isOperationalPath('/admin/unknown')).toBe(false)
    expect(isOperationalPath('/dashboard-not-real')).toBe(false)
    expect(isOperationalPath('/')).toBe(false)
    const head = renderHead()
    expect(head).toContain('noindex, nofollow')
    expect(head).not.toMatch(/canonical|application\/ld\+json|og:/)
  })
})
