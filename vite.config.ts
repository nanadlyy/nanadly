import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

/**
 * The site is published as a GitHub project page at
 * https://nanadlyy.github.io/nanadly/, so the production build is served from
 * `/nanadly/`. The dev server stays at `/` so local links read normally.
 *
 * `BASE_PATH` overrides it, for a user page, a custom domain, or any other host.
 */
export default defineConfig(({ command }) => ({
  base: command === 'build' ? (process.env.BASE_PATH ?? '/nanadly/') : '/',
  plugins: [react(), tailwindcss()],
  build: { assetsInlineLimit: 0 },
}))
