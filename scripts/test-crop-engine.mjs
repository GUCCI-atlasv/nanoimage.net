// Run with node --experimental-strip-types scripts/test-crop-engine.mjs
import assert from 'node:assert/strict'
import { cropBlob, drawCrop, fitCrop, smartCrop } from '../src/lib/crop-engine.ts'

const source = { width: 800, height: 600 }
const full = { x: 0, y: 0, ...source }
assert.deepEqual(fitCrop(800, 600, 0), full)
assert.deepEqual(fitCrop(800, 600, 16 / 9), { x: 0, y: 75, width: 800, height: 450 })
assert.deepEqual(fitCrop(800, 600, 1), { x: 100, y: 0, width: 600, height: 600 })
for (let i = 0; i < 9; i++) {
  assert.equal(fitCrop(800, 600, 1, i).x, i % 3 * 100)
  assert.equal(fitCrop(600, 800, 1, i).y, Math.floor(i / 3) * 100)
  for (const [w, h] of [[1, 1], [1023, 457], [7, 133], [101, 83]]) {
    for (const r of [0, 1, 16 / 9, 4 / 5, 2.39]) {
      const box = fitCrop(w, h, r, i)
      assert.ok(box.x >= 0 && box.width > 0 && box.x + box.width <= w)
      assert.ok(box.y >= 0 && box.height > 0 && box.y + box.height <= h)
      assert.ok(Object.values(box).every(Number.isInteger))
    }
  }
}
for (const bad of [-1, NaN, Infinity]) assert.throws(() => fitCrop(10, 20, bad), /INVALID_CROP/)

// Record real drawing decisions separately from browser-specific codec output.
const calls = []
let pixels = () => 255
let encoder = () => 4000
let mimeOverride
let lastCanvas
function canvas() {
  const ctx = {
    save() { calls.push(['save']) },
    restore() { calls.push(['restore']) },
    fillRect(...args) { calls.push(['fill', this.fillStyle, ...args]) },
    drawImage(_img, ...args) { calls.push(['draw', ...args]) },
    beginPath() {},
    arc(...args) { calls.push(['arc', ...args]) },
    clip() { calls.push(['clip']) },
    stroke() { calls.push(['stroke', this.strokeStyle, this.lineWidth]) },
    getImageData(_x, _y, w, h) {
      const data = new Uint8ClampedArray(w * h * 4)
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = (w * y + x) * 4
        data.set([pixels(x, y), 0, 0, 255], i)
      }
      return { data }
    },
  }
  return {
    getContext: () => ctx,
    toBlob(callback, type, quality) {
      calls.push(['encode', this.width, this.height, type, quality])
      const length = encoder(quality)
      callback(length === null ? null : new Blob([new Uint8Array(length)], { type: mimeOverride || type }))
    },
  }
}

globalThis.document = {
  createElement(tag) {
    assert.equal(tag, 'canvas')
    lastCanvas = canvas()
    return lastCanvas
  },
}

// CSS layout dimensions must not affect the coordinates of the source.
const displayed = { width: 80, height: 60, naturalWidth: 800, naturalHeight: 600 }
const preview = canvas()
drawCrop(preview, displayed, full, { width: 512, height: 512, circle: true, borderWidth: 6, borderColor: '#987abc' })
assert.deepEqual([preview.width, preview.height], [512, 512])
assert.deepEqual(calls, [
  ['save'], ['arc', 256, 256, 256, 0, 2 * Math.PI], ['clip'],
  ['draw', 100, 0, 600, 600, 0, 0, 512, 512], ['restore'],
  ['arc', 256, 256, 253, 0, 2 * Math.PI], ['stroke', '#987abc', 6],
])
calls.length = 0
drawCrop(preview, source, { x: 240, y: 160, width: 300, height: 300 },
  { width: 128, borderWidth: 2, background: '#fff0aa' })
assert.deepEqual(calls[0], ['fill', '#fff0aa', 0, 0, 128, 128])
assert.ok(!calls.some(c => c[0] === 'clip'))
assert.deepEqual(calls.find(c => c[0] === 'draw'), ['draw', 240, 160, 300, 300, 0, 0, 128, 128])
assert.throws(() => drawCrop(preview, source, full, { width: 0 }), /INVALID_SIZE/)
assert.throws(() => drawCrop(preview, source, full, { width: 50000 }), /CANVAS_LIMIT/)
assert.throws(() => drawCrop(preview, source, { ...full, x: NaN }), /INVALID_CROP/)
assert.throws(() => drawCrop(preview, source, full, { width: 256, height: 127, circle: true }), /INVALID_SIZE/)

// A blank frame remains centered. High-contrast areas on either axis are retained.
assert.deepEqual(smartCrop(source, 1), fitCrop(800, 600, 1))
pixels = x => x > 180 ? x % 2 * 255 : 0
assert.ok(smartCrop(displayed, 1).x > 150)
pixels = (_, y) => y < 36 ? y % 2 * 255 : 0
assert.ok(smartCrop({ width: 600, height: 800 }, 1).y < 50)
assert.deepEqual(smartCrop(displayed, 0), full)

calls.length = 0
const exact = await cropBlob(source, full, { format: 'image/png', maxBytes: 4000 })
assert.equal(exact.size, 4000)
assert.deepEqual(calls.at(-1), ['encode', 800, 600, 'image/png', undefined])
await assert.rejects(cropBlob(source, full, { format: 'image/png', maxBytes: 3999 }), /SIZE_LIMIT/)
assert.equal(calls.filter(c => c[0] === 'encode').length, 2)
for (const maxBytes of [0, -1, 1.5, NaN, Infinity]) {
  await assert.rejects(cropBlob(source, full, { maxBytes }), /SIZE_LIMIT/)
}
for (const format of ['image/jpeg', 'image/webp']) {
  calls.length = 0
  const opts = { width: 800, height: 800, format, maxBytes: 199_999, quality: 0.95 }
  encoder = q => 20_000 + Math.round(q * 300_000)
  const result = await cropBlob(source, full, opts)
  assert.equal(result.type, format)
  assert.ok(result.size < 200_000 && result.size > 198_000)
  assert.equal(calls.some(c => c[0] === 'fill'), format === 'image/jpeg')
  const encodings = calls.filter(c => c[0] === 'encode')
  assert.ok(encodings.length <= 10 && encodings.every(c => c[1] === 800 && c[2] === 800))
  assert.deepEqual([lastCanvas.width, lastCanvas.height], [0, 0])
  encoder = () => 200_000
  await assert.rejects(cropBlob(source, full, opts), /SIZE_LIMIT/)
  assert.deepEqual([lastCanvas.width, lastCanvas.height], [0, 0])
}
mimeOverride = 'image/png'
await assert.rejects(cropBlob(source, full, { format: 'image/webp' }), /UNSUPPORTED_FORMAT/)
encoder = () => null
await assert.rejects(cropBlob(source, full), /ENCODE_FAILED/)
delete globalThis.document
console.log('Passed crop geometry, 9 anchors, smart framing, circle and avatar draw paths, byte ceilings, MIME and exact dimension checks.')
