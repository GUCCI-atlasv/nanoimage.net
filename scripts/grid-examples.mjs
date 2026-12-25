// From the repository root: node --experimental-strip-types scripts/grid-examples.mjs [--check].
// The original photos already ship with the site. See scripts/gen-v2-showcase.py.
// Crop at native resolution so both panels have exactly the same framing.
import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { defaultGridOptions, gridLayout, gridLines } from '../src/lib/grid-layout.ts'

const target = 'public/assets/grid-maker'
const check = process.argv.includes('--check')
if (!check) await mkdir(target, { recursive: true })

const examples = [
  { name: 'portrait', source: 'change-background/headshot-before', left: 112, top: 0, width: 208, height: 260, columns: 8, rows: 10, stroke: '#ffffff', opacity: 0.7, thickness: 1 },
  { name: 'mural', source: 'black-and-white-image/lake-color', left: 8, top: 2, width: 384, height: 256, columns: 12, rows: 8, stroke: '#ffffff', opacity: 0.8, thickness: 2 },
  { name: 'isometric', source: 'black-and-white-image/street-color', left: 8, top: 2, width: 384, height: 256, columns: 8, gridType: 'isometric', stroke: '#ffffff', opacity: 0.7, thickness: 2 },
]

function grid({ width, height, columns, rows, gridType = 'square', stroke, opacity, thickness }) {
  const layout = gridLayout({ ...defaultGridOptions, gridType, columns, labels: 'none' }, { width, height })
  assert.equal(layout.columns, columns)
  if (rows) assert.equal(layout.rows, rows)
  const scale = width / layout.width
  const lines = []
  gridLines(gridType, layout, (x, y, x2, y2) => {
    lines.push(`M${x * scale} ${y * scale}L${x2 * scale} ${y2 * scale}`)
  })
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><path fill="none" stroke="${stroke}" stroke-width="${thickness}" stroke-opacity="${opacity}" d="${lines.join('')}"/></svg>`)
}

for (const item of examples) {
  const { name, source, width, height, left, top } = item
  const photo = await sharp(`public/assets/showcase/v2/${source}.webp`).extract({ left, top, width, height }).png().toBuffer()
  const panels = { before: sharp(photo), after: sharp(photo).composite([{ input: grid(item) }]) }
  for (const [side, panel] of Object.entries(panels)) {
    const path = `${target}/${name}-${side}.webp`
    const bytes = await panel.webp({ quality: 90, effort: 6 }).toBuffer()
    if (check) assert.ok(bytes.equals(await readFile(path)), `Rebuild ${path}`)
    else await writeFile(path, bytes)
    console.log(path, width, height, bytes.length)
  }
}
