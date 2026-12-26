import type { Rect } from './crop-engine'

export type CropSelection = Rect & {
  id: number
  ratio?: number
  preset?: { id: string; width: number; height: number }
  pixelEdit?: boolean
}

const clip = (v: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(v)))

/** Numeric edits under a locked ratio keep the requested side and shift the origin if needed. */
export function editPixels(area: CropSelection, field: keyof Rect, value: number, w: number, h: number): CropSelection {
  if (!Number.isFinite(value) || w < 1 || h < 1) return area
  const next = { ...area, pixelEdit: true }
  if (field === 'width' || field === 'height') {
    const ratio = area.ratio
    if (ratio) {
      const width = field === 'width' ? value : value * ratio
      next.width = clip(width, 1, Math.min(w, Math.round(h * ratio) || 1))
      next.height = clip(field === 'height' && value * ratio <= w ? value : next.width / ratio, 1, h)
    } else next[field] = clip(value, 1, field === 'width' ? w : h)
  } else next[field] = value
  next.x = clip(next.x, 0, w - next.width)
  next.y = clip(next.y, 0, h - next.height)
  return next
}

/** Anchor the opposite corner and constrain both dimensions before positioning the box. */
export function resizeCorner(area: CropSelection, corner: 'tl' | 'tr' | 'bl' | 'br',
  dx: number, dy: number, w: number, h: number, shift: boolean): Rect {
  const left = corner.endsWith('l'), top = corner.startsWith('t')
  const ax = left ? area.x + area.width : area.x
  const ay = top ? area.y + area.height : area.y
  const maxW = left ? ax : w - ax, maxH = top ? ay : h - ay
  const rawW = area.width + (left ? -dx : dx), rawH = area.height + (top ? -dy : dy)
  let width = clip(rawW, 1, maxW), height = clip(rawH, 1, maxH)
  const ratio = area.ratio || (shift ? area.width / area.height : 0)
  if (ratio) {
    const useWidth = Math.abs(dx) >= Math.abs(dy * ratio)
    const requested = useWidth ? rawW : rawH * ratio
    const bounded = Math.min(maxW, maxH * ratio, Math.max(Math.max(1, ratio), requested))
    width = clip(bounded, 1, maxW)
    height = clip(bounded / ratio, 1, maxH)
  }
  return { x: left ? ax - width : ax, y: top ? ay - height : ay, width, height }
}

export function tileRegions(w: number, h: number, cols: number, rows: number, firstId: number): CropSelection[] {
  if (cols < 1 || rows < 1 || w < cols || h < rows) return []
  return Array.from({ length: cols * rows }, (_, i) => {
    const c = i % cols, r = Math.floor(i / cols)
    const x = Math.round(c * w / cols), y = Math.round(r * h / rows)
    return { id: firstId + i, x, y, width: Math.round((c + 1) * w / cols) - x, height: Math.round((r + 1) * h / rows) - y }
  })
}
