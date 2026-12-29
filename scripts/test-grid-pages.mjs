// Run after the static export. Use --live for a post-deploy HTTP check.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const origin = 'https://nanoimage.net'
const live = process.argv.includes('--live')
const locales = { en: '', 'zh-Hans': '/zh', 'zh-Hant': '/zh-TW', ja: '/ja', fr: '/fr', es: '/es', pt: '/pt', ru: '/ru' }
const alternates = { 'x-default': origin + '/grid-maker' }
for (const [lang, prefix] of Object.entries(locales)) alternates[lang] = origin + prefix + '/grid-maker'

async function load(path) {
  if (!live) {
    const name = path.endsWith('.xml') ? path : (path === '/' ? '/index' : path) + '.html'
    return readFile(join('out', name), 'utf8')
  }
  const response = await fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(20000) })
  assert.equal(response.status, 200, path)
  assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/i, path)
  return response.text()
}
const mainContent = html => html.split('<main>')[1]?.split('</main>')[0] ?? ''
const clean = str => str.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"')
const visibleText = html => clean(html).replace(/\s+/g, ' ')
const expected = Object.values(locales).map(prefix => origin + prefix + '/grid-maker')
for (const path of ['/sitemap.xml', '/sitemap-google.xml']) {
  const xml = await load(path)
  const gridUrls = [...xml.matchAll(/<loc>([^<]+\/grid-maker)<\/loc>/g)].map(match => match[1])
  assert.deepEqual(gridUrls.sort(), [...expected].sort(), path)
}
for (const [language, prefix] of Object.entries(locales)) {
  const path = prefix + '/grid-maker'
  const html = await load(path)
  const main = mainContent(html)
  const body = visibleText(main)
  assert.ok(html.includes(`<html lang="${language}"`), path)
  assert.match(html, /<title>[^<]+NanoImage<\/title>/, path)
  assert.match(html, /<meta name="description" content="[^"]{25,}"/, path)
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i, path)
  assert.ok(html.includes(`rel="canonical" href="${origin + path}"`), path)
  const links = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)]
  assert.equal(links.length, Object.keys(alternates).length, path)
  assert.deepEqual(Object.fromEntries(links.map(([, lang, href]) => [lang, href])), alternates, path)
  assert.equal((main.match(/<h1\b/g) || []).length, 1, path)
  assert.match(main, /<h1>[^<]+<\/h1>/, path)
  assert.equal((main.match(/<img [^>]*?src="\/assets\/grid-maker\/[^"]+\.webp"[^>]*?alt="[^"]+"/g) || []).length, 6, path)
  assert.equal((main.match(/class="tool-howto-card"/g) || []).length, 4, path)
  assert.ok(main.includes('<table') && main.includes('A1') && main.includes('Letter'), path)
  for (const slug of ['upscale-image', 'crop-image', 'enhance-image', 'image-to-pdf', 'blog/what-is-grid-maker']) {
    assert.ok(main.includes(`href="${prefix}/${slug}"`), path + ' to ' + slug)
  }
  for (const slug of ['image-collage', 'resize-image', 'crop-image', 'image-to-pdf']) {
    const refer = mainContent(await load(prefix + '/' + slug))
    assert.ok(refer.includes(`href="${path}"`), prefix + '/' + slug)
    if (!prefix) assert.match(refer, /href="\/grid-maker"><strong>Drawing Grid Maker<\/strong>/)
  }
  const graph = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap(m => JSON.parse(m[1])['@graph'] ?? [])
  const node = type => {
    const matches = graph.filter(n => n['@type'] === type)
    assert.equal(matches.length, 1, path + ' ' + type)
    return matches[0]
  }
  const app = node('WebApplication')
  assert.equal(app.applicationCategory, 'DesignApplication')
  assert.equal(app.url, origin + path)
  assert.equal(app.offers.price, '0')
  assert.equal(node('BreadcrumbList').itemListElement.at(-1).item, origin + path)
  const questions = node('FAQPage').mainEntity
  assert.equal(questions.length, (main.match(/<dt /g) || []).length, path)
  for (const q of questions) {
    for (const text of [q.name, q.acceptedAnswer.text]) {
      assert.ok(body.includes(text.replace(/\s+/g, ' ')), path + ' ' + text)
    }
  }
  for (const step of node('HowTo').step) assert.ok(body.includes(step.text), path)
  for (const page of [html, await load(prefix || '/')]) {
    assert.doesNotMatch(page, /NanoImage requires JavaScript/)
    assert.match(page, /<\/main>.*<div data-nosnippet(?:="")?><noscript>/s)
  }
}
if (!live) {
  for (const lang of ['hi', 'id', 'ko']) {
    assert.match(await load('/' + lang + '/grid-maker'), /<meta name="robots" content="noindex/)
  }
}
console.log('Passed', live ? 'production' : 'static', 'Grid Maker checks for', expected.length, 'locales, inbound links, FAQ and HowTo parity, both sitemaps and homepages.')
