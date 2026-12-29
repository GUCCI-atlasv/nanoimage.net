// Run after npm run build. Keep the current product scope and preserve direct links.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const origin = 'https://nanoimage.net'
const languages = ['', '/zh', '/zh-TW', '/es', '/ja', '/fr', '/pt', '/ru']
const legacy = ['/ko', '/hi', '/id']
const converters = ['/jpg-to-bmp', '/jpg-to-webp', '/avif-to-png']
const read = name => readFileSync('out/' + name, 'utf8')
const html = path => read((path.slice(1) || 'index') + '.html')
const retired = /^\/(ko|hi|id)(?:\/|$)/
const links = source => [...source.matchAll(/<a [^>]*href="([^"]+)"/g)].map(m => m[1])

for (const file of ['sitemap.xml', 'sitemap-google.xml']) {
  const paths = [...read(file).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname)
  assert.ok(paths.length)
  for (const path of paths) {
    assert.ok(!retired.test(path), file + ' ' + path)
    if (file === 'sitemap.xml') {
      const page = html(path)
      assert.doesNotMatch(page, /hreflang="(?:hi|id|ko)"/i, path)
      assert.ok(!links(page).some(link => retired.test(link)), path)
    }
  }
}
for (const prefix of [...languages, ...legacy]) {
  const page = html(prefix)
  const cards = [...page.matchAll(/<article class="home-tool-card"><a href="([^"]+)"/g)].map(m => m[1])
  assert.equal(new Set(cards).size, 35, prefix)
  assert.equal(cards.length, 35, prefix)
  assert.match(page, /class="hero-desc">[^<]*35/, prefix)
  if (prefix) assert.match(page, /<title>[^<]*35/, prefix)
  const footer = page.match(/<div class="site-footer-langs"[^>]*>(.*?)<\/div>/s)?.[1]
  assert.deepEqual(links(footer).sort(), languages.map(l => l || '/').sort(), prefix)
  const directory = html(prefix + '/tools')
  const entries = [...directory.matchAll(/<a href="([^"]+)" class="tools-directory-card"><span class="tools-directory-icon"/g)].map(m => m[1])
  assert.equal(new Set(entries).size, 44, prefix)
  assert.equal(entries.length, 44, prefix)
  for (const slug of converters) {
    const path = prefix + slug
    assert.ok(!cards.includes(path), path)
    assert.ok(links(page.split('</header>')[0]).includes(path), path)
    assert.ok(entries.includes(path), path)
    assert.ok(html(path).includes('rel="canonical" href="' + origin + path + '"'), path)
  }
}
const { routes } = JSON.parse(readFileSync('.next/prerender-manifest.json', 'utf8'))
const oldRoutes = Object.keys(routes).filter(path => retired.test(path))
assert.ok(oldRoutes.length)
for (const path of oldRoutes) {
  const page = html(path)
  assert.match(page, /name="robots" content="noindex, follow"/, path)
  assert.doesNotMatch(page, /hreflang=/i, path)
  assert.ok(page.includes('rel="canonical" href="' + origin + path + '"'), path)
}
console.log('Passed 35 homepage cards, 44 directory tools, 8 languages and', oldRoutes.length, 'legacy URLs.')
