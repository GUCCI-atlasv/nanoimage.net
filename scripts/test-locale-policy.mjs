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
