// Run after npm run build. Check the HTML a crawler receives without hydration.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = file => readFileSync('out/' + file, 'utf8')
const origin = 'https://nanoimage.net'
const slugs = ['crop-image', 'batch-crop-images', 'circle-crop-image']
const locales = { en: '', 'zh-Hans': '/zh', 'zh-Hant': '/zh-TW', ja: '/ja', es: '/es', pt: '/pt', fr: '/fr', ru: '/ru' }
const html = path => read(path.slice(1) + '.html')
const body = path => html(path).split('<main>')[1].split('</main>')[0]
const urls = file => {
  assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/' + file), file)
  const list = [...read(file).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
  assert.equal(new Set(list).size, list.length, file)
  return new Set(list)
}
const sitemap = urls('sitemap.xml')
const priority = urls('sitemap-google.xml')
for (const url of priority) assert.ok(sitemap.has(url), url)
const links = (from, dests) => {
  const source = body(from)
  for (const dest of dests) assert.ok(source.includes('href="' + dest + '"'), from + ' -> ' + dest)
}
for (const slug of slugs) {
  const route = '/' + slug
  const languages = { 'x-default': origin + route }
  for (const [lang, prefix] of Object.entries(locales)) languages[lang] = origin + prefix + route
  const heading = content => content.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1]
  for (const prefix of [...Object.values(locales), '/hi', '/id', '/ko']) {
    const path = prefix + route
    const source = html(path)
    const main = body(path)
    const index = Object.values(locales).includes(prefix)
    assert.equal(sitemap.has(origin + path), index, path)
    assert.equal(/name="robots" content="[^"]*noindex/i.test(source), !index, path)
    assert.equal((main.match(/<h1\b/g) || []).length, 1, path)
    assert.ok(heading(main), path)
    if (prefix) assert.notEqual(heading(main), heading(body(route)), path)
    assert.ok(main.includes('class="crop-links"'), path)
    links(path, slugs.map(s => prefix + '/' + s))
    if (slug === 'crop-image') {
      assert.ok(main.includes('id="crop-by-pixels"') && main.includes('lake-color.webp'), path)
    }
    if (!index) continue
    assert.ok(source.includes('rel="canonical" href="' + origin + path + '"'), path)
    const alt = [...source.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)]
    assert.equal(alt.length, Object.keys(languages).length, path)
    assert.deepEqual(Object.fromEntries(alt.map(m => [m[1], m[2]])), languages, path)
    if (!prefix || (slug !== 'crop-image' && ['/zh', '/ja', '/es', '/pt'].includes(prefix))) {
      assert.ok(priority.has(origin + path), path)
    }
  }
}
for (const page of ['/index', '/tools/edit-images', '/blog/how-to-crop-image-online']) links(page, slugs.map(s => '/' + s))
for (const page of ['/resize-image', '/batch-compress', '/blog/instagram-image-sizes']) links(page, ['/batch-crop-images'])
for (const page of ['/resize-image', '/passport-photo', '/blog/how-to-crop-discord-profile-picture']) links(page, ['/circle-crop-image'])
assert.ok(body('/crop-image').includes('79.8%'))
assert.ok(body('/batch-crop-images').includes('1080 × 2160'))
const circle = body('/circle-crop-image')
for (const example of ['transparent corners', '400 × 260', '130 × 130', 'portrait-circle.png', 'nanoimage-avatars.zip']) {
  assert.ok(circle.includes(example), example)
}
const faq = [...html('/circle-crop-image').matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
  .flatMap(([, json]) => JSON.parse(json)['@graph'] ?? [])
  .find(item => item['@type'] === 'FAQPage')
const visible = [...circle.matchAll(/<dt class="tool-faq-question">([^<]+)<\/dt><dd class="tool-faq-answer"><p>([^<]+)<\/p>/g)]
  .map(([, q, a]) => [q, a].map(s => s.replaceAll('&#x27;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&')))
assert.ok(visible.length >= 6, 'Missing circle crop FAQ')
assert.deepEqual(faq?.mainEntity.map(item => [item.name, item.acceptedAnswer.text]), visible, 'Circle crop FAQ schema and visible text differ')
console.log('Crop pages OK: 33 localized pages, 24 indexable URLs, reciprocal alternates, examples and internal links')
