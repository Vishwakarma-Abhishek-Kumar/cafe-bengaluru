import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { seoHeadTags } from './src/lib/seo'

/** Injects title, meta, Open Graph, JSON-LD and the hero image preload from src/config/site.ts. */
function seo(): Plugin {
  return {
    name: 'cafe-bengaluru-seo',
    transformIndexHtml: () => seoHeadTags(),
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  build: {
    target: 'es2022',
    cssMinify: true,
  },
})
