// All crop coordinates refer to the decoded, orientation-corrected original.
// Preview and export deliberately use the same drawing path.
export type Rect = { x: number; y: number; width: number; height: number }
export type CropSource = ImageBitmap | HTMLImageElement
export type CropOptions = {
  width?: number
  height?: number
  format?: 'image/png' | 'image/jpeg' | 'image/webp'
  quality?: number
  /** Inclusive. For a portal that requires <100 KB, pass 99_999. */
  maxBytes?: number
  circle?: boolean
  background?: string
  borderColor?: string
  /** Inner circular border, in output pixels. May also be painted on a square avatar. */
  borderWidth?: number
}

const clamp = (n: number, max: number) => Math.max(0, Math.min(n, max))

function dimensions(source: CropSource) {
  // A displayed <img> can have a different size from its underlying bitmap.
  const width = 'naturalWidth' in source ? source.naturalWidth : source.width
  const height = 'naturalHeight' in source ? source.naturalHeight : source.height
  if (!(width > 0 && height > 0)) throw new Error('INVALID_IMAGE')
  return { width, height }
}

/** Largest fitting frame, anchored in row-major order from 0 (top left) to 8 (bottom right). */
export function fitCrop(width: number, height: number, ratio: number, anchor = 4): Rect {
  if (![width, height, ratio].every(Number.isFinite) || width < 1 || height < 1 || ratio < 0) {
    throw new RangeError('INVALID_CROP')
  }
  const w = ratio ? Math.max(1, Math.min(width, Math.round(height * ratio))) : width
  const h = ratio ? Math.max(1, Math.min(height, Math.round(width / ratio))) : height
  const position = Number.isInteger(anchor) && anchor >= 0 && anchor <= 8 ? anchor : 4
  return {
    x: Math.round((width - w) * (position % 3) / 2),
    y: Math.round((height - h) * Math.floor(position / 3) / 2),
    width: w,
    height: h,
  }
}

/**
 * The largest fitting rectangle slides on one axis only. Accumulate edge
 * detail on that axis, then score windows with a gentle center preference.
 * A bounded, local thumbnail keeps work per photo independent of source size.
 */
export function smartCrop(source: CropSource, ratio: number): Rect {
  const { width, height } = dimensions(source)
  const frame = fitCrop(width, height, ratio)
  if (frame.width === width && frame.height === height) return frame
  const horizontal = frame.width < width
  const scale = Math.min(1, 224 / Math.max(width, height))
  const w = Math.max(1, Math.round(width * scale))
  const h = Math.max(1, Math.round(height * scale))
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return frame
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, w, h)
  ctx.drawImage(source, 0, 0, w, h)
  const { data } = ctx.getImageData(0, 0, w, h)
  canvas.width = canvas.height = 0
  const length = horizontal ? w : h
  const extent = horizontal ? frame.width / width : frame.height / height
  const span = Math.max(1, Math.round(length * extent))
  const energy = new Float64Array(length)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = 4 * (w * y + x)
      let edge = 0
      for (let c = i; c < i + 3; c++) {
        if (x) edge += Math.abs(data[c] - data[c - 4])
        if (y) edge += Math.abs(data[c] - data[c - 4 * w])
      }
      energy[horizontal ? x : y] += edge
    }
  }
  // Keep detail near the center of the frame instead of clipping the subject
  // on the edge of an equally detailed window. Flat images stay centered.
  let bestScore = 0
  let best = 0
  for (let start = 0; start <= length - span; start++) {
    let score = 0
    for (let i = 0; i < span; i++) {
      const distance = (2 * i + 1 - span) / span
      score += energy[start + i] * (1 - 0.4 * distance * distance)
    }
    score *= 1 - 0.08 * Math.abs(2 * start + span - length) / length
    if (score > bestScore) {
      bestScore = score
      best = start
    }
  }
  if (!bestScore || span === length) return frame
  const fraction = best / (length - span)
  if (horizontal) frame.x = Math.round(fraction * (width - frame.width))
  else frame.y = Math.round(fraction * (height - frame.height))
  return frame
}

export function drawCrop(canvas: HTMLCanvasElement, source: CropSource, rect: Rect, options: CropOptions = {}) {
  const original = dimensions(source)
  if (![rect.x, rect.y, rect.width, rect.height].every(Number.isFinite) || rect.width <= 0 || rect.height <= 0) {
    throw new RangeError('INVALID_CROP')
  }
  let sw = Math.min(rect.width, original.width)
  let sh = Math.min(rect.height, original.height)
  let sx = clamp(rect.x, original.width - sw)
  let sy = clamp(rect.y, original.height - sh)
  const width = options.width ?? Math.max(1, Math.round(options.height ? options.height * sw / sh : sw))
  const height = options.height ?? Math.max(1, Math.round(options.width ? options.width * sh / sw : sh))
  if (![width, height].every(Number.isSafeInteger) || width <= 0 || height <= 0) throw new RangeError('INVALID_SIZE')
  if (options.circle && width !== height) throw new RangeError('INVALID_SIZE')
  // Prevent a mistyped custom dimension from allocating a multi-gigabyte canvas.
  if (width > 32767 || height > 32767 || width * height > 64 * 1024 * 1024) throw new RangeError('CANVAS_LIMIT')

  // Cover a fixed output size without stretching people or products.
  if (options.width && options.height) {
    const scale = Math.min(sw / width, sh / height)
    sx += (sw - width * scale) / 2
    sy += (sh - height * scale) / 2
    sw = width * scale
    sh = height * scale
  }
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('CANVAS_LIMIT')
  ctx.imageSmoothingQuality = 'high'
  if (options.format === 'image/jpeg') {
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, width, height)
  }
  if (options.background) {
    ctx.fillStyle = options.background
    ctx.fillRect(0, 0, width, height)
  }
  const radius = Math.min(width, height) / 2
  ctx.save()
  if (options.circle) {
    ctx.beginPath()
    ctx.arc(width / 2, height / 2, radius, 0, 2 * Math.PI)
    ctx.clip()
  }
  ctx.drawImage(source, sx, sy, sw, sh, 0, 0, width, height)
  ctx.restore()
  const border = clamp(options.borderWidth ?? 0, radius)
  if (border > 0) {
    ctx.beginPath()
    ctx.arc(width / 2, height / 2, radius - border / 2, 0, 2 * Math.PI)
    ctx.lineWidth = border
    ctx.strokeStyle = options.borderColor ?? '#fff'
    ctx.stroke()
  }
}

function encode(canvas: HTMLCanvasElement, format: NonNullable<CropOptions['format']>, quality: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(blob => {
      if (!blob?.size) reject(new Error('ENCODE_FAILED'))
      // Some browsers silently substitute PNG for unsupported WebP exports.
      else if (blob.type !== format) reject(new Error('UNSUPPORTED_FORMAT'))
      else resolve(blob)
    }, format, format === 'image/png' ? undefined : quality)
  })
}

/** Never substitute the uncropped file or silently reduce the requested dimensions. */
export async function cropBlob(source: CropSource, rect: Rect, options: CropOptions = {}): Promise<Blob> {
  const { format = 'image/png', quality = 0.92, maxBytes } = options
  if (maxBytes !== undefined && (!Number.isSafeInteger(maxBytes) || maxBytes < 1)) throw new Error('SIZE_LIMIT')
  if (!Number.isFinite(quality)) throw new RangeError('INVALID_QUALITY')
  const canvas = document.createElement('canvas')
  try {
    drawCrop(canvas, source, rect, options)
    let high = clamp(quality, 1)
    let low = 0
    const initial = await encode(canvas, format, high)
    if (maxBytes === undefined || initial.size <= maxBytes) return initial
    if (format === 'image/png' || high === 0) throw new Error('SIZE_LIMIT')
    let best = await encode(canvas, format, low)
    if (best.size > maxBytes) throw new Error('SIZE_LIMIT')
    // Retain only measured successes. Codec sizes need not vary monotonically.
    for (let attempt = 0; attempt < 8 && high - low > 0.005; attempt++) {
      const q = (high + low) / 2
      const candidate = await encode(canvas, format, q)
      if (candidate.size <= maxBytes) {
        best = candidate
        low = q
      } else high = q
    }
    return best
  } finally {
    canvas.width = canvas.height = 0
  }
}
