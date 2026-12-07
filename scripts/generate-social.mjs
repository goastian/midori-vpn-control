import { readFile, mkdir } from 'node:fs/promises'

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const asset = async (path, type) =>
  `data:${type};base64,${(await readFile(path)).toString('base64')}`
const logo = await asset('public/brand/midorivpn-logo.png', 'image/png')
const astian = await asset('public/brand/astian-logo.webp', 'image/webp')
const screenshot = await asset('public/product/midorivpn-extension.png', 'image/png')
const font = await asset('public/brand/fonts/selawksb.ttf', 'font/ttf')
await mkdir('public/social', { recursive: true })
const browser = await chromium.launch({ headless: true })
try {
  for (const locale of ['es', 'en']) {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    })
    await page.setContent(`<!doctype html><html lang="${locale}"><head><style>
      @font-face{font-family:Selawik;src:url('${font}')}*{box-sizing:border-box}body{margin:0;background:#fff;color:#20362c;font-family:Selawik,'Segoe UI',sans-serif}main{width:1200px;height:630px;padding:58px 64px;position:relative}header{display:flex;align-items:center;gap:26px}header .logo{width:268px;height:auto}header .astian{width:89px;height:auto;border-left:1px solid #dce5df;padding-left:18px;box-sizing:content-box}h1{font-size:66px;line-height:1.12;letter-spacing:-2px;margin:64px 0 24px;font-weight:600;max-width:720px}p{font-size:24px;line-height:1.5;margin:0;color:#485c51}.product{position:absolute;right:64px;top:58px;background:#e8f7ef;border:1px solid #dce5df;border-radius:20px;width:274px;height:468px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}.product img{width:220px;height:auto;border-radius:9px}.product span{font-size:15px;color:#485c51}footer{position:absolute;bottom:46px;left:64px;right:64px;padding-top:22px;border-top:1px solid #dce5df;display:flex;justify-content:space-between;font-size:22px}
    </style></head><body><main><header><img class="logo" src="${logo}" alt="MidoriVPN"><img class="astian" src="${astian}" alt="Astian"></header><h1>${locale === 'es' ? 'Una VPN de<br>código abierto.' : 'An open-source<br>WireGuard VPN.'}</h1><p>${locale === 'es' ? 'WireGuard en tu ordenador.<br>Una extensión para tu navegador.' : 'WireGuard on your computer.<br>An extension for your browser.'}</p><div class="product"><img src="${screenshot}" alt="${locale === 'es' ? 'Captura real de la extensión, desconectada' : 'Real extension screenshot, disconnected'}"><span>${locale === 'es' ? 'Extensión de navegador' : 'Browser extension'}</span></div><footer><span>Linux · Windows · macOS</span><span>vpn.astian.org</span></footer></main></body></html>`)
    // Keep generated social cards aligned with the actual release target.
    await page.locator('footer span').first().evaluate((element) => {
      element.textContent = 'Linux x86_64 · RPM · Pre-release'
    })
    await page.evaluate(() =>
      Promise.all([
        document.fonts.ready,
        ...Array.from(document.images, (image) => image.decode()),
      ]),
    )
    await page.screenshot({
      path: `public/social/midorivpn-${locale}.jpg`,
      type: 'jpeg',
      quality: 90,
    })
    await page.close()
  }
} finally {
  await browser.close()
}
