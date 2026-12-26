// Check the exported HTML. Run after npm run build.
import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'

const read = file => readFileSync('out/' + file, 'utf8')
const origin = 'https://nanoimage.net'
const paths = map => [...read(map).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname)
const sitemap = new Set(paths('sitemap.xml'))
const priority = new Set(paths('sitemap-google.xml'))
const html = path => read((path === '/' ? 'index' : path.slice(1)) + '.html')
const main = path => html(path).split('<main>')[1].split('</main>')[0]
const text = content => content.replace(/<[^>]*>/g, '').replaceAll('&lt;', '<').replace(/[\u00a0\u202f]/g, ' ')
const locales = ['', '/zh', '/zh-TW', '/ja', '/fr', '/es', '/ko', '/pt', '/ru', '/id', '/hi']
const limits = { '20kb': 20000, '50kb': 50000, '100kb': 100000, '200kb': 200000, '500kb': 500000, '1mb': 1000000 }
const sizes = Object.keys(limits).map(label => '/compress-image-to-' + label)
for (const slug of [...sizes, '/batch-compress', '/compress-image', '/compress-gif-for-discord', '/invert-image-colors']) {
  assert.ok(sitemap.has(slug) && priority.has(slug), slug)
  assert.equal((main(slug).match(/<h1\b/g) || []).length, 1, slug)
}
for (const prefix of locales) {
  const hub = main(prefix + '/compress-image')
  const actual = [...hub.matchAll(/<a href="([^"]+)" class="hub-card"/g)].map(m => m[1])
  assert.deepEqual(actual, sizes.map(path => prefix + path), prefix)
  for (const dest of actual) {
    const label = dest.split('-').at(-1)
    const body = main(dest)
    assert.ok(text(body).replace(/[.,\s]/g, '').includes('<' + limits[label] + 'B'), dest)
    if (prefix) assert.doesNotMatch(body, /<h1[^>]*>Compress Image to/, dest)
    assert.equal(!sitemap.has(dest), /name="robots" content="noindex/.test(html(dest)), dest)
  }
  const batch = main(prefix + '/batch-compress')
  assert.match(text(batch.split('upload-zone')[1].split('</label>')[0]), /50/, prefix)
  assert.match(batch, /type="range"[^>]*value="0\.82"/, prefix)
  assert.doesNotMatch(batch, /Compress &amp; Download ZIP/, prefix)
  const inv = main(prefix + '/invert-image-colors')
  assert.ok(inv.includes('id="invert-example-title"') && inv.includes('#FFFF00') && inv.includes('#0000FF'), prefix)
  for (const path of ['/black-and-white-image', '/change-color']) {
    assert.ok(main(prefix + path).includes('href="' + prefix + '/invert-image-colors"'), prefix + path)
  }
}
for (const prefix of ['', '/zh', '/hi', '/id']) {
  for (const [path, value] of [['/compress-gif-for-discord', '20mb'], ['/gif-compressor', '10mb']]) {
    const content = main(prefix + path)
    assert.ok(content.includes('value="' + value + '" selected'), prefix + path)
    for (const preset of ['50mb','25mb','20mb','10mb','discord','5mb','512kb','256kb','custom']) {
      assert.ok(content.includes('option value="' + preset + '"'), path + preset)
    }
  }
}
assert.match(html('/batch-compress'), /<title>Batch Compress Images Online — Free ZIP Download \| NanoImage<\/title>/)
assert.match(main('/batch-compress'), /<h1>Batch Compress Images<\/h1>/)
assert.match(main('/compress-gif-for-discord'), /<h1>Compress GIF for Discord<\/h1>/)
assert.match(html('/compress-image'), /name="description" content="Compress images online for free\./)
assert.match(main('/compress-image-to-100kb'), /<h1>Compress an Image Below 100 KB<\/h1>/)
assert.doesNotMatch(main('/invert-image-colors'), /blue becomes orange/i)
for (const post of ['nanoimage-vs-photopea', 'nanoimage-vs-tinypng']) {
  assert.match(main('/blog/' + post), /href="\/invert-image-colors"/)
}
const alternates = new Map()
for (const path of sitemap) {
  const head = html(path).split('</head>')[0]
  const canonical = head.match(/rel="canonical" href="([^"]+)"/)?.[1]
  assert.equal(new URL(canonical).href, origin + path, path)
  const links = [...head.matchAll(/rel="alternate" hreflang="[^"]+" href="([^"]+)"/gi)].map(m => new URL(m[1]).pathname)
  assert.ok(links.includes(path), path)
  alternates.set(path, links)
}
for (const [path, targets] of alternates) {
  for (const other of targets) assert.ok(alternates.get(other)?.includes(path), path + ' ↔ ' + other)
}
console.log('Passed localized compression links, decimal targets, GIF presets, batch limits, inversion examples, referrals and canonical/alternate checks across', sitemap.size, 'URLs.')
