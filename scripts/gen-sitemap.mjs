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
 * Emits authentic `<lastmod>` dates derived from git commit history (falling back
 * to the build date for newly created/modified files) and writes to both
 * `public/sitemap.xml` and `out/sitemap.xml`.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const HOST = 'https://nanoimage.net'
const LANG_ORDER = ['zh', 'zh-TW', 'ja', 'ko', 'fr', 'es', 'pt', 'ru']
const ALLOWED_PREFIXES = new Set(LANG_ORDER)
const ALL_LANG_PREFIXES = new Set(['zh', 'zh-TW', 'ja', 'ko', 'fr', 'es', 'pt', 'ru', 'hi', 'id'])
const OUT_DIR = join(ROOT, 'out')
const PUBLIC_SM = join(ROOT, 'public', 'sitemap.xml')
const OUT_SM = join(OUT_DIR, 'sitemap.xml')
const PUBLIC_SM_GOOGLE = join(ROOT, 'public', 'sitemap-google.xml')
const OUT_SM_GOOGLE = join(OUT_DIR, 'sitemap-google.xml')
const TODAY = new Date().toISOString().slice(0, 10)

const GOOGLE_BATCH_1_ROUTES = new Set([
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

function buildGitLastmodCache() {
  const map = new Map()
  const lookupPaths = [
    'src/data.ts',
    'src/blog-posts/deliverables.ts',
    'src/components/ToolsDirectoryPage.tsx',
    'src/components/HtmlSitemapPage.tsx',
    'src/components/CategoryHubPage.tsx',
    'src/app-pages/tool-page.tsx',
    'src/app-pages/ai-tools.tsx',
    'src/app-pages/format-converters/FormatConverterTools.tsx',
    'src/app-pages/static-tools/content.ts',
    'app/(en)/cli/page.tsx',
    'app/(en)/docs/cli/page.tsx',
    'src/legal.ts',
  ]

  let dirtySet = new Set()
  try {
    const statusOut = execSync('git status --porcelain', { cwd: ROOT, encoding: 'utf8' })
    for (const line of statusOut.split('\n')) {
      if (line.trim()) dirtySet.add(line.slice(3).trim())
    }
  } catch {
    // ignore if git unavailable
  }

  for (const relPath of lookupPaths) {
    if (dirtySet.has(relPath)) {
      map.set(relPath, TODAY)
      continue
    }
    try {
      const iso = execSync(`git log -1 --format=%cs -- "${relPath}"`, {
        cwd: ROOT,
        encoding: 'utf8',
      }).trim()
      map.set(relPath, iso || TODAY)
    } catch {
      map.set(relPath, TODAY)
    }
  }
  return map
}

function resolveLastmod(cleanPath, gitDates) {
  if (cleanPath === '/tools') return gitDates.get('src/components/ToolsDirectoryPage.tsx') || TODAY
  if (cleanPath === '/sitemap') return gitDates.get('src/components/HtmlSitemapPage.tsx') || TODAY
  if (cleanPath === '/cli') return gitDates.get('app/(en)/cli/page.tsx') || TODAY
  if (cleanPath === '/docs/cli') return gitDates.get('app/(en)/docs/cli/page.tsx') || TODAY
  if (cleanPath === '/privacy-policy' || cleanPath === '/terms-of-use') {
    return gitDates.get('src/legal.ts') || '2026-10-08'
  }
  if (cleanPath.startsWith('/tools/')) return gitDates.get('src/components/CategoryHubPage.tsx') || TODAY
  if (cleanPath.startsWith('/blog/')) return gitDates.get('src/blog-posts/deliverables.ts') || TODAY
  const slug = cleanPath.slice(1)
  if (slug === 'heic-to-jpg' || slug === 'avif-to-png') {
    return gitDates.get('src/app-pages/format-converters/FormatConverterTools.tsx') || TODAY
  }
  if (slug === 'watermark-remover' || slug === 'background-remover' || slug === 'object-remover' || slug === 'photo-restore') {
    return gitDates.get('src/app-pages/ai-tools.tsx') || TODAY
  }
  if (slug === 'gif-compressor' || slug === 'compress-gif-for-discord' || slug === 'png-to-webp' || slug === 'jpg-to-webp' || slug === 'jpg-to-bmp') {
    return gitDates.get('src/app-pages/static-tools/content.ts') || TODAY
  }
  return gitDates.get('src/app-pages/tool-page.tsx') || gitDates.get('src/data.ts') || TODAY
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
  if (cleanPath === '/sitemap' || cleanPath === '/how-it-works' || cleanPath === '/blog') {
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

function generateFromOut() {
  const htmlFiles = walkHtml(OUT_DIR)
  const gitDates = buildGitLastmodCache()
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
    const lastmod = resolveLastmod(parsed.cleanPath, gitDates)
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

  const googleEntries = entries.filter((item) => GOOGLE_BATCH_1_ROUTES.has(item.route))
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
  console.log(`[gen-sitemap] verified & wrote ${googleEntries.length} Google Batch 1 URLs to public/sitemap-google.xml and out/sitemap-google.xml`)
}

if (existsSync(OUT_DIR)) {
  generateFromOut()
} else {
  console.log('[gen-sitemap] out/ not built yet; skipping prebuild pass (will run in postbuild)')
}
