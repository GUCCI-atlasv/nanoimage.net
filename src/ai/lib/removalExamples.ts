// The same full-resolution binary masks drive both the editor and the published
// crops. Strokes are [x0, y0, x1, y1, radius] in pixels on the original photo.
const photos = '/assets/showcase/v2/black-and-white-image'
type Stroke = readonly [number, number, number, number, number]
export type RemovalExample = {
  id: string
  url: string
  crop: readonly [number, number, number, number]
  strokes: readonly Stroke[]
  selected: number
}
export const removalExamples: readonly RemovalExample[] = [
  { id: 'moon', url: photos + '/street-color.webp', crop: [233, 74, 80, 64], strokes: [[273, 106, 273, 106, 8]], selected: 208 },
  { id: 'antenna', url: photos + '/street-color.webp', crop: [112, 40, 80, 64], strokes: [[152, 72, 152, 72, 8]], selected: 208 },
  { id: 'pen', url: photos + '/receipt-color.webp', crop: [142, 8, 160, 128], strokes: [[185, 26, 264, 125, 8]], selected: 2235 },
  { id: 'cap', url: photos + '/receipt-color.webp', crop: [142, 8, 160, 128], strokes: [[185, 26, 264, 125, 10], [178, 49, 225, 36, 11]], selected: 3827 },
]

export function exampleMask(example: RemovalExample, width: number, height: number) {
  const mask = new Uint8ClampedArray(width * height * 4)
  for (const [x0, y0, x1, y1, radius] of example.strokes) {
    const dx = x1 - x0, dy = y1 - y0
    const distanceSq = dx ** 2 + dy ** 2
    // Test each pixel centre against the stroke to avoid antialiasing differences.
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const u = x + 0.5 - x0, v = y + 0.5 - y0
        const t = distanceSq ? Math.max(0, Math.min(1, (u * dx + v * dy) / distanceSq)) : 0
        if ((u - t * dx) ** 2 + (v - t * dy) ** 2 > radius ** 2) continue
        const i = (y * width + x) * 4
        mask[i] = 255
        mask[i + 3] = 255
      }
    }
  }
  return mask
}
