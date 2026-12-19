// Renders the React app to static HTML at build time, so the shipped page is
// fully readable by search engines and paints before any JavaScript runs.
// Also writes robots.txt and sitemap.xml from src/config/site.ts.

import { readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ssrDir = path.join(root, '.ssr')
const distDir = path.join(root, 'dist')

const { render, site } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const htmlPath = path.join(distDir, 'index.html')
const template = await readFile(htmlPath, 'utf8')
const placeholder = '<!--app-html-->'
if (!template.includes(placeholder)) {
  throw new Error(`dist/index.html is missing the ${placeholder} placeholder`)
}

const appHtml = render()
await writeFile(htmlPath, template.replace(placeholder, appHtml))

const today = new Date().toISOString().slice(0, 10)
await writeFile(path.join(distDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)
await writeFile(
  path.join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site.url}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`,
)

await rm(ssrDir, { recursive: true, force: true })
console.log(`Pre-rendered dist/index.html (${(appHtml.length / 1024).toFixed(1)} KB of markup), robots.txt and sitemap.xml`)
