// Run against the built export. Use --live to check the same pages over HTTPS.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const host = 'https://nanoimage.net'
const live = process.argv.includes('--live')
const languages = ['', '/zh', '/zh-TW', '/ja', '/ko', '/fr', '/es', '/pt', '/ru', '/hi', '/id']
const routes = ['black-and-white-image', 'object-remover', 'change-background']
const local = path => readFile(join('out', path), 'utf8')
async function load(path) {
  if (!live) return local(path.endsWith('.xml') ? path : (path === '/' ? '/index' : path) + '.html')
  const res = await fetch(host + path, {redirect: 'manual', signal: AbortSignal.timeout(20000)})
  assert.equal(res.status, 200, path)
  assert.doesNotMatch(res.headers.get('x-robots-tag') || '', /noindex/i, path)
  return res.text()
}
const paths = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([,href])=>{
  assert.equal(new URL(href).origin, host)
  return new URL(href).pathname
})
const urls = paths(await load('/sitemap.xml'))
const priority = paths(await load('/sitemap-google.xml'))
assert.equal(urls.length,new Set(urls).size)
assert.equal(priority.length,new Set(priority).size)
priority.forEach(path=>assert.ok(urls.includes(path), path))
for(const path of [...routes.map(slug=>'/zh/'+slug), '/zh/grid-maker','/zh/upscale-image','/es/change-color','/es/enhance-image']) {
  assert.ok(priority.includes(path), path)
}
const headers = live ? '' : await local('_headers')
const blocked = new Set([...headers.matchAll(/^(\/\S+)\s+X-Robots-Tag: [^\n]*noindex/gmi)].map(([,path])=>path.replace(/\/$/,'')))
for(const path of live ? priority : urls) {
  assert.ok(!blocked.has(path),path)
  const html = await load(path)
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  assert.ok(canonical === host+path || (path==='/' && canonical===host),path)
  assert.doesNotMatch(html,/<meta name="robots" content="[^"]*noindex/i,path)
  assert.doesNotMatch(html,/<a [^>]*href="\/(es|fr|zh|zh-TW|ru|ko|ja|pt)\/\1\//i,path)
}
for(const prefix of (live ? ['', '/zh'] : languages)) {
  for(const slug of routes) {
    const path = prefix+'/'+slug
    const html = (await load(path)).split('<main')[1]?.split('</main>')[0] || ''
    assert.equal((html.match(/<h1\b/g)||[]).length,1,path)
    if (slug === routes[0]) for (const i of [96,160,232]) assert.ok(html.includes('/assets/threshold/'+i+'.png'),path)
    if (slug === routes[1]) for (const name of ['moon','antenna','pen','cap']) assert.ok(html.includes('/assets/removal/'+name+'.png'),path)
    if (slug === routes[2]) assert.ok(html.includes('edge-probe') && html.includes('headshot-before.webp'),path)
  }
}
console.log('Passed',live ? 'production':'local',urls.length,'sitemap URLs,',priority.length,'priority URLs,',live?6:33,'localized case studies')
