// node --experimental-strip-types scripts/threshold-examples.mjs [--check]
import sharp from 'sharp'
import { readFile, writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { tone, thresholdRange } from '../src/lib/threshold.ts'

const dir = 'public/assets/threshold/'
const check = process.argv.includes('--check')
const source = 'public/assets/showcase/v2/black-and-white-image/receipt-color.webp'
const {data, info} = await sharp(source).removeAlpha().raw().toBuffer({ resolveWithObject: true })
assert.deepEqual([info.width, info.height, info.channels], [400,260,3])
const sharpRGB = buf => sharp(buf, { raw: { width: 400, height: 260, channels: 3 } })
async function save(name, image) {
  const png = await image.png({compressionLevel:9}).toBuffer()
  if (check) {
    const decode = bytes => sharp(bytes).removeAlpha().raw().toBuffer()
    assert.ok((await decode(png)).equals(await decode(await readFile(dir + name))), name)
  } else await writeFile(dir + name, png)
}
await save('desk.png', sharpRGB(data))
const dots = [[71,145],[81,157],[91,169],[101,180],[111,192],[120,203],[130,215]]
const rows = []
for (const threshold of [96,136,137,160,228,229,232]) {
  const pixels = Buffer.from(data)
  for (let i=0; i<data.length; i+=3) {
    const v = tone(data[i],data[i+1],data[i+2]) < threshold ? 0 : 255
    pixels[i] = pixels[i+1] = pixels[i+2] = v
  }
  function count(x,y,w,h) {
    let n=0
    for (let j=y; j<y+h; j++) for (let i=x; i<x+w; i++) if (!pixels[3*(j*400+i)]) n++
    return n
  }
  const counts = dots.map(([x,y])=>count(x-2,y-2,5,5))
  if ([136,137,228,229].includes(threshold)) {
    assert.deepEqual([counts[6],count(125,131,40,40)],({136:[2,0],137:[4,0],228:[17,0],229:[17,34]})[threshold])
    if (threshold === 137) assert.ok(counts.every(n=>n>=3))
    continue
  }
  rows.push({ threshold, visible:counts.filter(v=>v>=3).length, ink:counts.reduce((a,b)=>a+b), paper:count(125,131,40,40) })
  await save(threshold+'.png', sharpRGB(pixels).extract({left:44,top:94,width:136,height:136}))
}
const stats = JSON.stringify({dots, rows},null,2)+'\n'
if(check) assert.equal(stats, await readFile('src/lib/threshold-data.json','utf8'))
else await writeFile('src/lib/threshold-data.json',stats)
for (let i=0;i<=255;i++) {
  assert.equal(tone(i,i,i),i)
  for(let j=0;j<=255;j++) {
    const range=thresholdRange(i,j)
    assert.equal(!!range,Math.max(20,i+1)<=Math.min(235,j))
    if (range) assert.ok(i<range.middle && j>=range.middle && range.middle>=20 && range.middle<=235)
  }
}
console.table(rows)
