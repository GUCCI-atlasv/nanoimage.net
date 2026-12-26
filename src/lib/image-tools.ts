// The form rejects files at the stated threshold, even if the OS rounds down.
export const BATCH_IMAGE_LIMIT = 50

// A format change can increase the size. Only report savings for a decrease.
export function sizeChange(original: number, output: number) {
  const delta = output - original
  const percent = original > 0 ? Math.abs(delta) * 100 / original : 0
  const sign = delta > 0 ? '+' : delta < 0 ? '−' : ''
  const label = !original ? '—' : sign + (percent > 0 && percent < 1 ? '<1' : Math.round(percent)) + '%'
  return { delta, label, savedPercent: delta < 0 ? Math.round(percent) : 0 }
}

const targets = {
  'compress-image-to-20kb': 20,
  'compress-image-to-50kb': 50,
  'compress-image-to-100kb': 100,
  'compress-image-to-200kb': 200,
  'compress-image-to-500kb': 500,
  'compress-image-to-1mb': 1000,
} as const

export function isTargetSizeSlug(slug: string): slug is keyof typeof targets {
  return Object.prototype.hasOwnProperty.call(targets, slug)
}

export function getTargetInfo(slug: string) {
  if (!isTargetSizeSlug(slug)) return null
  const kb = targets[slug]
  return { kb, bytes: kb * 1000 - 1, label: kb === 1000 ? '1MB' : `${kb}KB` }
}

export function invertRGB(pixels: Uint8ClampedArray) {
  for (let i = 0; i < pixels.length; i += 4) {
    pixels[i] = 255 - pixels[i]
    pixels[i + 1] = 255 - pixels[i + 1]
    pixels[i + 2] = 255 - pixels[i + 2]
  }
}

// JSZip replaces an existing entry when two originals share a stem, e.g. a.jpg and a.png.
export function uniqueArchiveName(name: string, used: Set<string>) {
  const dot = name.lastIndexOf('.')
  const base = dot > 0 ? name.slice(0, dot) : name
  const ext = dot > 0 ? name.slice(dot) : ''
  let candidate = name
  for (let i = 2; used.has(candidate.toLowerCase()); i++) candidate = `${base} (${i})${ext}`
  used.add(candidate.toLowerCase())
  return candidate
}
