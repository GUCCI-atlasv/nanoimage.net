/** Remove only pixels linked to the image border, plus any explicit user picks.
 * The editor and the two demonstrations use this same mask, without a network model.
 * RGB radius = slider % of the cube diagonal. The inner 80% is fully removed.
 */
export function maskBackdrop(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  tolerance: number,
  picks: { x: number; y: number }[] = [],
) {
  const at = (x: number, y: number) =>
    Math.min(height - 1, Math.max(0, Math.floor(y))) * width + Math.min(width - 1, Math.max(0, Math.floor(x)))
  const samples: number[] = []
  for (const y of [0.12, 0.5, 0.87]) {
    samples.push(at(width * 0.03, height * y), at(width * 0.97, height * y))
  }
  const extra = picks.map(p => at(p.x, p.y))
  const refs = samples.concat(extra).filter(i => data[4 * i + 3] >= 240).map(i => i * 4)
  const seen = new Uint8Array(width * height)
  const queue = new Uint32Array(width * height)
  let end = 0
  const radius = Math.max(1, tolerance) * (Math.sqrt(3) * 255 / 100)
  const limit = radius * radius
  const core = limit * 0.64
  const test = (i: number) => {
    if (seen[i]) return
    seen[i] = 1
    const pos = i * 4
    let d = Infinity
    if (data[pos + 3] === 0) d = 0
    else for (let j = 0; j < refs.length; j++) {
      const p = refs[j]
      const dr = data[pos] - data[p]
      const dg = data[pos + 1] - data[p + 1]
      const db = data[pos + 2] - data[p + 2]
      d = Math.min(d, dr * dr + dg * dg + db * db)
      if (d <= core) break
    }
    if (d > limit) return
    data[pos + 3] = d <= core ? 0 : Math.round(data[pos + 3] * (Math.sqrt(d) / radius - 0.8) * 5)
    queue[end++] = i
  }
  for (let x = 0; x < width; x++) { test(x); test((height - 1) * width + x) }
  for (let y = 0; y < height; y++) { test(y * width); test((y + 1) * width - 1) }
  extra.forEach(test)
  for (let head = 0; head < end; head++) {
    const i = queue[head]
    if (i % width > 0) test(i - 1)
    if (i % width + 1 < width) test(i + 1)
    if (i >= width) test(i - width)
    if (i + width < width * height) test(i + width)
  }
  return end
}

/** Both photographs start opaque. Measure a fixed 20 × 20 patch on the subject. */
export function countFadedPixels(data: Uint8ClampedArray, width: number, left: number, top: number) {
  let faded = 0
  for (let y = top; y < top + 20; y++) {
    for (let x = left; x < left + 20; x++) {
      if (data[(y * width + x) * 4 + 3] < 128) faded++
    }
  }
  return faded
}
