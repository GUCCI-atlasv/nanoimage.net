// After npm run build, verify the rendered navigation against the tool schema.
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const origin = 'https://nanoimage.net'
const read = file => readFileSync(join('out', file), 'utf8')
const { routes } = JSON.parse(readFileSync('.next/prerender-manifest.json', 'utf8'))
const tools = Object.keys(routes).filter(path => routes[path].srcRoute?.endsWith('/[tool]'))
assert.ok(tools.includes('/es/upscale-image'))
for (const path of tools) {
  const file = path.slice(1) + '.html'
  const html = read(file)
  const main = html.split('<main>')[1]?.split('</main>')[0] ?? ''
  const navs = [...main.matchAll(/<nav class="breadcrumbs"[^>]*>(.*?)<\/nav>/gs)]
  assert.equal(navs.length, 1, file)
  const nav = navs[0][1]
  assert.equal((nav.match(/aria-current="page"/g) ?? []).length, 1, file)
  const links = [...nav.matchAll(/<a href="([^"]+)"/g)].map(m => m[1])
  const home = path.slice(0, path.lastIndexOf('/')) || '/'
  assert.equal(links.length, 2, file)
  assert.equal(links[0], home, file)
  assert.ok(links[1].startsWith((home === '/' ? '' : home) + '/tools/'), file)
  for (const href of links) {
    assert.ok(existsSync(join('out', (href === '/' ? 'index' : href) + '.html')), href)
  }
  const graphs = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap(match => JSON.parse(match[1])['@graph'] ?? [])
  const lists = graphs.filter(node => node['@type'] === 'BreadcrumbList')
  assert.equal(lists.length, 1, file)
  const urls = lists[0].itemListElement.map(item => new URL(item.item).href)
  assert.deepEqual(urls, [...links, path].map(href => origin + href), file)
}
const spanish = read('es/upscale-image.html').split('<main>')[1].split('</main>')[0]
assert.match(spanish, /href="\/es">Inicio<\/a>.*href="\/es\/tools\/optimize-images">Herramientas<\/a>.*aria-current="page">Ampliar imagen<\/span>/s)
assert.doesNotMatch(spanish, /title-doodle|Quick Start Guide|Quick Tips|Works in your browser|Upscale Settings|Upload an image to upscale|Resampling Method/)
assert.ok(spanish.includes('Guía rápida') && spanish.includes('Método de remuestreo'))
console.log('Passed single breadcrumbs, localized destinations and structured URLs on', tools.length, 'tool pages')
