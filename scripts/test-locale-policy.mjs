// After npm run build, run with node --experimental-strip-types.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { validateChange } from './audit-locales.mjs'
import { isMenuLanguage, isIndexedUrlLang } from '../lib/i18n-utils.ts'

const read = path => readFileSync(path, 'utf8')
const report = JSON.parse(read('.next/localization-audit.json'))
assert.deepEqual(report.errors, [])
const byPath = new Map(report.rows.map(row => [row.path, row]))
const policy = JSON.parse(read('src/config/indexing.json'))
const manifest = JSON.parse(read('.next/prerender-manifest.json'))
const pages = Object.keys(manifest.routes).filter(p => !['/rss.xml', '/_not-found'].includes(p))
assert.deepEqual([...byPath.keys()].sort(), pages.sort())
assert.equal(report.rows.length, pages.length)
assert.equal(Object.values(report.pageTotals).reduce((sum, n) => sum + n, 0), pages.length)
for (const row of report.rows) {
  const isTool = manifest.routes[row.path].srcRoute?.endsWith('/[tool]')
  assert.equal(row.gradeSource, isTool ? 'tool-policy' : 'page-review', row.path)
  assert.equal(row.grade === 'C', row.noindex, row.path)
  assert.equal(row.grade !== 'C', row.inSitemap, row.path)
  assert.equal(row.grade, isTool ? row.tier : row.noindex ? 'C' : row.warnings.length ? 'B' : 'A', row.path)
}
assert.equal(byPath.get('/zh/docs/cli').grade, 'C')
assert.equal(byPath.get('/').grade, 'A')

// The help page stays accessible in every language. The video hub only advertises live routes.
const { menu, legacy } = JSON.parse(read('src/config/languages.json'))
for (const lang of [...menu, ...legacy]) {
  const prefix = lang === 'en' ? '' : '/' + lang
  const guide = prefix + '/how-it-works'
  const how = byPath.get(guide)
  assert.ok(how?.noindex && !how.inSitemap && !how.priority, guide)
  const category = prefix + '/tools/video-tools'
  const html = read('out' + category + '.html')
  const main = html.split('<main>')[1].split('</main>')[0]
  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(m => JSON.parse(m[1])['@graph'] ?? [])
  const listing = graph.find(item => item['@type'] === 'CollectionPage')
  assert.deepEqual(listing?.mainEntity.itemListElement.map(item => item.url),
    ['https://nanoimage.net' + prefix + '/video-to-gif'], category)
  const questions = graph.find(item => item['@type'] === 'FAQPage')?.mainEntity
  assert.ok(questions?.length, category)
  assert.doesNotMatch(html.split('</head>')[0] + main + JSON.stringify(graph), /mp3/i, category)
  for (const tool of ['/video-to-gif', '/gif-compressor', '/compress-gif-for-discord']) {
    const path = prefix + tool
    assert.ok(byPath.has(path) && main.includes('href="' + path + '"'), category + ' -> ' + path)
  }
}

// Approvals are per URL. An exception for a different path cannot authorize a removal.
assert.throws(() => validateChange(['/es/grid-maker'], new Set(), ['/grid-maker']), /Review required/)
assert.doesNotThrow(() => validateChange(['/es/grid-maker'], new Set(), ['/es/grid-maker']))
assert.doesNotThrow(() => validateChange(['/grid-maker'], new Set(['/grid-maker', '/es/grid-maker'])))
assert.ok(isMenuLanguage('es') && isIndexedUrlLang('es'))
assert.equal(byPath.get('/es/png-to-webp').tier, 'C')
assert.equal(byPath.get('/es/png-to-webp').inSitemap, false)
assert.ok(byPath.get('/es/grid-maker').inSitemap)
for (const code of ['hi', 'id', 'ko']) {
  assert.ok(!isMenuLanguage(code) && !isIndexedUrlLang(code))
  assert.equal(byPath.get('/' + code + '/grid-maker').tier, 'C')
}

const focus = Object.keys(policy.tools).filter(slug => policy.tools[slug].en === 'S')
assert.equal(focus.length, 10)
let cases = 0
for (const code of policy.markets) {
  const guides = (await import('../src/content/markets/' + code + '.ts'))[code]
  assert.deepEqual(Object.keys(guides).sort(), [...focus].sort())
  for (const [slug, guide] of Object.entries(guides)) {
    const path = (code === 'en' ? '' : '/' + code) + '/' + slug
    const row = byPath.get(path)
    assert.equal(row.tier, 'S', path)
    assert.equal(row.h1, guide.h1, path)
    assert.equal(row.title, guide.title + ' | NanoImage', path)
    assert.equal(row.description, guide.description, path)
    assert.equal(row.caseHeading, guide.heading, path)
    const main = read('out' + path + '.html').split('<main>')[1].split('</main>')[0]
      .replace(/<[^>]*>/g,' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'")
      .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ')
    for (const text of [guide.scenario, ...guide.steps, guide.check, guide.faq.q, guide.faq.a]) {
      assert.ok(text.trim() && main.includes(text.replace(/\s+/g, ' ')), path + ' missing ' + text)
    }
    cases++
  }
}
const localized = report.rows.filter(row => row.lang !== 'en' && row.inSitemap && focus.includes(row.path.split('/').at(-1)))
assert.equal(localized.length, 70)
for (const row of localized) assert.deepEqual(row.warnings, [], row.path)
console.log('Passed removal guard, mixed access tiers, ' + cases + ' guide comparisons and ' + localized.length + ' localized priority routes.')

// A market example alone must not hide missing instructions, FAQs or related tools.
const contentChecks = {
  'black-and-white-image': { sections: 11, questions: 6, links: ['enhance-image', 'change-color', 'add-text', 'change-background', 'invert-image-colors'] },
  'change-background': { sections: 13, questions: 9, links: ['passport-photo', 'background-remover', 'black-and-white-image'] },
  'object-remover': { sections: 8, questions: 6, links: ['tools/ai-tools'] },
  'upscale-image': { sections: 9, questions: 9, links: ['enhance-image', 'resize-image', 'compress-image'] },
}
const plain = text => text.replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, "'").replaceAll('&quot;', '"')
  .replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replace(/\s+/g, ' ').trim()
for (const [slug, spec] of Object.entries(contentChecks)) {
  for (const lang of ['en', 'zh', 'ja', 'es']) {
    const prefix = lang === 'en' ? '' : '/' + lang
    const path = prefix + '/' + slug
    const row = byPath.get(path)
    const html = read('out' + path + '.html')
    const main = html.split('<main>')[1].split('</main>')[0]
    const visible = plain(main)
    const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(match => JSON.parse(match[1])['@graph'] ?? [])
    const node = type => graph.find(item => item['@type'] === type)
    const questions = [...main.matchAll(/<dt\b[^>]*>(.*?)<\/dt>\s*<dd\b[^>]*>(.*?)<\/dd>/gs)]
      .map(([, q, a]) => [plain(q), plain(a)])
    assert.ok((main.match(/<h2\b/g) ?? []).length >= spec.sections, path)
    assert.ok(questions.length >= spec.questions, path)
    assert.equal(new Set(questions.map(([q]) => q)).size, questions.length, path)
    assert.deepEqual(node('FAQPage').mainEntity.map(q => [q.name, q.acceptedAnswer.text]), questions, path)
    for (const dest of spec.links) assert.ok(main.includes('href="' + prefix + '/' + dest + '"'), path + ' -> ' + dest)
    if (slug === 'upscale-image') assert.doesNotMatch(visible, /2025/, path)
    if (slug === 'change-background') {
      for (const percent of [60,68,95,72,76,42]) assert.ok(visible.includes(percent + '%'), path + ' ' + percent)
      if (lang === 'zh') assert.match(visible, /白瓷杯/)
      if (lang === 'ja') assert.equal(node('BreadcrumbList').itemListElement.at(-1).name, row.h1)
    }
    if (slug === 'object-remover') {
      assert.match(visible, /1[,. ]?592/, path)
      assert.match(visible, /50\s?MB/i, path)
    }
    if (slug === 'black-and-white-image') {
      for (const n of ['136','137','228','229']) assert.ok(visible.includes(n), path + ' ' + n)
      if (lang === 'ja') assert.equal(node('HowTo').step.length, 4)
    }
    if (lang === 'ja' || lang === 'es') {
      assert.doesNotMatch(main, />ai-tools<|>edit-images</)
      const footer = html.split('<footer')[1].split('</footer>')[0]
      assert.doesNotMatch(footer, /Compress &amp; Resize|AI, ID &amp; Privacy|Convert, GIF|Directory &amp; Resources|Watermark Remover|All Tools Directory|Client-Side Image Toolbox/, path)
    }
  }
}
console.log('Passed four-market content, visible answers, schema, sample measurements and links for 16 pages.')

// Inspect generated HTML, including locales that have no market guide.
const spanishFeatures = {
  'black-and-white-image': 'Convertir a escala de grises o a blanco y negro puro',
  'change-background': 'Cambiar el fondo a blanco, color o transparente',
  'object-remover': 'Eliminar objetos y sombras',
  'upscale-image': 'Ampliar a 2×, 3× o 4×',
}
const featureScript = { zh: /\p{Script=Han}/u, 'zh-TW': /\p{Script=Han}/u, ja: /[ぁ-ヿ]/, ru: /[а-я]/i }
for (const [slug, phrase] of Object.entries(spanishFeatures)) {
  for (const lang of menu) {
    const path = (lang === 'en' ? '' : '/' + lang) + '/' + slug
    const html = read('out' + path + '.html')
    const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(match => JSON.parse(match[1])['@graph'] ?? [])
    const node = type => graph.find(item => item['@type'] === type)
    const app = node('SoftwareApplication')
    const third = app.featureList[2]
    assert.ok(third && third.length <= 64 && !/[。！？.!?]$/.test(third), path)
    assert.match(third, featureScript[lang] ?? /[a-z]/i, path)
    if (lang === 'es') assert.equal(third, phrase, path)
    if (slug === 'change-background' && ['es','ja'].includes(lang)) {
      const label = byPath.get(path).h1
      assert.equal(html.match(/class="breadcrumbs".*?aria-current="page">([^<]+)/s)?.[1], label, path)
      assert.equal(node('BreadcrumbList').itemListElement.at(-1).name, label, path)
    }
    if (slug === 'object-remover' || slug === 'black-and-white-image') {
      const url = 'https://nanoimage.net/OG/' + slug + '.png'
      for (const meta of ['property="og:image"', 'name="twitter:image"']) {
        assert.ok(html.includes(meta + ' content="' + url + '"'), path)
      }
      assert.equal(app.screenshot, url, path)
      if (path === '/es/object-remover') assert.equal(node('HowTo').step.length, 3)
      for (const step of node('HowTo')?.step ?? []) assert.equal(step.image, url, path)
      const page = node('WebPage')
      assert.match(page.datePublished, /^\d{4}-\d{2}-\d{2}$/, path)
      assert.ok(page.datePublished <= page.dateModified, path)
      if (path === '/ja/black-and-white-image') assert.equal(page.dateModified, policy.reviewedOn)
    }
  }
}
for (const slug of ['black-and-white-image','object-remover']) {
  const png = readFileSync('out/OG/' + slug + '.png')
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200,630])
}
const japanese = pages.filter(path => path === '/ja' || path.startsWith('/ja/'))
for (const path of japanese) {
  const html = read('out' + path + '.html')
  const entries = [...html.matchAll(/<a class="dropdown-tool" href="\/ja\/([^"]+)".*?<strong>([^<]+)/gs)]
  for (const [slug, name] of Object.entries({
    'heic-to-jpg': 'HEICからJPGに変換',
    'avif-to-png': 'AVIFからPNGに変換',
    'watermark-remover': '透かし・日付を消す',
  })) {
    const labels = entries.filter(m => m[1] === slug)
    assert.ok(labels.length && labels.every(m => m[2] === name), path + ' ' + slug)
  }
}
console.log('Passed localized schema for ' + (menu.length * 4) + ' pages and dropdowns on ' + japanese.length + ' Japanese pages.')
