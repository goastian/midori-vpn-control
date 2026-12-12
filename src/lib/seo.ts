export const SITE_URL = 'https://vpn.astian.org'
export type PublicLocale = 'es' | 'en'
export const publicLocales: PublicLocale[] = ['es', 'en']

export function publicPath(locale: PublicLocale) {
  return locale === 'en' ? '/en/' : '/'
}

export function localeFromPath(path: string): PublicLocale | undefined {
  if (path === '/') return 'es'
  if (path === '/en/' || path === '/en') return 'en'
}

const copy = {
  es: {
    title: 'MidoriVPN: VPN de código abierto con WireGuard',
    description:
      'Conoce MidoriVPN, la VPN de código abierto de Astian con WireGuard. Versión preliminar para Linux x86_64; descarga pública pendiente de validación.',
    imageAlt:
      'MidoriVPN de Astian: VPN de código abierto y captura real de la extensión de navegador.',
    application:
      'VPN de código abierto de Astian con cliente de escritorio WireGuard y extensión de navegador.',
  },
  en: {
    title: 'MidoriVPN: Open-source WireGuard VPN by Astian',
    description:
      'Meet MidoriVPN, the open-source VPN by Astian with WireGuard. Linux x86_64 pre-release; public downloads are pending validation.',
    imageAlt:
      'MidoriVPN by Astian: open-source VPN and a real screenshot of the browser extension.',
    application:
      'Open-source VPN by Astian with a WireGuard desktop client and a browser extension.',
  },
}

export function pageMetadata(locale: PublicLocale) {
  return {
    ...copy[locale],
    locale,
    url: `${SITE_URL}${publicPath(locale)}`,
    image: `${SITE_URL}/social/midorivpn-${locale}.jpg`,
  }
}

export function structuredData(locale: PublicLocale) {
  const page = pageMetadata(locale)
  const organization = `${SITE_URL}/#organization`
  const website = `${SITE_URL}/#website`
  const software = `${SITE_URL}/#software`
  const image = `${page.url}#primaryimage`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organization,
        name: 'Astian',
        url: 'https://astian.org/',
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/brand/astian-logo.webp`,
          width: 246,
          height: 54,
        },
      },
      {
        '@type': 'WebSite',
        '@id': website,
        url: `${SITE_URL}/`,
        name: 'MidoriVPN',
        inLanguage: publicLocales,
        publisher: { '@id': organization },
      },
      {
        '@type': 'WebPage',
        '@id': `${page.url}#webpage`,
        url: page.url,
        name: page.title,
        description: page.description,
        inLanguage: locale,
        isPartOf: { '@id': website },
        mainEntity: { '@id': software },
        primaryImageOfPage: { '@id': image },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': software,
        name: 'MidoriVPN',
        url: `${SITE_URL}/`,
        description: page.application,
        applicationCategory: 'SecurityApplication',
        operatingSystem: 'Linux x86_64',
        publisher: { '@id': organization },
        sameAs: ['https://github.com/goastian/midori-vpn-core'],
      },
      {
        '@type': 'ImageObject',
        '@id': image,
        url: page.image,
        contentUrl: page.image,
        width: 1200,
        height: 630,
        caption: page.imageAlt,
        inLanguage: locale,
      },
    ],
  }
}

function escapeAttribute(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]!
  })
}

export function renderHead(locale?: PublicLocale, notFound = false) {
  if (!locale) {
    return `<title>${notFound ? 'Página no encontrada' : 'Panel'} · MidoriVPN</title>\n<meta name="robots" content="noindex, nofollow" />`
  }
  const page = pageMetadata(locale)
  const meta = (key: string, value: string, property = false) =>
    `<meta ${property ? 'property' : 'name'}="${key}" content="${escapeAttribute(value)}" />`
  return [
    `<title>${escapeAttribute(page.title)}</title>`,
    meta('description', page.description),
    meta('robots', 'index, follow, max-image-preview:large'),
    `<link rel="canonical" href="${page.url}" />`,
    ...publicLocales.map(
      (language) =>
        `<link rel="alternate" hreflang="${language}" href="${SITE_URL}${publicPath(language)}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
    meta('og:type', 'website', true),
    meta('og:site_name', 'MidoriVPN', true),
    meta('og:title', page.title, true),
    meta('og:description', page.description, true),
    meta('og:url', page.url, true),
    meta('og:locale', locale === 'es' ? 'es_ES' : 'en_US', true),
    meta('og:locale:alternate', locale === 'es' ? 'en_US' : 'es_ES', true),
    meta('og:image', page.image, true),
    meta('og:image:secure_url', page.image, true),
    meta('og:image:type', 'image/jpeg', true),
    meta('og:image:width', '1200', true),
    meta('og:image:height', '630', true),
    meta('og:image:alt', page.imageAlt, true),
    meta('twitter:card', 'summary_large_image'),
    meta('twitter:title', page.title),
    meta('twitter:description', page.description),
    meta('twitter:image', page.image),
    meta('twitter:image:alt', page.imageAlt),
    `<script type="application/ld+json">${JSON.stringify(structuredData(locale)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n')
}

export function applyRouteMetadata(path: string) {
  const locale = localeFromPath(path)
  document.head
    .querySelectorAll(
      'title,meta[name="description"],meta[name="robots"],link[rel="canonical"],link[rel="alternate"][hreflang],meta[property^="og:"],meta[name^="twitter:"],script[type="application/ld+json"]',
    )
    .forEach((element) => element.remove())
  document.head.insertAdjacentHTML('beforeend', renderHead(locale, !isOperationalPath(path)))
}

export function isOperationalPath(path: string) {
  return (
    /^\/(?:download|privacy|terms|plans|login|auth\/callback|extension\/callback|dashboard|servers|connections|proxy)\/?$/.test(
      path,
    ) || /^\/admin\/(?:health|clusters|extensions|proxy-plans|users(?:\/[^/]+)?|servers|peers|audit|mesh)\/?$/.test(path)
  )
}
