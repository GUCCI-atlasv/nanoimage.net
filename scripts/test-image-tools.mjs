// Run with node --experimental-strip-types scripts/test-image-tools.mjs
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { runInNewContext } from 'node:vm'
import ts from 'typescript'
import { BATCH_IMAGE_LIMIT, getTargetInfo, invertRGB, isTargetSizeSlug, sizeChange, uniqueArchiveName } from '../src/lib/image-tools.ts'

assert.deepEqual(sizeChange(100, 127), { delta: 27, label: '+27%', savedPercent: 0 })
assert.deepEqual(sizeChange(100, 100), { delta: 0, label: '0%', savedPercent: 0 })
assert.deepEqual(sizeChange(100, 62), { delta: -38, label: '−38%', savedPercent: 38 })
assert.equal(sizeChange(2000, 2001).label, '+<1%')
assert.equal(sizeChange(0, 1).label, '—')

const used = new Set()
assert.deepEqual(['a.jpg', 'a.jpg', 'A.JPG', 'a.png', 'a (2).jpg'].map(name => uniqueArchiveName(name, used)),
  ['a.jpg', 'a (2).jpg', 'A (3).JPG', 'a.png', 'a (2) (2).jpg'])

const pixels = new Uint8ClampedArray([0, 0, 255, 255, 29, 70, 255, 128, 255, 255, 255, 0])
const original = pixels.slice()
invertRGB(pixels)
assert.deepEqual([...pixels], [255, 255, 0, 255, 226, 185, 0, 128, 0, 0, 0, 0])
invertRGB(pixels)
assert.deepEqual(pixels, original)

// Exercise the page's actual upload and compression decisions without React or a browser.
const source = await readFile(new URL('../src/app-pages/tool-page.tsx', import.meta.url), 'utf8')
function section(start, end) {
  const from = source.indexOf(start)
  const to = source.indexOf(end, from)
  assert.ok(from >= 0 && to > from, 'Missing test section ' + start)
  return source.slice(from, to)
}
function compile(code, context) {
  const js = ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText
  return runInNewContext(js, context)
}

assert.equal(BATCH_IMAGE_LIMIT, 50)
let loaded = 0, error = ''
const batch = compile(`(accepted => {
  ${section('const maxFiles = tool.slug', 'const first = accepted[0]')}
})`, {
  BATCH_IMAGE_LIMIT, tool: { slug: 'batch-compress' }, t: { tool: { errorTooMany: '{max}' } },
  setFiles: files => { loaded = files.length }, setError: message => { error = message },
})
batch(Array(50))
assert.deepEqual([loaded, error], [50, ''])
loaded = 0
batch(Array(51))
assert.deepEqual([loaded, error], [0, '50'])

// Deterministic encoder sizes isolate byte boundaries from browser codec differences.
let encodedSize
const compress = compile(section('function decideAutoOutputFormat(', 'function TargetSizeCompressor(') + '\ncompressImageToTarget', {
  loadBitmap: () => ({ width: 640, height: 480 }),
  document: { createElement: () => ({ getContext: () => ({ drawImage() {} }) }) },
  createImageBitmap: canvas => canvas,
  canvasToBlob: canvas => ({ size: encodedSize(canvas.width) }),
})
const opts = { format: 'auto', allowResize: false, removeMetadata: false, maxWidth: 'auto', qualityPreference: 'best' }
const ready = compile(`((targetBytes, results, files = results, isProcessing = false) => {
  ${section('const canDownload = (item:', 'const downloadOne =')}
  return canDownloadAll
})`, {})
for (const kb of [20, 50, 100, 200, 500, 1000]) {
  const label = kb === 1000 ? '1MB' : kb + 'KB'
  const slug = 'compress-image-to-' + label.toLowerCase()
  const limit = kb * 1000
  const target = getTargetInfo(slug)
  assert.ok(isTargetSizeSlug(slug))
  assert.deepEqual(target, { kb, bytes: limit - 1, label })
  const run = (size, changes) => compress({ size, type: 'image/jpeg' }, target.bytes, { ...opts, ...changes })
  encodedSize = () => { throw new Error('Unexpected re-encode of a valid original') }
  assert.equal((await run(limit - 1)).status, 'already-under', slug)
  encodedSize = () => limit - 1
  assert.equal((await run(limit)).status, 'success', slug)
  assert.equal((await run(limit - 1, { removeMetadata: true })).status, 'success', slug)
  encodedSize = () => limit
  const failed = await run(limit + 1)
  assert.equal(failed.status, 'failed', slug)
  encodedSize = width => width === 640 ? limit : limit - 1
  const resized = await run(limit + 1, { allowResize: true })
  assert.deepEqual([resized.status, resized.resized, resized.outputSize], ['success', true, limit - 1], slug)
  const good = { result: resized }
  assert.equal(ready(target.bytes, [good]), true)
  assert.equal(ready(target.bytes, [good, { result: failed }]), false)
  assert.equal(ready(target.bytes, [good, { result: { ...resized, outputSize: limit } }]), false)
  assert.equal(ready(target.bytes, [good], Array(2)), false)
  assert.equal(ready(target.bytes, [good], Array(1), true), false)
}
for (const badSlug of ['compress-image', 'compress-image-to-0kb', 'toString']) {
  assert.equal(isTargetSizeSlug(badSlug), false)
  assert.equal(getTargetInfo(badSlug), null)
}
console.log('Passed 6 decimal file-size limits, original retention, re-encoding, resize, failure, 50/51 batch and RGBA inversion checks.')
