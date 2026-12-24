// Node 22+ — node --experimental-strip-types scripts/test-backdrop.mjs
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { countFadedPixels, maskBackdrop } from '../src/lib/backdrop-edge.ts'

// The photographs, levels and approximate selection percentages are published on the page.
for (const [source, high, expected, x, y, damaged] of [
  ['change-background/headshot-before', 16, [52, 60, 68], 185, 90, 378],
  ['change-color/sneaker-before', 13, [64, 72, 76], 108, 189, 168],
]) {
  const path = fileURLToPath(new URL('../public/assets/showcase/v2/' + source + '.webp', import.meta.url))
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width, height } = info
  assert.deepEqual([width, height], [400, 260])
  for (const [index, level] of [3, 7, high].entries()) {
    const pixels = new Uint8ClampedArray(data)
    const selected = maskBackdrop(pixels, width, height, level)
    const percent = selected * 100 / (width * height)
    // Allow small RGB differences across WebP decoder versions.
    assert.ok(Math.abs(percent - expected[index]) < 1, source + ' unexpected selected area ' + percent)
    const faded = countFadedPixels(pixels, width, x, y)
    assert.ok(level === high ? Math.abs(faded - damaged) < 12 : faded === 0)
    console.log(source, level + '%', selected + '/' + (width * height), percent.toFixed(1) + '%', 'faded', faded + '/400')
  }
}

// A white pixel inside a black ring must remain opaque until explicitly selected.
const fixture = new Uint8ClampedArray(9 * 9 * 4).fill(255)
for (let y = 2; y <= 6; y++) {
  for (let x = 2; x <= 6; x++) {
    if (x === 4 && y === 4) continue
    const start = (y * 9 + x) * 4
    fixture.fill(0, start, start + 3)
  }
}
const auto = fixture.slice()
assert.equal(maskBackdrop(auto, 9, 9, 7), 56)
assert.equal(auto[3], 0)
assert.equal(auto[40 * 4 + 3], 255)
const manual = fixture.slice()
assert.equal(maskBackdrop(manual, 9, 9, 7, [{ x: 4, y: 4 }]), 57)
assert.equal(manual[40 * 4 + 3], 0)
assert.equal(manual[39 * 4 + 3], 255)
