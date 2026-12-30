// Static HTML and published sitemap form the release boundary. Never edit robots here.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = fileURLToPath(import.meta.url)
const root = resolve(here, '../..')
const site = 'https://nanoimage.net'
const read = file => readFileSync(join(root, file), 'utf8')
const locales = JSON.parse(read('src/config/languages.json'))
const rules = JSON.parse(read('src/config/indexing.json'))
const allLangs = new Set([...locales.searchPrefixes, ...locales.menu, ...locales.legacy])
const baseOf = path => {
  const [, first, ...tail] = path.split('/')
  return allLangs.has(first) && first !== 'en' ? [first, '/' + tail.join('/')] : ['en', path]
}
const norm = text => text.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'")
  .replace(/&quot;/g, '"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g, ' ').trim()
const content = (html, tag) => html.match(new RegExp('<' + tag + '\\b[^>]*>([\\s\\S]*?)</' + tag + '>'))?.[1] ?? ''
const clean = html => html.replace(/<(nav|script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
const words = text => text.match(/[A-Za-z]+/g) ?? []
const segments = html => new Set(html.split(/<[^>]*>/g).map(norm).filter(t => words(t).length >= 5))
const routeFile = path => 'out/' + (path === '/' ? 'index' : path.slice(1)) + '.html'
const routesFrom = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => {
  const url = new URL(m[1])
  if (url.origin !== site || url.search || url.hash) throw Error('Invalid sitemap URL ' + m[1])
  return url.pathname
})

export function validateChange(previous, current, approved = []) {
  const removed = [...previous].filter(p => !current.has(p) && !approved.includes(p))
  if (removed.length) throw Error('Review required before dropping published URLs: ' + removed.join(', '))
}

export function audit({ urls, priority, protect = true }) {
  const originals = new Map()
  const listed = new Set(urls)
  const errors = []
  const check = (ok, path, reason) => { if (!ok) errors.push(path + ' — ' + reason) }
  check(listed.size === urls.length && listed.size > 0, 'sitemap.xml', 'Empty or duplicate URLs')
  check(new Set(priority).size === priority.length && priority.length > 0, 'sitemap-google.xml', 'Empty or duplicate URLs')
  for (const path of priority) check(listed.has(path), path, 'Priority URL missing from main sitemap')
  if (protect) {
    for (const [file, current] of [['sitemap.xml', listed], ['sitemap-google.xml', new Set(priority)]]) {
      if (!existsSync(join(root, 'public', file))) throw Error('Missing published baseline ' + file)
      validateChange(routesFrom(read('public/' + file)), current, rules.approvedRemovals?.[file] ?? [])
    }
  }
  const { routes } = JSON.parse(read('.next/prerender-manifest.json'))
  const tools = new Set(Object.keys(routes).filter(p => routes[p].srcRoute?.endsWith('/[tool]')))
  // Include unlisted articles, support pages and archived languages in the report.
  // Framework error output and the RSS feed are not content pages.
  const paths = new Set(Object.keys(routes).filter(p => p !== '/_not-found' && p !== '/rss.xml'))
  for (const path of listed) check(paths.has(path), path, 'Sitemap URL missing from page inventory')
  const rows = []
  const clusters = new Map()
  const guideCases = new Map()
  const totals = { S: 0, A: 0, B: 0, C: 0 }
  const pageTotals = { S: 0, A: 0, B: 0, C: 0 }
  const keyFor = lang => ({ zh: 'zh-Hans', 'zh-TW': 'zh-Hant' })[lang] ?? lang
  const normalizedUrl = href => new URL(href).href
  for (const path of paths) {
    const [lang, base] = baseOf(path)
    const slug = base.slice(1)
    const tool = tools.has(path)
    const published = listed.has(path)
    const tier = tool ? rules.tools[slug]?.[lang] ?? 'C' : null
    if (tool) {
      check(Object.hasOwn(totals, tier), path, 'Invalid tier')
      totals[tier]++
      check(published === (tier !== 'C'), path, 'Index policy and sitemap disagree')
    }
    const source = read(routeFile(path))
    const head = content(source, 'head')
    const body = clean(content(source, 'main'))
    const title = norm(content(head, 'title'))
    const description = norm(head.match(/name="description" content="([^"]*)"/)?.[1] ?? '')
    const h1 = norm(content(body, 'h1'))
    const canonical = [...head.matchAll(/rel="canonical" href="([^"]+)"/g)].map(m => m[1])
    const noindex = /name="robots" content="[^"]*noindex/i.test(head)
    const hreflang = [...head.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)]
    const alternates = new Map(hreflang.map(([,label,href]) => [label, normalizedUrl(href)]))
    const warnings = []
    check(canonical.length === 1 && normalizedUrl(canonical[0]) === site + path, path, 'Canonical mismatch')
    check(published !== noindex, path, 'Robots and sitemap disagree')
    check((body.match(/<h1\b/g) ?? []).length === 1 && !!h1, path, 'Expected one visible H1')
    check(source.includes('<html lang="' + keyFor(lang) + '"'), path, 'Incorrect document language')
    check(title && description && norm(body), path, 'Empty title, description or main')
    check(!/\{(?:count|toolCount|toolName)\}/.test(title + description + norm(body)), path, 'Unresolved placeholder')
    if (published) {
      check(!locales.legacy.includes(lang), path, 'Legacy locale in sitemap')
      check(alternates.size === hreflang.length, path, 'Duplicate hreflang')
      if (hreflang.length || tool) {
        check(alternates.get(keyFor(lang)) === site + path, path, 'Missing self hreflang')
        check(alternates.get('x-default') === site + base, path, 'Invalid x-default')
        clusters.set(path, alternates)
      }
      if (lang !== 'en') {
        if (!originals.has(base)) originals.set(base, segments(clean(content(read(routeFile(base)), 'main'))))
        const shared = [...segments(body)].filter(t => originals.get(base).has(t))
        if (shared.length) warnings.push({ issue: 'check-english', matches: shared.length, sample: shared.sort((a,b) => b.length - a.length)[0].slice(0,150) })
        if (shared.length && (rules.tools[slug]?.en === 'S' || slug === 'video-to-gif')) {
          check(false, path, 'English copy needs review: ' + shared[0].slice(0,100))
        }
      }
      if (slug === 'video-to-gif') check(!/JPG.+PNG.+WebP/i.test(description), path, 'Video description uses still-image formats')
    } else {
      check(!hreflang.length && /name="robots" content="noindex, follow"/.test(head), path, 'C page must stay accessible without alternates')
    }
    let caseHeading = null
    if (tier === 'S') {
      const guide = body.match(/<article class="market-guide"[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? ''
      caseHeading = norm(content(guide, 'h2'))
      const steps = [...guide.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(m => norm(m[1]))
      check(caseHeading && norm(content(guide, 'p')) && guide.includes('class="market-check"'), path, 'Missing example or outcome check')
      check(steps.length === 3 && new Set(steps).size === 3 && steps.every(Boolean), path, 'Expected 3 distinct case steps')
      check(!guideCases.has(caseHeading), path, 'Repeated scenario heading')
      guideCases.set(caseHeading, path)
      const graph = [...source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
        .flatMap(m => JSON.parse(m[1])['@graph'] ?? [])
      const faq = graph.find(n => n['@type'] === 'FAQPage')?.mainEntity ?? []
      check(faq.length && faq.length === (body.match(/<dt\b/g) ?? []).length, path, 'FAQ count does not match schema')
      const first = faq[0]
      const visible = norm(body)
      check(first?.name && first.acceptedAnswer?.text && visible.includes(norm(first.name)) && visible.includes(norm(first.acceptedAnswer.text)), path, 'Missing visible localized FAQ')
      const page = graph.find(n => n['@type'] === 'WebPage')
      check(page?.url === site + path && page?.inLanguage === keyFor(lang) && norm(page.description) === description, path, 'WebPage data does not match localized HTML')
      check(title === norm(head.match(/property="og:title" content="([^"]+)"/)?.[1] ?? ''), path, 'Open Graph title mismatch')
      for (const type of ['property="og:description"', 'name="twitter:description"']) {
        check(norm(head.split(type + ' content="')[1]?.split('"')[0] ?? '') === description, path, 'Social description differs from meta')
      }
    }
    // Non-tool grades describe the exported page. They never change the robots policy.
    const grade = tier ?? (noindex ? 'C' : warnings.length ? 'B' : 'A')
    pageTotals[grade]++
    rows.push({path, lang, tier, grade, gradeSource: tool ? 'tool-policy' : 'page-review',
      noindex, inSitemap: published, priority: priority.includes(path), title, h1, description, caseHeading, warnings})
  }
  for (const [path, links] of clusters) {
    const [lang, base] = baseOf(path)
    for (const [label, href] of links) {
      const target = new URL(href).pathname
      const [other, otherBase] = baseOf(target)
      check(href === site + target && listed.has(target) && otherBase === base, path, 'Invalid alternate ' + href)
      check(label === 'x-default' || keyFor(other) === label, path, 'Incorrect language for ' + href)
      check(clusters.get(target)?.get(keyFor(lang)) === site + path, path, 'Missing return link from ' + target)
    }
    if (tools.has(path)) {
      for (const [l, tier] of Object.entries(rules.tools[base.slice(1)] ?? {})) {
        check(links.has(keyFor(l)) === (tier !== 'C'), path, 'Wrong set of tool alternates: ' + l)
      }
    }
  }
  for (const [slug, pairs] of Object.entries(rules.tools)) {
    if (pairs.en === 'S') {
      for (const code of rules.markets) check(pairs[code] === 'S', slug, 'Missing priority guide for ' + code)
    }
    for (const [code, tier] of Object.entries(pairs)) {
      const dest = (code === 'en' ? '' : '/' + code) + '/' + slug
      check(tools.has(dest) && Object.hasOwn(totals, tier), dest, 'Unrecognized language/tool policy')
    }
  }
  const report = { sitemap: listed.size, priority: priority.length, tools: tools.size, totals, pageTotals,
    warnings: rows.filter(r => r.warnings.length).length, errors, rows }
  mkdirSync(join(root,'.next'), {recursive:true})
  writeFileSync(join(root, '.next/localization-audit.json'), JSON.stringify(report, null, 2))
  console.log('[locales]', rows.length, 'content pages,', pageTotals, listed.size, 'published URLs,', tools.size, 'tool routes,', totals,
    report.warnings, 'review candidates. See .next/localization-audit.json')
  if (errors.length) throw Error(errors.length + ' check(s) failed:\n' + errors.slice(0,20).join('\n'))
  return report
}

if (process.argv[1] && resolve(process.argv[1]) === here) {
  audit({ urls: routesFrom(read('out/sitemap.xml')), priority: routesFrom(read('out/sitemap-google.xml')) })
}

