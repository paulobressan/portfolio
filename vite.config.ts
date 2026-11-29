import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { siteHead } from './vite-plugin-site-head'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  base: '/',
  appType: 'mpa',
  plugins: [vue(), tailwindcss(), siteHead()],
  define: {
    // HYDRATION_DEBUG=1 npm run build shows which element differs from the prerendered HTML.
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: process.env.HYDRATION_DEBUG === '1',
    // The footer year, fixed at build time so the prerendered page and the browser agree.
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      input: {
        en: page('./index.html'),
        pt: page('./pt/index.html'),
        es: page('./es/index.html'),
      },
    },
  },
})
