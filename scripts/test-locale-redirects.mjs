// Run after the static build: node --experimental-strip-types scripts/test-locale-redirects.mjs
import assert from 'node:assert/strict'
import { unstable_generateASSETSBinding } from 'wrangler'
import { langPath, URL_LANG_CODES, URL_TO_LANG } from '../lib/i18n-utils.ts'

const origin = 'https://nanoimage.net'
const abort = new AbortController()
const serve = await unstable_generateASSETSBinding({ directory: 'out', log: console, signal: abort.signal })
const request = path => serve(new Request(origin + path))

try {
  for (const slug of ['upscale-image', 'passport-photo']) {
    const path = '/' + slug
    assert.equal(langPath('en', path), path)
    for (const code of URL_LANG_CODES) {
      const lang = URL_TO_LANG[code]
      const target = '/' + code + path
      assert.equal(langPath(lang, path), target)
      assert.equal(langPath(lang, target), target)
      assert.equal(langPath(lang, target + '?x=1#preview'), target + '?x=1#preview')
      for (const suffix of ['', '/', '?ref=old']) {
        const legacy = '/' + code + target + suffix
        const response = await request(legacy)
        assert.equal(response.status, 301, legacy)
        assert.equal(new URL(response.headers.get('location'), origin).href,
          origin + target + (suffix === '/' ? '' : suffix), legacy)
      }
      const page = await request(target)
      assert.equal(page.status, 200, target)
      assert.ok((await page.text()).includes('rel="canonical" href="' + origin + target + '"'), target)
    }
  }
  assert.equal(langPath('es', '/estimate'), '/es/estimate')
  assert.equal((await request('/es/fr/upscale-image')).status, 404)
  assert.equal((await request('/es/no-such-tool')).status, 404)
  console.log('Passed localized tool paths and Pages redirects for', URL_LANG_CODES.length, 'locales')
} finally {
  abort.abort()
}
