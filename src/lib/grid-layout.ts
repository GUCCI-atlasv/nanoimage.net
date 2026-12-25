// One physical coordinate system for preview, full-resolution raster, browser print and PDF.
export const GRID_PAPER_MM = {
  A4: [210, 297],
  Letter: [215.9, 279.4],
  '8×10': [203.2, 254],
} as const

export type GridMakerType = 'square' | 'rectangular' | 'triangular' | 'isometric'
export type GridMakerOptions = {
  gridType: GridMakerType
  columns: number
  rows: number
  lineWidth: number
  color: string
  opacity: number
  labels: 'none' | 'axes' | 'cells'
  background: string
  paper: keyof typeof GRID_PAPER_MM
  unit: 'count' | 'cm' | 'in'
  sideMm: number
  heightMm: number
}

export const defaultGridOptions: GridMakerOptions = {
  gridType: 'square', columns: 4, rows: 4, lineWidth: 2,
  color: '#111827', opacity: 0.6, labels: 'axes', background: '#ffffff',
  paper: 'A4', unit: 'count', sideMm: 10, heightMm: 10,
}

const triangleAltitude = Math.sqrt(3) / 2
const marginMm = 10
export const gridDpi = 300
const wholeCells = (length: number, spacing: number) => Math.floor(length / spacing + 1e-8)
const visibleCells = (length: number, spacing: number) => Math.max(1, Math.ceil(length / spacing - 1e-8))

export function gridLayout(options: GridMakerOptions, image?: { width: number; height: number } | null) {
  const [paperWidth, paperHeight] = GRID_PAPER_MM[options.paper]
  const maxWidth = paperWidth - 2 * marginMm
  const maxHeight = paperHeight - 2 * marginMm
  const { gridType, columns, rows } = options
  const rectangular = gridType === 'rectangular'
  const xFactor = gridType === 'isometric' ? triangleAltitude : 1
  const yFactor = gridType === 'triangular' ? triangleAltitude : 1
  const fixed = options.unit !== 'count'
  let width = maxWidth
  let height = maxHeight
  let dx = options.sideMm * xFactor
  let dy = rectangular ? options.heightMm : options.sideMm * yFactor

  if (image && image.width > 0 && image.height > 0) {
    // Never crop or stretch a photo. A fixed physical spacing may leave partial edge cells.
    const scale = Math.min(maxWidth / image.width, maxHeight / image.height)
    width = image.width * scale
    height = image.height * scale
    if (!fixed) {
      if (rectangular) {
        dx = width / columns
        dy = height / rows
      } else {
        // Bound work for pathological aspect ratios (e.g. a 1×30000 px strip).
        const side = Math.max(width / columns / xFactor, height / 200 / yFactor)
        dx = side * xFactor
        dy = side * yFactor
      }
    }
  } else if (fixed) {
    // Center only complete cells on a blank page, keeping the requested side length.
    width = wholeCells(maxWidth, dx) * dx
    height = wholeCells(maxHeight, dy) * dy
  } else if (rectangular) {
    dx = width / columns
    dy = height / rows
  } else {
    const side = Math.min(maxWidth / columns / xFactor, maxHeight / rows / yFactor)
    dx = side * xFactor
    dy = side * yFactor
    width = columns * dx
    height = rows * dy
  }

  return {
    paperWidth, paperHeight, width, height, dx, dy,
    columns: visibleCells(width, dx), rows: visibleCells(height, dy),
    pixelWidth: image?.width || Math.max(1, Math.round(width * gridDpi / 25.4)),
    pixelHeight: image?.height || Math.max(1, Math.round(height * gridDpi / 25.4)),
  }
}

export type GridLayout = ReturnType<typeof gridLayout>

export function gridPdfBox(layout: GridLayout) {
  const pt = 72 / 25.4
  const { paperWidth, paperHeight, width, height } = layout
  return {
    page: [paperWidth * pt, paperHeight * pt] as [number, number],
    image: {
      x: (paperWidth - width) * pt / 2, y: (paperHeight - height) * pt / 2,
      width: width * pt, height: height * pt,
    },
  }
}

export async function gridPdf(PDFDocument: typeof import('pdf-lib').PDFDocument, raster: Blob, layout: GridLayout) {
  const pdf = await PDFDocument.create()
  const image = await pdf.embedPng(await raster.arrayBuffer())
  const box = gridPdfBox(layout)
  pdf.addPage(box.page).drawImage(image, box.image)
  const bytes = await pdf.save()
  return new Blob([bytes.buffer.slice(0) as ArrayBuffer], { type: 'application/pdf' })
}

// Triangular paper uses horizontal lines and ±60° diagonals. Rotating by 90°
// gives verticals and ±30° isometric diagonals irrespective of the canvas aspect.
export function gridLines(type: GridMakerType, { width, height, dx, dy, columns, rows }: GridLayout,
  line: (x: number, y: number, x2: number, y2: number) => void) {
  if (type !== 'triangular') {
    for (let i = 0; i <= columns; i++) line(i * dx, 0, i * dx, height)
  }
  if (type !== 'isometric') {
    for (let i = 0; i <= rows; i++) line(0, i * dy, width, i * dy)
  }
  if (type === 'triangular' || type === 'isometric') {
    const iso = type === 'isometric'
    const count = iso ? rows : columns
    const pitch = iso ? dy : dx
    const rise = (iso ? width : height) / Math.sqrt(3)
    const extra = Math.ceil(rise / pitch)
    for (let i = -extra; i <= count + extra; i++) {
      for (const delta of [-rise, rise]) {
        const point = i * pitch
        if (iso) line(0, point, width, point + delta)
        else line(point, 0, point + delta, height)
      }
    }
  }
}

export function columnLabel(index: number) {
  let label = ''
  let value = index
  do {
    label = String.fromCharCode(65 + (value % 26)) + label
    value = Math.floor(value / 26) - 1
  } while (value >= 0)
  return label
}

export function renderGridMakerCanvas(
  canvas: HTMLCanvasElement,
  image: ImageBitmap | null,
  options: GridMakerOptions,
  renderOptions: { preview?: boolean; format?: string } = {},
) {
  const layout = gridLayout(options, image)
  const { width, height, pixelWidth, pixelHeight } = layout
  const scale = renderOptions.preview ? Math.min(1, 920 / Math.max(pixelWidth, pixelHeight)) : 1
  canvas.width = Math.max(1, Math.round(pixelWidth * scale))
  canvas.height = Math.max(1, Math.round(pixelHeight * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Your browser does not support Canvas processing.')
  ctx.scale(canvas.width / width, canvas.height / height)
  if (!image || renderOptions.format === 'image/jpeg') {
    ctx.fillStyle = options.background
    ctx.fillRect(0, 0, width, height)
  }
  if (image) ctx.drawImage(image, 0, 0, width, height)
  ctx.globalAlpha = options.opacity
  ctx.strokeStyle = options.color
  ctx.lineWidth = options.lineWidth * width / pixelWidth
  ctx.beginPath()
  gridLines(options.gridType, layout, (x, y, endX, endY) => {
    ctx.moveTo(x, y)
    ctx.lineTo(endX, endY)
  })
  ctx.stroke()
  if (options.labels !== 'none' && (options.gridType === 'square' || options.gridType === 'rectangular')) {
    drawGridLabels(ctx, layout, options)
  }
  return layout
}

function drawGridLabels(ctx: CanvasRenderingContext2D, layout: GridLayout, options: GridMakerOptions) {
  const { width, height, dx, dy, columns, rows } = layout
  const cells = options.labels === 'cells'
  const font = Math.min(3.6, dx / (cells ? 4 : 2.8), dy / (cells ? 3 : 4))
  ctx.globalAlpha = Math.min(options.opacity + 0.25, 1)
  ctx.font = `700 ${font}px Arial, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const label = (value: string, x: number, y: number) => {
    const w = ctx.measureText(value).width + font * 0.45
    ctx.fillStyle = 'rgba(255,255,255,0.8)'
    ctx.fillRect(x - w / 2, y - font * 0.65, w, font * 1.3)
    ctx.fillStyle = '#172033'
    ctx.fillText(value, x, y)
  }
  for (let col = 0; col < columns; col++) {
    const available = Math.min(dx, width - col * dx)
    if (available < font * (cells ? 3.5 : 2)) continue
    const x = col * dx + available / 2
    const letter = columnLabel(col)
    if (cells) {
      for (let row = 0; row < rows && row * dy + font * 1.5 <= height; row++) {
        label(letter + (row + 1), x, row * dy + font * 0.85)
      }
    } else {
      label(letter, x, font * 0.85)
    }
  }
  if (!cells) {
    for (let row = 0; row < rows; row++) {
      const available = Math.min(dy, height - row * dy)
      if (available >= font * 1.4) label(String(row + 1), font * 1.15, row * dy + available / 2)
    }
  }
}
