import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const base = process.argv[2] || 'http://127.0.0.1:4183'
const output = process.argv[3] || 'seo/latest-verification'
await mkdir(`${output}/screenshots`, { recursive: true })
const browser = await chromium.launch({ headless: true })
const results = { pages: [], routes: [], errors: [] }
try {
  for (const [locale, path] of [
    ['es', '/'],
    ['en', '/en/'],
  ]) {
    const noJS = await browser.newContext({ javaScriptEnabled: false })
    const rawPage = await noJS.newPage()
    const response = await rawPage.goto(base + path)
    assert.equal(response.status(), 200)
    assert.equal(await rawPage.locator('h1').count(), 1)
    const text = await rawPage.locator('body').innerText()
    // Validate the actual public contract, not the upstream marketing word
    // count (which included unsupported prices and Windows/macOS downloads).
    for (const id of ['main-content', 'everyday', 'features', 'connection-options', 'trust', 'pricing', 'downloads', 'help', 'questions']) {
      assert.equal(await rawPage.locator(`#${id}`).count(), 1, `missing static section ${id}`)
      assert.ok((await rawPage.locator(`#${id}`).innerText()).trim(), `empty static section ${id}`)
    }
    assert.ok(text.includes('Linux x86_64'))
    assert.ok(!/Windows|macOS|\$5\.99|\$12\.99/.test(text))
    for (const path of ['/download', '/privacy', '/terms']) {
      assert.ok(await rawPage.locator(`a[href="${path}"]`).count(), `missing release/legal link ${path}`)
    }
    assert.ok(text.includes('WireGuard'))
    const canonical = await rawPage.locator('link[rel="canonical"]').getAttribute('href')
    assert.equal(canonical, `https://vpn.astian.org${path}`)
    assert.equal(await rawPage.locator('html').getAttribute('lang'), locale)
    assert.equal(await rawPage.locator('link[rel="alternate"][hreflang]').count(), 3)
    const graph = JSON.parse(
      await rawPage.locator('script[type="application/ld+json"]').textContent(),
    )
    assert.equal(graph['@graph'].length, 5)
    const initialTitle = await rawPage.title()
    await writeFile(`${output}/homepage-${locale}.html`, await response.text())
    await writeFile(`${output}/no-javascript-${locale}.txt`, text)
    await noJS.close()

    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
    const page = await context.newPage()
    page.on('pageerror', (error) => results.errors.push(error.message))
    page.on('console', (message) => {
      if (/hydration/i.test(message.text())) results.errors.push(message.text())
    })
    await page.goto(base + path, { waitUntil: 'networkidle' })
    await page.waitForTimeout(650)
    assert.equal(await page.title(), initialTitle)
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), canonical)
    assert.equal(await page.locator('h1').count(), 1)
    assert.match(await page.locator('h1').innerText(), /MidoriVPN/)
    await page.locator('input[value="browser"]').check()
    assert.ok(await page.locator('input[value="browser"]').isChecked())
    const faq = page.locator('details').first()
    await faq.locator('summary').click()
    assert.equal(await faq.getAttribute('open'), '')
    await faq.locator('summary').click()
    await page.evaluate(() => window.scrollTo(0, 0))
    const widths = []
    for (const width of [320, 375, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 1000 })
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        `overflow ${locale} ${width}`,
      )
      widths.push(width)
      if (width === 375 || width === 1440) {
        await page.screenshot({ path: `${output}/screenshots/${locale}-${width}.png` })
      }
    }
    const images = await page.evaluate(() =>
      Array.from(document.images, (image) => ({
        src: image.currentSrc,
        loaded: image.complete && image.naturalWidth > 0,
      })),
    )
    assert.ok(
      images.every((image) => image.loaded),
      'all page images loaded',
    )
    const socialPath = await page.locator('meta[property="og:image"]').getAttribute('content')
    const social = await page.request.get(base + new URL(socialPath).pathname)
    assert.equal(social.status(), 200)
    assert.match(social.headers()['content-type'], /image\/jpeg/)
    await page.locator('.site-header select').selectOption(locale === 'es' ? 'en' : 'es')
    await page.waitForURL(base + (locale === 'es' ? '/en/' : '/'))
    assert.equal(await page.locator('html').getAttribute('lang'), locale === 'es' ? 'en' : 'es')
    results.pages.push({
      locale,
      canonical,
      initialTitle,
      noJSWords: text.split(/\s+/).length,
      widths,
      images,
    })
    await context.close()
  }

  const request = await browser.newContext()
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
  ]) {
    const response = await request.request.get(base + path)
    const html = await response.text()
    assert.equal(response.status(), 200, `expected ${path} to serve the app`)
    assert.match(html, /name="robots" content="noindex, nofollow"/)
    assert.ok(!html.includes('rel="canonical"'))
    assert.ok(!html.includes('application/ld+json'))
    assert.ok(!html.includes('<h1'))
    results.routes.push({ path, status: response.status(), noindex: true })
  }
  for (const path of ['/unknown-seo-test', '/admin/unknown', '/private.html', '/404.html']) {
    const response = await request.request.get(base + path)
    assert.equal(response.status(), 404)
    assert.match(await response.text(), /Página no encontrada/)
    results.routes.push({ path, status: 404 })
  }
  const normalized = await request.request.get(base + '/en', { maxRedirects: 0 })
  assert.equal(normalized.status(), 301)
  assert.equal(normalized.headers().location, '/en/')
  const robots = await request.request.get(base + '/robots.txt')
  assert.match(robots.headers()['content-type'], /text\/plain/)
  assert.match(await robots.text(), /Sitemap: https:\/\/vpn.astian.org\/sitemap.xml/)
  const sitemap = await request.request.get(base + '/sitemap.xml')
  assert.match(sitemap.headers()['content-type'], /xml/)
  const xml = await sitemap.text()
  assert.equal((xml.match(/<loc>/g) || []).length, 2)
  assert.ok(!/login|dashboard|callback|admin/.test(xml))
  const page = await request.newPage()
  await page.goto(base + '/extension/callback', { waitUntil: 'networkidle' })
  assert.match(await page.locator('meta[name="robots"]').getAttribute('content'), /noindex/)
  assert.equal(await page.locator('link[rel="canonical"]').count(), 0)
  await request.close()
  const signedIn = await browser.newContext()
  await signedIn.addInitScript(() => localStorage.setItem('refresh_token', 'seo-local-test'))
  let refreshGate
  await signedIn.route('**/api/v1/**', async (route) => {
    const path = new URL(route.request().url()).pathname
    if (path.endsWith('/auth/refresh')) await refreshGate
    const data = path.endsWith('/auth/refresh')
      ? { access_token: 'seo-local-test-access' }
      : path.endsWith('/control/me')
        ? {
            id: 'seo-test',
            authentik_uid: 'seo-test',
            email: 'test@example.invalid',
            display_name: 'SEO test',
            groups: [],
            is_banned: false,
            created_at: '2026-12-04T00:00:00Z',
          }
        : []
    await route.fulfill({ json: { ok: true, data } })
  })
  await signedIn.routeWebSocket('**', (socket) => socket.close())
  const signedInPage = await signedIn.newPage()
  signedInPage.on('pageerror', (error) => results.errors.push(error.message))
  signedInPage.on('console', (message) => {
    if (/hydration/i.test(message.text())) results.errors.push(message.text())
  })
  for (const path of ['/', '/en/']) {
    let completeRefresh
    refreshGate = new Promise((resolve) => { completeRefresh = resolve })
    try {
      await signedInPage.goto(base + path, { waitUntil: 'domcontentloaded' })
      await signedInPage.locator('#entry-session-status').waitFor({ state: 'visible' })
      assert.ok(!(await signedInPage.locator('#pricing').isVisible()))
    } finally {
      completeRefresh()
    }
    await signedInPage.waitForURL(base + '/dashboard')
    await signedInPage.locator('#entry-session-status').waitFor({ state: 'hidden' })
    assert.match(await signedInPage.locator('meta[name="robots"]').getAttribute('content'), /noindex/)
    assert.equal(await signedInPage.locator('link[rel="canonical"]').count(), 0)
  }
  results.authenticatedLanding = 'showed session status instead of the landing before dashboard'
  await signedIn.close()
  assert.deepEqual(results.errors, [], 'no hydration errors or page exceptions')
  await writeFile(`${output}/playwright.json`, JSON.stringify(results, null, 2))
  console.log(
    JSON.stringify(
      {
        pages: results.pages.map(({ locale, noJSWords, widths }) => ({
          locale,
          noJSWords,
          widths,
        })),
        routes: results.routes,
        errors: results.errors,
      },
      null,
      2,
    ),
  )
} finally {
  await browser.close()
}
