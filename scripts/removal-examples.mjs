// Run from the project root with Node 22.13+
// node --experimental-strip-types scripts/removal-examples.mjs [--check]
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { inpaintMasked } from '../src/ai/lib/objectRemover.ts'
import { removalExamples, exampleMask } from '../src/ai/lib/removalExamples.ts'

// Minimal Canvas pixel I/O for the real inpainting function. No substitute filter.
function canvas(data, width, height) {
  const c = { data, width, height }
  c.getContext = () => ({
    getImageData: () => ({ data: c.data }),
    putImageData: (pixels) => { c.data = pixels.data },
  })
  return c
}
globalThis.document = { createElement: () => canvas() }
globalThis.ImageData = class { constructor(data) { this.data = data } }

const dest = 'public/assets/removal'
const check = process.argv.includes('--check')
if (!check) await mkdir(dest, { recursive: true })
for (const example of removalExamples) {
  const { data: src, info: { width, height } } = await sharp('public' + example.url).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  assert.deepEqual([width, height], [400, 260])
  const mask = exampleMask(example, width, height)
  const { data: out } = await inpaintMasked(canvas(src, width, height), canvas(mask, width, height), () => {})
  const overlay = Buffer.from(src)
  let selected = 0, changed = 0, delta = 0
  for (let i = 0; i < src.length; i += 4) {
    if (!mask[i + 3]) {
      for (let j = 0; j < 4; j++) assert.equal(src[i+j], out[i+j])
      continue
    }
    selected++
    let diff = 0
    for (let j = 0; j < 3; j++) {
      overlay[i+j] = Math.round((src[i+j] * 115 + [220, 40, 40][j] * 140) / 255)
      diff += Math.abs(src[i+j] - out[i+j])
    }
    if (diff) changed++
    delta += diff
  }
  assert.equal(selected, example.selected, example.id)
  console.log(example.id, { selected, changed, meanChannelChange: (delta / (selected * 3)).toFixed(2) })
  const [left, top, w, h] = example.crop
  const panels = await Promise.all([src, overlay, out].map(async (data, i) => ({
    input: await sharp(data, { raw: { width, height, channels: 4 } }).extract({ left, top, width: w, height: h }).png().toBuffer(),
    left: w * i, top: 0,
  })))
  const image = await sharp({ create: { width: w * 3, height: h, channels: 4, background: 'white' } }).composite(panels).png().toBuffer()
  const path = dest + '/' + example.id + '.png'
  if (check) {
    const expected = await sharp(await readFile(path)).raw().toBuffer()
    assert.ok(expected.equals(await sharp(image).raw().toBuffer()), 'Rebuild preview for ' + example.id)
  } else await writeFile(path, image)
}
