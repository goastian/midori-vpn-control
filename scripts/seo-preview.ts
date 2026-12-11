import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'
import { isOperationalPath, localeFromPath } from '../src/lib/seo.ts'

export function seoPreview(): Plugin {
  return {
    name: 'seo-documents',
    configurePreviewServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const path = new URL(request.url ?? '/', 'http://localhost').pathname
        if (path === '/en' || path === '/index.html' || path === '/en/index.html') {
          response.writeHead(301, { Location: path.startsWith('/en') ? '/en/' : '/' })
          response.end()
          return
        }
        if (
          localeFromPath(path) ||
          /^\/(?:assets|brand|product|social)\//.test(path) ||
          ['/robots.txt', '/sitemap.xml', '/favicon.png', '/catalog/midorivpn/plans'].includes(path)
        ) {
          next()
          return
        }
        const operational = isOperationalPath(path)
        try {
          const html = await readFile(
            resolve(
              server.config.root,
              server.config.build.outDir,
              operational ? 'private.html' : '404.html',
            ),
          )
          response.writeHead(operational ? 200 : 404, {
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow',
            'Cache-Control': 'no-cache',
          })
          response.end(html)
        } catch (error) {
          next(error)
        }
      })
    },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const path = new URL(request.url ?? '/', 'http://localhost').pathname
        if (!isOperationalPath(path) && !/^\/en\/?$/.test(path)) return next()
        try {
          const html = await server.transformIndexHtml(
            path,
            await readFile(resolve(server.config.root, 'index.html'), 'utf8'),
          )
          response.setHeader('Content-Type', 'text/html; charset=utf-8')
          response.end(html)
        } catch (error) {
          next(error)
        }
      })
    },
  }
}
