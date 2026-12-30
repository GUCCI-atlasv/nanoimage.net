#!/usr/bin/env node
/**
 * Build-verified sitemap generator.
 *
 * When `out/` exists (postbuild), scans the actual prerendered static HTML files
 * and strictly includes ONLY URLs that:
 *   1. Exist as 200 HTML pages in `out/` (zero 404s, zero 301s)
 *   2. Belong to English (root) or one of the indexed locale prefixes
 *   3. Have `<meta name="robots">` WITHOUT `noindex` (zero GSC noindex warnings)
 *   4. Have a self-referencing `<link rel="canonical">`
 *
 * Preserve the published date per URL. A shared renderer or translation bundle
 * can change without changing the content of every page that imports it.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join, dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { audit } from './audit-locales.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const HOST = 'https://nanoimage.net'
const languages = JSON.parse(readFileSync(join(ROOT, 'src/config/languages.json'), 'utf8'))
const policy = JSON.parse(readFileSync(join(ROOT, 'src/config/indexing.json'), 'utf8'))
const LANG_ORDER = languages.searchPrefixes
const ALLOWED_PREFIXES = new Set(LANG_ORDER)
const ALL_LANG_PREFIXES = new Set([...languages.menu.filter(l => l !== 'en'), ...LANG_ORDER, ...languages.legacy])
const OUT_DIR = join(ROOT, 'out')
const PUBLIC_SM = join(ROOT, 'public', 'sitemap.xml')
const OUT_SM = join(OUT_DIR, 'sitemap.xml')
const PUBLIC_SM_GOOGLE = join(ROOT, 'public', 'sitemap-google.xml')
const OUT_SM_GOOGLE = join(OUT_DIR, 'sitemap-google.xml')
const TODAY = new Date().toISOString().slice(0, 10)

const allLocales = (path) => [path, ...LANG_ORDER.map((lang) => `/${lang}${path}`)]

export const GOOGLE_ROUTES = new Set([
  '/',
  '/tools',
  '/tools/edit-images',
  '/es/tools/edit-images',
  '/zh/tools/edit-images',
  '/change-color',
  '/es/change-color',
  '/zh/change-color',
  '/add-text',
  '/es/add-text',
  '/zh/add-text',
  '/enhance-image',
  '/es/enhance-image',
  '/fr/enhance-image',
  '/change-background',
  '/es/change-background',
  '/zh/change-background',
  '/black-and-white-image',
  '/es/black-and-white-image',
  '/zh/black-and-white-image',
  '/fr/black-and-white-image',
  '/zh/object-remover',
  '/object-remover',
  ...allLocales('/grid-maker'),
  '/crop-image',
  ...['batch-crop-images', 'circle-crop-image'].flatMap(slug =>
    ['', '/zh', '/ja', '/es', '/pt'].map(prefix => prefix + '/' + slug)),

  '/zh/upscale-image',
  '/compress-image',
  '/compress-image-to-20kb',
  '/compress-image-to-50kb',
  '/compress-image-to-100kb',
  '/compress-image-to-200kb',
  '/compress-image-to-500kb',
  '/compress-image-to-1mb',
  '/batch-compress',
  '/compress-gif-for-discord',
  '/invert-image-colors',
  '/zh/compress-image-to-100kb',
  '/zh/invert-image-colors',
])

const HIGH_INTENT_SLUGS = new Set([
  'heic-to-jpg',
  'avif-to-png',
  'watermark-remover',
  'background-remover',
  'upscale-image',
  'compress-image',
  'compress-image-to-20kb',
  'compress-image-to-50kb',
  'compress-image-to-100kb',
  'compress-image-to-200kb',
  'compress-image-to-500kb',
  'compress-image-to-1mb',
  'compress-gif-for-discord',
  'gif-compressor',
  'passport-photo',
  'png-to-webp',
  'jpg-to-webp',
  'convert-to-webp',
  'batch-compress',
  'remove-exif',
])

// Record material releases by URL, using the release date rather than the build
// date. Extend this map when content changes. Shared page source mtimes are
// intentionally ignored. Changes to headers alone do not date the page anew.
const contentUpdates = new Map([
  ...allLocales('/grid-maker').map((route) => [route, '2026-12-25']),
  ...[
    ...allLocales('/change-background'),
    ...allLocales('/black-and-white-image'),
    ...allLocales('/object-remover'),
    ...allLocales('/passport-photo'),
    ...allLocales('/compress-image-to-100kb'),
    ...allLocales('/image-to-pdf'),
    '/es/add-text',
    '/es/change-color',
    '/es/enhance-image',
    '/fr/enhance-image',
    ...allLocales('/blog/quick-image-edits-online'),
    ...allLocales('/blog/how-to-make-passport-photo-online-for-free'),
    '/blog/what-is-grid-maker',
    '/zh/blog/what-is-grid-maker',
    '/zh-TW/blog/what-is-grid-maker',
    '/blog/how-to-convert-image-to-pdf-online',
    '/zh/blog/how-to-convert-image-to-pdf-online',
    '/blog/image-compression-benchmark-2026-nanoimage-vs-tinypng-vs-squoosh',
  ].map((route) => [route, '2026-12-24']),
  ...[
    ...allLocales('/crop-image'),
    ...allLocales('/batch-crop-images'),
    ...allLocales('/circle-crop-image'),
    '/blog/how-to-crop-image-online',
    '/blog/instagram-image-sizes',
    ...['compress-image', 'batch-compress', 'invert-image-colors', 'compress-gif-for-discord', 'gif-compressor',
      'compress-image-to-20kb', 'compress-image-to-50kb', 'compress-image-to-200kb',
      'compress-image-to-500kb', 'compress-image-to-1mb'].flatMap(slug => allLocales('/' + slug)),
    '/blog/compress-gif-for-discord-under-8mb',
    '/blog/how-to-bulk-compress-images',
    '/blog/how-to-compress-gif',
    '/blog/how-to-crop-discord-profile-picture',
  ].map((route) => [route, '2026-12-26']),
  ...[
    '/', ...LANG_ORDER.map(lang => '/' + lang),
    ...allLocales('/tools'),
    ...allLocales('/tools/video-tools'),
    '/circle-crop-image',
    '/compress-image-to-100kb',
    ...allLocales('/blog/nanoimage-vs-tinypng-vs-squoosh-vs-photopea'),
    ...allLocales('/blog/nanoimage-vs-tinypng'),
    ...['nanoimage-vs-squoosh', 'nanoimage-vs-photopea'].flatMap(slug =>
      ['/blog/' + slug, '/zh/blog/' + slug]),
    '/blog/image-compression-benchmark-2026-nanoimage-vs-tinypng-vs-squoosh',
  ].map(route => [route, '2026-12-30']),
])

// Release dates apply only to the edited language/tool pairs.
for (const [slug, variants] of Object.entries(policy.tools)) {
  for (const [lang, tier] of Object.entries(variants)) {
    if (tier === 'S' || ['upscale-image', 'gif-maker', 'object-remover', 'video-to-gif'].includes(slug) || (lang !== 'en' && ['crop-image', 'resize-image', 'add-text'].includes(slug))) {
      contentUpdates.set((lang === 'en' ? '' : '/' + lang) + '/' + slug, policy.reviewedOn)
    }
  }
}

function publishedLastmods() {
  const dates = new Map()
  if (!existsSync(PUBLIC_SM)) return dates
  const xml = readFileSync(PUBLIC_SM, 'utf8')
  for (const [block] of xml.matchAll(/<url>[\s\S]*?<\/url>/g)) {
    const href = block.match(/<loc>([^<]+)<\/loc>/)?.[1]
    const date = block.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1]
    if (href?.startsWith(HOST + '/') && date) dates.set(href.slice(HOST.length), date)
  }
  return dates
}

function resolveLastmod(route, published) {
  const previous = published.get(route)
  const updated = contentUpdates.get(route)
  if (updated && (!previous || updated > previous)) return updated
  return previous || TODAY
}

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
  if (cleanPath === '/sitemap' || cleanPath === '/blog') {
    return { group: 1, changefreq: 'weekly', priority: '0.8' }
  }
  if (cleanPath === '/cli' || cleanPath === '/docs/cli') return { group: 1, changefreq: 'monthly', priority: '0.7' }
  if (cleanPath === '/privacy-policy' || cleanPath === '/terms-of-use') return { group: 4, changefreq: 'yearly', priority: '0.3' }
  if (cleanPath.startsWith('/tools/')) return { group: 2, changefreq: 'monthly', priority: '0.6' }
  if (cleanPath.startsWith('/blog/')) return { group: 3, changefreq: 'monthly', priority: '0.7' }
  const slug = cleanPath.slice(1)
  const priority = HIGH_INTENT_SLUGS.has(slug) ? '0.9' : '0.8'
  return { group: 2, changefreq: 'weekly', priority }
}

export function collectEntries() {
  const htmlFiles = walkHtml(OUT_DIR)
  const published = publishedLastmods()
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
    const lastmod = resolveLastmod(route, published)
    entries.push({
      href: expectedHref,
      route,
      cleanPath: parsed.cleanPath,
      langOrder: parsed.lang ? LANG_ORDER.indexOf(parsed.lang) + 1 : 0,
      lastmod,
      ...meta,
    })
  }

  entries.sort((a, b) => {
    if (a.group !== b.group) return a.group - b.group
    if (a.cleanPath !== b.cleanPath) return a.cleanPath.localeCompare(b.cleanPath)
    return a.langOrder - b.langOrder
  })

  return entries
}

function generateFromOut() {
  const entries = collectEntries()
  const googleEntries = entries.filter((item) => GOOGLE_ROUTES.has(item.route))
  // Check exported HTML against both published lists before replacing either.
  audit({ urls: entries.map(e => e.route), priority: googleEntries.map(e => e.route) })
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '',
  ]
  for (const item of entries) {
    lines.push(`  <url>
    <loc>${item.href}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`)
  }
  lines.push('</urlset>', '')
  const xml = lines.join('\n')
  writeFileSync(PUBLIC_SM, xml)
  if (existsSync(OUT_DIR)) {
    writeFileSync(OUT_SM, xml)
  }
  console.log(`[gen-sitemap] verified & wrote ${entries.length} indexable 200 URLs (with <lastmod>) to public/sitemap.xml and out/sitemap.xml`)

  const googleLines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '',
  ]
  for (const item of googleEntries) {
    googleLines.push(`  <url>
    <loc>${item.href}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`)
  }
  googleLines.push('</urlset>', '')
  const googleXml = googleLines.join('\n')
  writeFileSync(PUBLIC_SM_GOOGLE, googleXml)
  if (existsSync(OUT_DIR)) {
    writeFileSync(OUT_SM_GOOGLE, googleXml)
  }
  console.log(`[gen-sitemap] verified & wrote ${googleEntries.length} Google priority URLs to public/sitemap-google.xml and out/sitemap-google.xml`)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (existsSync(OUT_DIR)) generateFromOut()
  else console.log('[gen-sitemap] out/ not built yet; skipping prebuild pass (will run in postbuild)')
}
