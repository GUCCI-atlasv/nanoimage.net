#!/usr/bin/env node
/**
 * Build-verified sitemap generator.
 *
 * When `out/` exists (postbuild), scans the actual prerendered static HTML files
 * and strictly includes ONLY URLs that:
 *   1. Exist as 200 HTML pages in `out/` (zero 404s, zero 301s)
 *   2. Belong to English (root) or `INDEXED_URL_LANGS` (`zh`, `ko`, `ru`)
 *   3. Have `<meta name="robots">` WITHOUT `noindex` (zero GSC noindex warnings)
 *   4. Have a self-referencing `<link rel="canonical">`
 *
 * Writes the verified sitemap to both `public/sitemap.xml` and `out/sitemap.xml`.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const HOST = 'https://nanoimage.net'
const ALLOWED_PREFIXES = new Set(['zh', 'ko', 'ru'])
const ALL_LANG_PREFIXES = new Set(['zh', 'zh-TW', 'ja', 'ko', 'fr', 'es', 'pt', 'ru'])
const OUT_DIR = join(ROOT, 'out')
const PUBLIC_SM = join(ROOT, 'public', 'sitemap.xml')
const OUT_SM = join(OUT_DIR, 'sitemap.xml')

const HIGH_INTENT_SLUGS = new Set([
  'compress-image',
  'compress-image-to-100kb',
  'compress-gif-for-discord',
  'gif-compressor',
  'passport-photo',
  'png-to-webp',
  'jpg-to-webp',
  'convert-to-webp',
  'batch-compress',
  'background-remover',
  'remove-exif',
])

function walkHtml(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) {
      if (name === '_next') continue
      walkHtml(full, acc)
    } else if (name.endsWith('.html')) {
      acc.push(full)
    }
  }
  return acc
}

function fileToRoute(htmlFile) {
  const rel = relative(OUT_DIR, htmlFile).replace(/\\/g, '/')
  if (rel === '404.html' || rel === '_not-found.html' || rel.endsWith('/_not-found.html')) return null
  if (rel === 'index.html') return '/'
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'/index.html'.length)
  return '/' + rel.slice(0, -'.html'.length)
}

function stripAllowedLang(route) {
  const parts = route.split('/').filter(Boolean)
  if (parts.length === 0) return { lang: null, cleanPath: '/' }
  if (ALL_LANG_PREFIXES.has(parts[0])) {
    if (!ALLOWED_PREFIXES.has(parts[0])) return null
    const rest = '/' + parts.slice(1).join('/')
    return { lang: parts[0], cleanPath: parts.length === 1 ? '/' : rest }
  }
  return { lang: null, cleanPath: route }
}

function classifyRoute(cleanPath) {
  if (cleanPath === '/') return { group: 0, changefreq: 'weekly', priority: '1.0' }
  if (cleanPath === '/tools') return { group: 1, changefreq: 'weekly', priority: '0.9' }
  if (cleanPath === '/how-it-works' || cleanPath === '/blog') return { group: 1, changefreq: 'weekly', priority: '0.8' }
  if (cleanPath === '/cli' || cleanPath === '/docs/cli') return { group: 1, changefreq: 'monthly', priority: '0.7' }
  if (cleanPath === '/privacy-policy' || cleanPath === '/terms-of-use') return { group: 4, changefreq: 'yearly', priority: '0.3' }
  if (cleanPath.startsWith('/tools/')) return { group: 2, changefreq: 'monthly', priority: '0.6' }
  if (cleanPath.startsWith('/blog/')) return { group: 3, changefreq: 'monthly', priority: '0.7' }
  const slug = cleanPath.slice(1)
  const priority = HIGH_INTENT_SLUGS.has(slug) ? '0.9' : '0.8'
  return { group: 2, changefreq: 'weekly', priority }
}

function generateFromOut() {
  const htmlFiles = walkHtml(OUT_DIR)
  const entries = []

  for (const file of htmlFiles) {
    const route = fileToRoute(file)
    if (!route) continue

    const parsed = stripAllowedLang(route)
    if (!parsed) continue // secondary locale

    const html = readFileSync(file, 'utf8')
    const robots = (
      html.match(/<meta[^>]+name="robots"[^>]+content="([^"]+)"/i) ||
      html.match(/<meta[^>]+content="([^"]+)"[^>]+name="robots"/i) ||
      []
    )[1] || ''
    if (robots.toLowerCase().includes('noindex')) continue

    const canonical = (
      html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i) ||
      html.match(/<link[^>]+href="([^"]+)"[^>]+rel="canonical"/i) ||
      []
    )[1] || ''
    const expectedHref = route === '/' ? `${HOST}/` : `${HOST}${route}`
    const expectedNoSlash = route === '/' ? HOST : `${HOST}${route}`
    if (!canonical || (canonical !== expectedHref && canonical !== expectedNoSlash)) continue

    const meta = classifyRoute(parsed.cleanPath)
    entries.push({
      href: expectedHref,
      route,
      cleanPath: parsed.cleanPath,
      langOrder: parsed.lang ? ['zh', 'ko', 'ru'].indexOf(parsed.lang) + 1 : 0,
      ...meta,
    })
  }

  entries.sort((a, b) => {
    if (a.group !== b.group) return a.group - b.group
    if (a.cleanPath !== b.cleanPath) return a.cleanPath.localeCompare(b.cleanPath)
    return a.langOrder - b.langOrder
  })

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '',
  ]
  for (const item of entries) {
    lines.push(`  <url>
    <loc>${item.href}</loc>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`)
  }
  lines.push('</urlset>', '')
  const xml = lines.join('\n')
  writeFileSync(PUBLIC_SM, xml)
  writeFileSync(OUT_SM, xml)
  console.log(`[gen-sitemap] verified & wrote ${entries.length} indexable 200 URLs to public/sitemap.xml and out/sitemap.xml`)
}

if (existsSync(OUT_DIR)) {
  generateFromOut()
} else {
  console.log('[gen-sitemap] out/ not built yet; skipping prebuild pass (will run in postbuild)')
}
