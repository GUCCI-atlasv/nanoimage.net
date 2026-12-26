// Offline regression checks for both GIF tools. Run with node scripts/test-gif-limits.mjs.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { setImmediate } from 'node:timers/promises'
import { byteLimit, encodeGif, fitGif } from '../public/assets/gif-compressor/compressor-app.js'

const shell = await readFile(new URL('../src/app-pages/static-tools/GifCompressorTool.tsx', import.meta.url), 'utf8')
const limits = {
  discord: 8_000_000, '10mb': 10_000_000, '20mb': 20_000_000, '25mb': 25_000_000,
  '50mb': 50_000_000, '5mb': 5_000_000, '512kb': 512_000, '256kb': 256_000,
}
const settings = { width: 16, height: 16, frameSkip: 1, colors: 128, scale: 1 }
for (const [preset, limit] of Object.entries(limits)) {
  assert.ok(shell.includes('option value="' + preset + '"'), preset)
  assert.equal(byteLimit(preset), limit)
  for (const [original, encoded, met, keptOriginal] of [
    [limit + 10, limit - 1, true, false],
    [limit + 10, limit, false, false],
    [limit - 1, limit, true, true],
    [limit, limit + 10, false, true],
    [limit + 1, limit + 10, false, true],
  ]) {
    const result = fitGif({ ...settings, file: { size: original } }, { ...settings, limit }, () => ({ size: encoded }))
    assert.equal(result.met, met, preset)
    assert.equal(result.keptOriginal, keptOriginal)
    assert.equal(result.blob.size, Math.min(original, encoded))
  }
}
assert.equal(byteLimit('custom', '257'), 257000)
for (const invalid of ['0', '', '2.1', '-1', '1e99', 'NaN', undefined]) assert.equal(byteLimit('custom', invalid), null)
assert.equal(byteLimit('unknown'), null)
assert.throws(() => fitGif({}, { ...settings, limit: null }), RangeError)

globalThis.window = new EventTarget()
await import('../public/assets/gif-compressor/omggif.js')
globalThis.GifReader = window.GifReader
const frames = Array.from({ length: 12 }, (_, f) => ({
  width: 16, height: 16,
  data: Uint8ClampedArray.from({ length: 16 * 16 * 4 }, (_, k) => k % 4 === 3 ? 255 : (k * 71 + f * 41) % 256),
}))
const fixture = (delays, frameSkip) => encodeGif(frames.slice(0, delays.length), delays, { ...settings, frameSkip, repeat: 2 })
async function readDelays(blob) {
  const reader = new GifReader(new Uint8Array(await blob.arrayBuffer()))
  assert.equal(reader.loopCount(), 2)
  return Array.from({ length: reader.numFrames() }, (_, i) => reader.frameInfo(i).delay * 10)
}
for (const skip of [1, 2, 3]) {
  const delays = await readDelays(fixture(Array(12).fill(100), skip))
  assert.deepEqual(delays, Array(12 / skip).fill(100 * skip))
}
const irregular = [30, 70, 100, 20, 90, 40, 50]
assert.deepEqual(await readDelays(fixture(irregular, 2)), [100, 120, 130, 50])
assert.deepEqual(await readDelays(fixture(irregular, 3)), [200, 150, 50])
assert.deepEqual(await readDelays(fixture([655350, 130], 2)), [655350, 130])

// Minimal DOM for the real module's event handlers and decoder. No browser or network.
class Element extends EventTarget {
  dataset = {}
  isConnected = true
  hidden = true
  classList = { toggle() {} }
  removeAttribute(name) { delete this[name] }
  click() { this.dispatchEvent(new Event('click')) }
}
globalThis.ImageData = class {
  constructor(data, width, height) { Object.assign(this, { data, width, height }) }
}
const canvas = {
  getContext: () => ({
    createImageData: (w, h) => new ImageData(new Uint8ClampedArray(w * h * 4), w, h),
    putImageData() {}, drawImage() {},
    getImageData: (_x, _y, w, h) => new ImageData(frames[0].data.slice(0, w * h * 4), w, h),
  }),
  toDataURL: () => 'data:image/png,preview',
}
let completed = 0, shared = 0
window.gtag = (_, name) => { if (name === 'tool_process_complete') completed++ }
window.addEventListener('nanoimage:gif-compressed', () => shared++)
const file = new File([fixture(Array(12).fill(100), 1)], 'test.gif', { type: 'image/gif' })
for (const [index, key, lang] of [[1, '20mb', 'en'], [2, '10mb', 'en'], [3, '20mb', 'zh']]) {
  const nodes = new Map([['.gc-wrap', new Element()]])
  for (const [, id] of shell.matchAll(/id="(gc-[\w-]+)"/g)) nodes.set('#' + id, new Element())
  const $ = id => nodes.get('#gc-' + id)
  globalThis.document = { querySelector: selector => nodes.get(selector), createElement: () => canvas }
  globalThis.location = { pathname: key === '20mb' ? '/compress-gif-for-discord' : '/gif-compressor' }
  nodes.get('.gc-wrap').dataset.gcLang = lang
  $('preset').value = key
  $('scale').value = '100'
  $('colors').value = '128'
  $('frame-skip').value = '1'
  // A new DOM must be wired once, even if two async loads finish after navigation.
  await import('../public/assets/gif-compressor/compressor-app.js?mount=' + index)
  await import('../public/assets/gif-compressor/compressor-app.js?repeat=' + index)
  $('file').files = [file]
  $('file').dispatchEvent(new Event('change'))
  await setImmediate()
  assert.equal($('actions').hidden, false)
  $('compress').click()
  assert.equal(completed, index)
  assert.equal(shared, index)
  assert.equal($('download').hidden, false)
  assert.match($('download').href, /^blob:/)
  assert.ok($('status').textContent.includes(limits[key].toLocaleString('en-US') + ' B'))
  $('preset').value = 'custom'
  $('custom-kb').value = '0'
  $('preset').dispatchEvent(new Event('change'))
  assert.equal($('compress').disabled, true)
  assert.equal($('download').href, undefined)
  $('custom-kb').value = '1'
  $('custom-kb').dispatchEvent(new Event('input'))
  $('compress').click()
  assert.match($('status').textContent, lang === 'zh' ? /未能压到/ : /Target missed/)
  assert.equal($('download').hidden, true)
  assert.equal($('download').href, undefined)
  assert.equal(completed, index)
  assert.equal(shared, index)
  nodes.get('.gc-wrap').dispatchEvent(new Event('nanoimage:gif-dispose'))
}
console.log('Passed GIF size boundaries, timing, over-limit and repeated mount checks.')
