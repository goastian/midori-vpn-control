import { build } from 'vite'
import { createHash } from 'node:crypto'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const temporary = resolve('.seo-build')
await build({ build: { manifest: true } })
await build({ build: { ssr: 'src/entry-server.ts', outDir: temporary, emptyOutDir: true } })

try {
  const { render, renderSessionStatus, renderHead, publicLocales, publicPath, SITE_URL } = await import(
    pathToFileURL(resolve(temporary, 'entry-server.js')).href
  )
  const template = await readFile('dist/index.html', 'utf8')
  const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
  const landing = Object.values(manifest).find((entry) => entry.src === 'src/views/LandingView.vue')
  const landingCSS = (landing?.css ?? [])
    .map((file) => `<link rel="stylesheet" href="/${file}" />`)
    .join('\n')
  const sessionScript = await readFile(new URL('./landing-session.js', import.meta.url))
  const sessionHash = createHash('sha256').update(sessionScript).digest('hex').slice(0, 16)
  const sessionAsset = `/assets/landing-session-${sessionHash}.js`
  await writeFile(`dist${sessionAsset}`, sessionScript)
  const document = (head, body, locale = 'es', css = '') =>
    template
      .replace(/lang="es"/, `lang="${locale}"`)
      .replace(/<!--seo-head:start-->[\s\S]*?<!--seo-head:end-->/, head)
      .replace('</head>', `${css}\n</head>`)
      .replace('<div id="app"></div>', `<div id="app">${body}</div>`)

  for (const locale of publicLocales) {
    const folder = `dist${publicPath(locale)}`
    await mkdir(folder, { recursive: true })
    const landing = document(renderHead(locale), await render(locale), locale, landingCSS)
      .replace('</head>', `<script src="${sessionAsset}"></script>\n</head>`)
      .replace('<div id="app">', `${await renderSessionStatus(locale)}\n<div id="app">`)
    await writeFile(`${folder}index.html`, landing)
  }
  await writeFile('dist/private.html', document(renderHead(), ''))
  const notFound =
    '<main style="max-width:42rem;margin:15vh auto;padding:2rem;font:1.2rem/1.6 system-ui;color:#20362c"><p>404 · MidoriVPN</p><h1>Página no encontrada</h1><p>Page not found. Comprueba la dirección o vuelve al inicio.</p><p><a href="/">Español</a> · <a href="/en/">English</a></p></main>'
  await writeFile(
    'dist/404.html',
    document(renderHead(undefined, true), notFound).replace(
      /<script type="module"[^>]*><\/script>/g,
      '',
    ),
  )
  await writeFile(
    'dist/robots.txt',
    `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /health\nDisallow: /ws\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  )
  const alternates = [
    ...publicLocales.map(
      (locale) =>
        `<xhtml:link rel="alternate" hreflang="${locale}" href="${SITE_URL}${publicPath(locale)}"/>`,
    ),
    `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/"/>`,
  ].join('')
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${publicLocales.map((locale) => `<url><loc>${SITE_URL}${publicPath(locale)}</loc>${alternates}</url>`).join('')}</urlset>\n`,
  )
  console.log(
    `SEO: prerendered ${publicLocales.length} public pages; generated private/404 documents, robots and sitemap.`,
  )
} finally {
  await rm(temporary, { recursive: true, force: true })
}
