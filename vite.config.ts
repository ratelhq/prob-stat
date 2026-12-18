import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path is set at build time so the same code can serve a preview path
// (/prob-stat/preview/) and later the site root (/prob-stat/).
export default defineConfig({
  base: process.env.VITE_BASE ?? '/prob-stat/preview/',
  plugins: [react()],
})
