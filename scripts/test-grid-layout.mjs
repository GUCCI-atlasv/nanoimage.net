// node --experimental-strip-types scripts/test-grid-layout.mjs
import assert from 'node:assert/strict'
import { PDFDocument, decodePDFRawStream } from 'pdf-lib'
import sharp from 'sharp'
import { columnLabel, defaultGridOptions, gridLayout, gridLines, gridPdf } from '../src/lib/grid-layout.ts'

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-6, `${actual} ≠ ${expected}`)
}

const blank = gridLayout({ ...defaultGridOptions, unit: 'cm' })
assert.deepEqual([blank.columns, blank.rows, blank.width, blank.height], [19, 27, 190, 270])
assert.deepEqual([0, 25, 26, 49, 52].map(columnLabel), ['A', 'Z', 'AA', 'AX', 'BA'])

for (const [width, height, columns, rows] of [[1600, 1200, 16, 12], [208, 260, 8, 10], [410, 308, 4, 4]]) {
  const layout = gridLayout({ ...defaultGridOptions, columns }, { width, height })
  close(layout.width / layout.height, width / height)
  close(layout.dx, layout.dy)
  assert.deepEqual([layout.columns, layout.rows, layout.pixelWidth, layout.pixelHeight], [columns, rows, width, height])
}
const rectangular = gridLayout({ ...defaultGridOptions, gridType: 'rectangular', unit: 'cm', sideMm: 5, heightMm: 12 })
assert.deepEqual([rectangular.columns, rectangular.rows, rectangular.dx, rectangular.dy], [38, 23, 5, 12])

for (const [gridType, angle] of [['isometric', 30], ['triangular', 60]]) {
  for (const source of [null, { width: 384, height: 256 }, { width: 300, height: 500 }]) {
    const layout = gridLayout({ ...defaultGridOptions, gridType, unit: 'cm' }, source)
    const angles = new Set()
    gridLines(gridType, layout, (x, y, u, v) => {
      if (x === u || y === v) return
      const degrees = Math.atan((v - y) / (u - x)) * 180 / Math.PI
      close(Math.abs(degrees), angle)
      angles.add(Math.sign(degrees))
    })
    assert.equal(angles.size, 2)
  }
}

// Read back both the PDF page and the embedded image transform. Pixel dimensions
// alone must never determine the printed grid spacing.
const png = new Blob([await sharp({ create: { width: 2, height: 2, channels: 3, background: '#fff' } }).png().toBuffer()])
for (const [paper, width, height, spacing, cols, rows] of [
  ['A4', 210, 297, 10, 19, 27],
  ['Letter', 215.9, 279.4, 12.7, 15, 20],
  ['8×10', 203.2, 254, 25.4, 7, 9],
]) {
  const layout = gridLayout({ ...defaultGridOptions, paper, unit: paper === 'A4' ? 'cm' : 'in', sideMm: spacing })
  assert.deepEqual([layout.columns, layout.rows], [cols, rows])
  const file = await gridPdf(PDFDocument, png, layout)
  const pdf = await PDFDocument.load(await file.arrayBuffer())
  assert.equal(pdf.getPageCount(), 1)
  const page = pdf.getPage(0)
  const mm = 25.4 / 72
  close(page.getWidth() * mm, width)
  close(page.getHeight() * mm, height)
  const stream = page.node.Contents().lookup(0)
  const content = Buffer.from(decodePDFRawStream(stream).decode()).toString()
  const transforms = content.split('\n').filter(line => line.endsWith(' cm')).map(line => line.split(' ').slice(0, 6).map(Number))
  const scale = transforms.find(([x]) => x > 1)
  const offset = transforms.find(([, , , , x]) => x > 0)
  close(scale[0] * mm / cols, spacing)
  close(scale[3] * mm / rows, spacing)
  close((offset[4] * 2 + scale[0]) * mm, width)
  close((offset[5] * 2 + scale[3]) * mm, height)
  console.log(`${paper}: ${cols}×${rows} cells at ${spacing} mm, centered on ${width}×${height} mm`)
}
