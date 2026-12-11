import { defineConfig } from 'vitest/config'
import { loadEnv, type ServerOptions } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
import { seoPreview } from './scripts/seo-preview.ts'

export default defineConfig(({ command, mode, isSsrBuild }) => {
  const isDevServer = command === 'serve' && mode !== 'test'

  let server: ServerOptions | undefined
  if (isDevServer) {
    const env = loadEnv(mode, process.cwd(), 'CONTROL_DEV_')
    const portValue = env.CONTROL_DEV_PORT?.trim() || '5173'
    const port = Number(portValue)
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error(`CONTROL_DEV_PORT must be an integer between 1 and 65535, got ${portValue}`)
    }
    const apiTarget = URL.parse(env.CONTROL_DEV_API_URL?.trim() || 'http://127.0.0.1:8080')
    if (!apiTarget || (apiTarget.protocol !== 'http:' && apiTarget.protocol !== 'https:')) {
      throw new Error('CONTROL_DEV_API_URL must be an HTTP or HTTPS origin')
    }
    const wsTarget = new URL(apiTarget)
    wsTarget.protocol = apiTarget.protocol === 'https:' ? 'wss:' : 'ws:'
    server = {
      port,
      proxy: {
        '^/catalog/midorivpn/plans(?:\\?|$)': {
          target: 'https://payments.astian.org',
          changeOrigin: true,
          rewrite: () => '/api/v1/products/midorivpn/plans',
          configure(proxy) {
            proxy.on('proxyReq', (request) => {
              request.removeHeader('Cookie')
              request.removeHeader('Authorization')
            })
            proxy.on('proxyRes', (response) => {
              delete response.headers['set-cookie']
            })
          },
        },
        '/api': { target: apiTarget.origin, changeOrigin: true },
        '/health': { target: apiTarget.origin, changeOrigin: true },
        '/ws': { target: wsTarget.origin, ws: true },
      },
    }
  }

  return {
    appType: 'mpa',
    plugins: [vue(), tailwindcss(), seoPreview()],
    resolve: {
      alias: {
        '@': resolve(import.meta.dirname, 'src'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (isSsrBuild) return
            if (/node_modules\/(vue|vue-router|pinia)\//.test(id)) {
              return 'vendor'
            }
          }
        },
      },
    },
    server,
    test: {
      environment: 'happy-dom',
      globals: true,
      coverage: {
        provider: 'v8',
        reporter: ['text', 'json-summary'],
        include: ['src/**/*.{ts,vue}'],
        exclude: ['src/__tests__/**', 'src/env.d.ts'],
        thresholds: {
          statements: 70,
          branches: 60,
          functions: 60,
          lines: 70,
        },
      },
    },
  }
})
