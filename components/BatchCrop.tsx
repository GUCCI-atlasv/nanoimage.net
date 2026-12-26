'use client'

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { useI18n, type LangCode } from '@/src/i18n'
import { cropBlob, fitCrop, smartCrop, type Rect, type CropOptions } from '@/src/lib/crop-engine'
import { loadJSZip } from '@/src/lib/heavy-deps'
import { BATCH_IMAGE_LIMIT, uniqueArchiveName } from '@/src/lib/image-tools'
import { trackToolDownload, trackToolFileLoaded, trackToolProcessComplete, trackToolPresetClick } from '@/src/lib/analytics'
import styles from './BatchCrop.module.css'

const slug = 'batch-crop-images'
const sampleImages = ['sneaker', 'mug', 'tshirt']
const sampleUrl = (name: string) => '/assets/showcase/v2/change-color/' + name + '-before.webp'

async function loadSamples() {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 15000)
  try {
    return await Promise.all(sampleImages.map(async name => {
      const res = await fetch(sampleUrl(name), { signal: controller.signal })
      if (!res.ok) throw Error()
      return new File([await res.blob()], name + '.webp', { type: 'image/webp' })
    }))
  } finally {
    window.clearTimeout(timer)
    controller.abort()
  }
}
const types = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' } as const
type Format = keyof typeof types
type Mode = 'ratio' | 'pixels' | 'trim'
type Size = Pick<Rect, 'width' | 'height'>
type Photo = Size & { id: number; file: File; thumb: string; rect: Rect }
type Download = { blob: Blob; name: string }
type Results = { images: Map<number, Download>; archive?: Download }
type Props = {
  lang: string
  pendingUpload?: { id?: number; files: File[] } | null
  onPendingUploadConsumed?: () => void
}
const copy = {
  en: {
    drop: 'Drop up to 50 images here', sample: 'Try 3 samples', add: 'Choose images',
    linked: 'Edit all', solo: 'This image', apply: 'Apply to all', auto: 'Smart crop',
    ratio: 'Ratio', pixels: 'Exact size', trim: 'Trim edges', top: 'Top', bottom: 'Bottom',
    hint: 'Drag the frame to move it or a corner to resize.',
    pixelHint: 'Crop to fit, then resize every image to these dimensions.',
    limit: 'Keep each image under', crop: 'Crop image', batch: 'Crop all images',
    bad: 'Choose JPG, PNG or WebP files up to 20 MB each.',
    failed: 'Could not process this image. Try another file or a smaller output.',
    missed: 'Cannot meet the size limit. Raise the limit or choose a smaller output.',
    invalid: 'Check the highlighted values.', applied: 'Crop applied to all images.',
  },
  'zh-CN': {
    drop: '拖入图片，最多 50 张', sample: '试用 3 张示例图', add: '选择图片',
    linked: '同步调整', solo: '仅当前图片', apply: '应用到全部', auto: '智能裁剪',
    ratio: '比例', pixels: '指定尺寸', trim: '按比例去边', top: '上', bottom: '下',
    hint: '拖动选框调整位置，拖动角点改变大小。',
    pixelHint: '先按比例裁剪，再将每张图片缩放到指定尺寸。',
    limit: '每张图片小于', crop: '裁剪当前图片', batch: '裁剪全部图片',
    bad: '请选择 JPG、PNG 或 WebP 图片，每张不超过 20 MB。',
    failed: '无法处理此图片，请更换文件或减小输出尺寸。',
    missed: '无法达到文件大小要求，请放宽上限或减小输出尺寸。',
    invalid: '请检查标出的数值。', applied: '已将当前选框应用到全部图片。',
  },
  'zh-TW': {
    drop: '拖入圖片，最多 50 張', sample: '試用 3 張範例圖', add: '選擇圖片',
    linked: '同步調整', solo: '僅此圖片', apply: '套用至全部', auto: '智慧裁切',
    ratio: '比例', pixels: '指定尺寸', trim: '依比例裁邊', top: '上', bottom: '下',
    hint: '拖曳選框調整位置，拖曳角點變更大小。',
    pixelHint: '先依比例裁切，再將每張圖片縮放至指定尺寸。',
    limit: '每張圖片小於', crop: '裁切目前圖片', batch: '裁切全部圖片',
    bad: '請選擇 JPG、PNG 或 WebP 圖片，每張不得超過 20 MB。',
    failed: '無法處理此圖片，請更換檔案或縮小輸出尺寸。',
    missed: '無法達到檔案大小要求，請提高上限或縮小輸出尺寸。',
    invalid: '請檢查標示的數值。', applied: '已將目前選框套用至全部圖片。',
  },
  ja: {
    drop: '画像を最大50枚までドロップ', sample: 'サンプル3枚で試す', add: '画像を選択',
    linked: '一括調整', solo: 'この画像のみ', apply: 'すべてに適用', auto: '自動トリミング',
    ratio: '比率', pixels: 'サイズ指定', trim: '端をカット', top: '上', bottom: '下',
    hint: '枠をドラッグして移動、角をドラッグしてサイズを変更します。',
    pixelHint: '比率に合わせて切り抜き、全画像を指定サイズに変更します。',
    limit: '1枚あたりの上限未満', crop: 'この画像を切り抜く', batch: '一括トリミング',
    bad: '1枚20 MB以下のJPG、PNG、WebP画像を選択してください。',
    failed: '画像を処理できません。別の画像または小さいサイズをお試しください。',
    missed: '容量の上限を上げるか、出力サイズを小さくしてください。',
    invalid: '入力した数値を確認してください。', applied: 'すべてに適用しました。',
  },
  ko: {
    drop: '여기에 이미지를 최대 50장 놓으세요', sample: '예시 3장으로 체험', add: '이미지 선택',
    linked: '일괄 편집', solo: '이 이미지만', apply: '모두 적용', auto: '자동 자르기',
    ratio: '비율', pixels: '크기 지정', trim: '테두리 자르기', top: '위', bottom: '아래',
    hint: '프레임을 끌어 이동하거나 모서리를 끌어 크기를 조절하세요.',
    pixelHint: '비율에 맞게 자른 후 모든 이미지의 크기를 조정합니다.',
    limit: '이미지별 용량 제한', crop: '현재 이미지 자르기', batch: '모두 자르기',
    bad: '장당 20 MB 이하의 JPG, PNG, WebP 파일을 선택하세요.',
    failed: '이미지를 처리할 수 없습니다. 다른 파일이나 더 작은 크기를 사용하세요.',
    missed: '용량 제한을 높이거나 출력 크기를 줄이세요.',
    invalid: '표시된 값을 확인하세요.', applied: '모두 적용했습니다.',
  },
  es: {
    drop: 'Suelta hasta 50 imágenes aquí', sample: 'Probar con 3 ejemplos', add: 'Elegir imágenes',
    linked: 'Editar todas', solo: 'Solo esta', apply: 'Aplicar a todas', auto: 'Recorte inteligente',
    ratio: 'Proporción', pixels: 'Tamaño fijo', trim: 'Bordes', top: 'Arriba', bottom: 'Abajo',
    hint: 'Arrastra el marco para moverlo o una esquina para cambiar el tamaño.',
    pixelHint: 'Recorta y ajusta todas las imágenes a estas dimensiones.',
    limit: 'Límite por imagen', crop: 'Recortar imagen', batch: 'Recortar todas',
    bad: 'Elige archivos JPG, PNG o WebP de hasta 20 MB cada uno.',
    failed: 'Error al procesar la imagen. Prueba con otro archivo o un tamaño menor.',
    missed: 'Aumenta el límite de peso o reduce las dimensiones.',
    invalid: 'Revisa los valores marcados.', applied: 'Recorte aplicado a todas las imágenes.',
  },
  pt: {
    drop: 'Solte até 50 imagens aqui', sample: 'Testar com 3 exemplos', add: 'Escolher imagens',
    linked: 'Editar todas', solo: 'Só esta', apply: 'Aplicar a todas', auto: 'Recorte inteligente',
    ratio: 'Proporção', pixels: 'Tamanho fixo', trim: 'Bordas', top: 'Topo', bottom: 'Base',
    hint: 'Arraste a moldura para mover ou um canto para redimensionar.',
    pixelHint: 'Recorta e redimensiona todas as imagens para estas dimensões.',
    limit: 'Limite por imagem', crop: 'Recortar imagem', batch: 'Recortar todas',
    bad: 'Escolha arquivos JPG, PNG ou WebP de até 20 MB cada.',
    failed: 'Erro ao processar a imagem. Tente outro arquivo ou um tamanho menor.',
    missed: 'Aumente o limite do arquivo ou reduza as dimensões.',
    invalid: 'Confira os valores destacados.', applied: 'Recorte aplicado a todas as imagens.',
  },
  fr: {
    drop: 'Déposez jusqu’à 50 images ici', sample: 'Essayer avec 3 exemples', add: 'Choisir des images',
    linked: 'Tout modifier', solo: 'Cette image', apply: 'Appliquer à toutes', auto: 'Recadrage auto',
    ratio: 'Ratio', pixels: 'Taille fixe', trim: 'Bords', top: 'Haut', bottom: 'Bas',
    hint: 'Faites glisser le cadre pour le déplacer ou un coin pour le redimensionner.',
    pixelHint: 'Recadre puis redimensionne chaque image aux dimensions indiquées.',
    limit: 'Limite par image', crop: 'Recadrer l’image', batch: 'Tout recadrer',
    bad: 'Choisissez des images JPG, PNG ou WebP de 20 Mo maximum chacune.',
    failed: 'Traitement impossible. Essayez une autre image ou un format plus petit.',
    missed: 'Augmentez la limite de poids ou réduisez les dimensions.',
    invalid: 'Vérifiez les valeurs indiquées.', applied: 'Recadrage appliqué à toutes les images.',
  },
  ru: {
    drop: 'Перетащите до 50 фото', sample: 'Открыть 3 примера', add: 'Выбрать фото',
    linked: 'Все фото', solo: 'Только это', apply: 'Применить ко всем', auto: 'Умная обрезка',
    ratio: 'Пропорции', pixels: 'Размер', trim: 'Края', top: 'Сверху', bottom: 'Снизу',
    hint: 'Перемещайте рамку или тяните за угол, чтобы изменить размер.',
    pixelHint: 'Все изображения будут обрезаны и масштабированы до заданного размера.',
    limit: 'Лимит на файл', crop: 'Обрезать фото', batch: 'Обрезать все',
    bad: 'Выберите файлы JPG, PNG или WebP не более 20 МБ каждый.',
    failed: 'Ошибка обработки. Выберите другое фото или уменьшите размер.',
    missed: 'Увеличьте лимит файла или уменьшите размер изображения.',
    invalid: 'Проверьте отмеченные значения.', applied: 'Обрезка применена ко всем фото.',
  },
  hi: {
    drop: 'यहाँ 50 तक तस्वीरें छोड़ें', sample: '3 उदाहरण आज़माएँ', add: 'तस्वीरें चुनें',
    linked: 'सभी में बदलाव', solo: 'सिर्फ़ यह', apply: 'सभी पर लागू करें', auto: 'स्मार्ट क्रॉप',
    ratio: 'अनुपात', pixels: 'तय आकार', trim: 'किनारे', top: 'ऊपर', bottom: 'नीचे',
    hint: 'फ़्रेम को खिसकाएँ या आकार बदलने के लिए उसका कोना खींचें।',
    pixelHint: 'सभी तस्वीरें काटकर इस आकार में बदली जाएँगी।',
    limit: 'हर फ़ाइल की सीमा', crop: 'तस्वीर काटें', batch: 'सभी तस्वीरें काटें',
    bad: '20 MB तक की JPG, PNG या WebP तस्वीरें चुनें।',
    failed: 'तस्वीर संसाधित नहीं हुई। कोई दूसरी फ़ाइल या छोटा आकार आज़माएँ।',
    missed: 'फ़ाइल सीमा बढ़ाएँ या तस्वीर का आकार घटाएँ।',
    invalid: 'चिह्नित मान जाँचें।', applied: 'सभी तस्वीरों पर लागू किया गया।',
  },
  id: {
    drop: 'Letakkan hingga 50 gambar di sini', sample: 'Coba 3 contoh', add: 'Pilih gambar',
    linked: 'Edit semua', solo: 'Gambar ini', apply: 'Terapkan ke semua', auto: 'Potong cerdas',
    ratio: 'Rasio', pixels: 'Ukuran pasti', trim: 'Tepi', top: 'Atas', bottom: 'Bawah',
    hint: 'Geser bingkai untuk memindahkan atau tarik sudut untuk mengubah ukuran.',
    pixelHint: 'Potong sesuai rasio, lalu ubah semua gambar ke ukuran ini.',
    limit: 'Batas per gambar', crop: 'Potong gambar', batch: 'Potong semua',
    bad: 'Pilih file JPG, PNG, atau WebP, masing-masing maksimal 20 MB.',
    failed: 'Gambar gagal diproses. Coba file lain atau ukuran lebih kecil.',
    missed: 'Naikkan batas file atau kurangi dimensi keluaran.',
    invalid: 'Periksa nilai yang ditandai.', applied: 'Potongan diterapkan ke semua gambar.',
  },
} satisfies Record<LangCode, Record<string, string>>

const ratios = ['1:1', '4:5', '4:3', '3:2', '16:9', '9:16']
const arrows = ['↖', '↑', '↗', '←', '∙', '→', '↙', '↓', '↘']
const edges = ['top', 'right', 'bottom', 'left'] as const
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
const valid = (v: number, max: number) => Number.isInteger(v) && v >= 1 && v <= max
const percent = (n: number) => Math.round(n * 1000) / 10
const position = (value: number, space: number) => space ? value / space : 0.5

function bounded(image: Size, r: Rect): Rect {
  const width = clamp(Math.round(r.width), 1, image.width)
  const height = clamp(Math.round(r.height), 1, image.height)
  return { width, height, x: clamp(Math.round(r.x), 0, image.width - width), y: clamp(Math.round(r.y), 0, image.height - height) }
}

function move(photo: Photo, left: number, top: number, size: Size = photo.rect) {
  return bounded(photo, {
    width: size.width, height: size.height,
    x: left * (photo.width - size.width), y: top * (photo.height - size.height),
  })
}

// A fixed ratio keeps the same magnification and alignment on mixed orientations.
// An edge trim transfers percentages of the original instead.
function copyFrame(source: Photo, target: Photo, ratio: number) {
  const r = source.rect
  if (!ratio) return bounded(target, {
    x: r.x * target.width / source.width, y: r.y * target.height / source.height,
    width: r.width * target.width / source.width, height: r.height * target.height / source.height,
  })
  const base = fitCrop(source.width, source.height, ratio)
  const fit = fitCrop(target.width, target.height, ratio)
  const scale = Math.min(1, Math.max(r.width / base.width, r.height / base.height))
  return move(target, position(r.x, source.width - r.width), position(r.y, source.height - r.height), {
    width: fit.width * scale, height: fit.height * scale,
  })
}

function zoom(photo: Photo, ratio: number, scale: number) {
  const base = fitCrop(photo.width, photo.height, ratio)
  const r = photo.rect
  const width = base.width / scale, height = base.height / scale
  return bounded(photo, { width, height, x: r.x + (r.width - width) / 2, y: r.y + (r.height - height) / 2 })
}

function trimValues({ width, height, rect }: Photo) {
  return {
    left: percent(rect.x / width), right: percent((width - rect.x - rect.width) / width),
    top: percent(rect.y / height), bottom: percent((height - rect.y - rect.height) / height),
  }
}

function resizeCorner(photo: Photo, corner: string, dx: number, dy: number, ratio: number) {
  const r = photo.rect
  const left = corner.includes('w'), top = corner.includes('n')
  const x = left ? r.x + r.width : r.x, y = top ? r.y + r.height : r.y
  const maxW = left ? x : photo.width - x, maxH = top ? y : photo.height - y
  let width = r.width + (left ? -dx : dx), height = r.height + (top ? -dy : dy)
  if (ratio) {
    const max = Math.min(maxW, maxH * ratio)
    width = clamp((width * ratio + height) / (ratio + 1 / ratio), Math.min(max, Math.max(1, ratio)), max)
    height = width / ratio
  } else {
    width = clamp(width, 1, maxW)
    height = clamp(height, 1, maxH)
  }
  return bounded(photo, { width, height, x: left ? x - width : x, y: top ? y - height : y })
}

async function readImage(file: File) {
  if (typeof createImageBitmap === 'function') {
    try { return await createImageBitmap(file) } catch { /* fall through to the browser's image decoder */ }
  }
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    return img
  } finally { URL.revokeObjectURL(url) }
}

function releaseImage(image: ImageBitmap | HTMLImageElement) {
  if ('close' in image) image.close()
  else image.removeAttribute('src')
}

// Keep a small preview per file and only decode one original at a time.
async function prepare(file: File, id: number, ratio: number): Promise<Photo> {
  const image = await readImage(file)
  const canvas = document.createElement('canvas')
  try {
    const { width, height } = image
    if (!width || !height) throw Error()
    const shrink = Math.min(1, 640 / Math.max(width, height))
    canvas.width = Math.max(1, Math.round(width * shrink))
    canvas.height = Math.max(1, Math.round(height * shrink))
    const ctx = canvas.getContext('2d')
    if (!ctx) throw Error()
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    return { file, id, width, height, thumb: canvas.toDataURL('image/webp', 0.86), rect: fitCrop(width, height, ratio) }
  } finally {
    releaseImage(image)
    canvas.width = canvas.height = 0
  }
}

function DownloadButton({ result, label, primary }: { result: Download; label: string; primary?: boolean }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    const href = URL.createObjectURL(result.blob)
    setUrl(href)
    return () => URL.revokeObjectURL(href)
  }, [result])
  return <a className={primary ? styles.primary : styles.light} href={url || undefined} download={result.name}
    onClick={() => trackToolDownload(slug, result.name.split('.').pop()!, result.name.endsWith('.zip'))}>
    {label} · {result.blob.size.toLocaleString()} B
  </a>
}

export default function BatchCrop({ lang, pendingUpload, onPendingUploadConsumed }: Props) {
  const { t: { tool: ui } } = useI18n()
  const w = copy[lang === 'zh' ? 'zh-CN' : lang as LangCode] || copy.en
  const [photos, setPhotos] = useState<Photo[]>([])
  const [index, setIndex] = useState(0)
  const [mode, setMode] = useState<Mode>('ratio')
  const [preset, setPreset] = useState('1:1')
  const [width, setWidth] = useState('800')
  const [height, setHeight] = useState('800')
  const [quality, setQuality] = useState(90)
  const [format, setFormat] = useState<Format>('image/jpeg')
  const [limit, setLimit] = useState('200')
  const [capped, setCapped] = useState(false)
  const [linked, setLinked] = useState(true)
  const [busy, setBusy] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const [results, setResults] = useState<Results>()
  const picker = useRef<HTMLInputElement>(null)
  const job = useRef(0)
  const nextId = useRef(0)
  const drag = useRef<{ id: number; photo: Photo; x: number; y: number; corner: string; bounds: DOMRect } | null>(null)
  const photo = photos[index]
  const [rw, rh] = preset.split(':').map(Number)
  const exact = mode === 'pixels'
  const trim = mode === 'trim'
  const sizeOK = valid(+width, 8192) && valid(+height, 8192)
  const validLimit = !capped || valid(+limit, 20000)
  const invalid = (exact && !sizeOK) || !validLimit
  const ratio = trim ? 0 : exact && sizeOK ? +width / +height : rw / rh
  const output = exact && sizeOK ? { width: +width, height: +height } : undefined
  const one = photos.length === 1
  const result = photo && results?.images.get(photo.id)

  useEffect(() => () => { job.current++ }, [])

  const invalidate = useCallback(() => {
    setResults(undefined)
    setMessage('')
    setError('')
  }, [])

  function clear() {
    job.current++
    drag.current = null
    invalidate()
    setPhotos([])
    setIndex(0)
    setBusy('')
    setLinked(true)
    setMode('ratio')
    setPreset('1:1')
    setWidth('800')
    setHeight('800')
    setFormat('image/jpeg')
    setQuality(90)
    setLimit('200')
    setCapped(false)
  }

  const add = useCallback(async (files: File[], source: 'upload' | 'sample' | 'chain' = 'upload') => {
    if (!files.length && source !== 'sample') return
    const token = ++job.current
    const active = () => token === job.current
    setBusy(ui.processing)
    setError('')
    setMessage('')
    let filename = ''
    try {
      if (source === 'sample') files = await loadSamples()
      if (!active()) return
      if (photos.length + files.length > BATCH_IMAGE_LIMIT) {
        setError(ui.errorTooMany.replace('{max}', String(BATCH_IMAGE_LIMIT)))
        return
      }
      const bad = files.find(f => !Object.hasOwn(types, f.type) || !f.size || f.size > 20_000_000)
      if (bad) { setError(bad.name + ' · ' + w.bad); return }
      const loaded: Photo[] = []
      for (const file of files) {
        filename = file.name
        setBusy(ui.processing + ' ' + (loaded.length + 1) + ' / ' + files.length)
        const pending = await prepare(file, ++nextId.current, ratio)
        if (!active()) return
        if (photo) pending.rect = copyFrame(photo, pending, ratio)
        loaded.push(pending)
      }
      invalidate()
      setPhotos([...photos, ...loaded])
      trackToolFileLoaded(slug, source, loaded[0].file.type, files.reduce((sum, f) => sum + f.size, 0) / 1024)
    } catch {
      if (active()) setError(filename ? filename + ' · ' + w.failed : w.failed)
    } finally {
      if (active()) setBusy('')
    }
  }, [ui.errorTooMany, ui.processing, w, photos, photo, invalidate, ratio])

  const lastHandoff = useRef<File[] | null>(null)
  useEffect(() => {
    if (!pendingUpload?.files.length || pendingUpload.files === lastHandoff.current) return
    let cancelled = false
    queueMicrotask(() => {
      if (cancelled) return
      lastHandoff.current = pendingUpload.files
      void add(pendingUpload.files, 'chain')
      onPendingUploadConsumed?.()
    })
    return () => { cancelled = true }
  }, [add, pendingUpload, onPendingUploadConsumed])

  function remove() {
    if (one) { clear(); return }
    invalidate()
    setPhotos(photos.filter(item => item.id !== photo.id))
    setIndex(Math.min(index, photos.length - 2))
  }

  function setRule(next: Mode, name = preset, x = width, y = height) {
    invalidate()
    setMode(next)
    setPreset(name)
    setWidth(x)
    setHeight(y)
    if (next === 'pixels' && (!valid(+x, 8192) || !valid(+y, 8192))) return
    const [a, b] = name.split(':').map(Number)
    const target = next === 'pixels' ? +x / +y : next === 'ratio' ? a / b : 0
    setPhotos(photos.map(item => ({ ...item, rect: fitCrop(item.width, item.height, target) })))
    setLinked(true)
  }

  function apply(rect: Rect, all = linked) {
    if (busy) return
    invalidate()
    const current = { ...photo, rect }
    setPhotos(photos.map(item => item.id === photo.id ? current :
      all ? { ...item, rect: copyFrame(current, item, ratio) } : item))
  }

  function adjustFrame(fn: (item: Photo) => Rect) {
    if (busy) return
    invalidate()
    setPhotos(photos.map(item => item.id === photo.id || linked ? { ...item, rect: fn(item) } : item))
  }

  function editTrim(side: typeof edges[number], value: number) {
    const v = trimValues(photo)
    v[side] = value
    if (!Number.isFinite(value) || value < 0 || value >= 100 || v.top + v.bottom >= 100 || v.left + v.right >= 100) {
      setError(w.invalid)
      return
    }
    adjustFrame(item => {
      const x = Math.round(item.width * v.left / 100), y = Math.round(item.height * v.top / 100)
      return bounded(item, { x, y, width: item.width - x - Math.round(item.width * v.right / 100),
        height: item.height - y - Math.round(item.height * v.bottom / 100) })
    })
  }

  async function autoCrop() {
    const token = ++job.current
    invalidate()
    setBusy(ui.processing)
    try {
      const updated: Photo[] = []
      for (const item of photos) {
        if (!linked && item.id !== photo.id) { updated.push(item); continue }
        const img = new Image()
        img.src = item.thumb
        await img.decode()
        if (token !== job.current) return
        const r = smartCrop(img, ratio)
        const rect = move(item, position(r.x, img.width - r.width), position(r.y, img.height - r.height),
          fitCrop(item.width, item.height, ratio))
        updated.push({ ...item, rect })
      }
      setPhotos(updated)
      setMessage(w.auto + ' · ' + ui.done)
      trackToolPresetClick(slug, 'smart')
    } catch {
      if (token === job.current) setError(w.failed)
    } finally {
      if (token === job.current) setBusy('')
    }
  }

  function startDrag(e: PointerEvent<HTMLDivElement>) {
    if (busy || !e.isPrimary || e.button !== 0) return
    const target = e.target as HTMLElement
    const corner = target.dataset.corner || ''
    const bounds = e.currentTarget.getBoundingClientRect()
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, photo, corner, bounds }
  }

  function moveDrag(e: PointerEvent<HTMLDivElement>) {
    const start = drag.current
    if (!start || start.id !== e.pointerId || start.photo.id !== photo.id || busy) return
    const dx = (e.clientX - start.x) * photo.width / start.bounds.width
    const dy = (e.clientY - start.y) * photo.height / start.bounds.height
    const r = start.photo.rect
    apply(start.corner ? resizeCorner(start.photo, start.corner, dx, dy, ratio)
      : bounded(photo, { ...r, x: r.x + dx, y: r.y + dy }))
  }

  async function processBatch(all: boolean) {
    if (busy || invalid || !photo) return
    const token = ++job.current
    const start = performance.now()
    const inputs = all ? photos : [photo]
    const options: CropOptions = {
      ...output, format, quality: quality / 100, maxBytes: capped ? +limit * 1000 - 1 : undefined,
    }
    const images = new Map<number, Download>()
    const names = new Set<string>()
    let filename = ''
    invalidate()
    try {
      for (const item of inputs) {
        setBusy(ui.processing + ' ' + (images.size + 1) + ' / ' + inputs.length)
        filename = item.file.name
        const source = await readImage(item.file)
        try {
          if (token !== job.current) return
          const blob = await cropBlob(source, item.rect, options)
          if (token !== job.current) return
          const base = filename.replace(/\.[^.]*$/, '').replace(/[\\/]/g, '_') || 'photo'
          const name = uniqueArchiveName(base + '-cropped.' + types[format], names)
          images.set(item.id, { blob, name })
        } finally { releaseImage(source) }
      }
      let archive: Download | undefined
      if (images.size > 1) {
        filename = ''
        setBusy('ZIP · ' + ui.processing)
        const JSZip = await loadJSZip()
        if (token !== job.current) return
        const zip = new JSZip()
        for (const f of images.values()) zip.file(f.name, f.blob)
        const blob = await zip.generateAsync({ type: 'blob', compression: 'STORE' })
        if (token !== job.current) return
        archive = { blob, name: 'nanoimage-cropped-images.zip' }
      }
      setResults({ images, archive })
      const total = inputs.reduce((sum, p) => sum + p.file.size, 0)
      trackToolProcessComplete(slug, performance.now() - start, total / 1024, (archive || images.get(photo.id)!).blob.size / 1024, mode + (capped ? '-kb' : ''))
    } catch (err) {
      if (token !== job.current) return
      const info = err instanceof Error && err.message === 'SIZE_LIMIT' ? w.missed : w.failed
      setError(filename ? filename + ' · ' + info : info)
    } finally {
      if (token === job.current) setBusy('')
    }
  }

  const r = photo?.rect
  const frame = photo && fitCrop(photo.width, photo.height, ratio)
  const magnification = frame ? Math.round(100 * Math.max(frame.width / r.width, frame.height / r.height)) : 100
  const edgeLabels = { top: w.top, right: lang.startsWith('zh') ? '右' : ui.alignRight, bottom: w.bottom, left: lang.startsWith('zh') ? '左' : ui.alignLeft }
  const directions = [w.top, ui.alignCenter, w.bottom].flatMap((y, i) =>
    [ui.alignLeft, ui.alignCenter, ui.alignRight].map((x, j) => (i === 1 ? x : j === 1 ? y : y + ' · ' + x)))
  const count = photos.length + ' / ' + BATCH_IMAGE_LIMIT

  return <section className={styles.container} aria-busy={!!busy}
    onDragOver={e => { e.preventDefault(); if (!busy) setDragging(true) }}
    onDragLeave={e => { if (!(e.relatedTarget instanceof Node) || !e.currentTarget.contains(e.relatedTarget)) setDragging(false) }}
    onDrop={e => {
      e.preventDefault()
      setDragging(false)
      if (!busy) void add(Array.from(e.dataTransfer.files))
    }} data-dragging={dragging}>
    <input ref={picker} hidden type="file" multiple accept="image/jpeg,image/png,image/webp"
      disabled={!!busy} aria-label={w.add} onChange={e => {
        const files = Array.from(e.target.files || [])
        e.target.value = ''
        void add(files)
      }}/>
    {!photo ? (
      <div className={styles.drop}>
        <div className={styles.stack} aria-hidden="true">
          {sampleImages.map(name => <div key={name}><img alt="" src={sampleUrl(name)} draggable={false}/></div>)}
        </div>
        <strong>{w.drop}</strong>
        <p>JPG · PNG · WebP &nbsp; / &nbsp; ≤ 20 MB</p>
        <div className={styles.actions}>
          <button type="button" className={styles.primary} disabled={!!busy} onClick={() => picker.current?.click()}>
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 15V3m0 0 5 5m-5-5L7 8M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {w.add}
          </button>
          <button type="button" className={styles.light} disabled={!!busy} onClick={() => void add([], 'sample')}>{w.sample}</button>
        </div>
        {busy && <p role="status">{busy}</p>}
      </div>
    ) : (
      <>
        <div className={styles.bar}>
          <strong>{ui.images} · {count}</strong>
          <button type="button" className={styles.light} disabled={!!busy || photos.length >= BATCH_IMAGE_LIMIT}
            onClick={() => picker.current?.click()}>+ {ui.addMore}</button>
          <button type="button" className={styles.plain} onClick={clear}>{ui.clearAll}</button>
        </div>
        <div className={styles.work} inert={!!busy}>
          <div className={styles.editor}>
            <div className={styles.toolbar}>
              <div className={styles.tabs}>
                <button type="button" aria-pressed={linked} onClick={() => setLinked(true)}>{w.linked}</button>
                <button type="button" aria-pressed={!linked} onClick={() => setLinked(false)}>{w.solo}</button>
              </div>
              <button type="button" className={styles.light} disabled={one} onClick={() => {
                apply(r, true)
                setLinked(true)
                setMessage(w.applied)
              }}>{w.apply}</button>
            </div>
            <div className={styles.preview}>
              <div className={styles.stage} role="group" aria-label={w.hint} tabIndex={0} style={{
                width: 'min(100%, ' + (photo.width / photo.height * 100) + 'cqh)',
                aspectRatio: photo.width + ' / ' + photo.height,
              }} onPointerDown={startDrag} onPointerMove={moveDrag}
                onLostPointerCapture={() => { drag.current = null }}
                onKeyDown={e => {
                  const dx = Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft')
                  const dy = Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp')
                  if (!dx && !dy) return
                  e.preventDefault()
                  const step = e.shiftKey ? 10 : 1
                  apply(bounded(photo, { ...r, x: r.x + dx * step, y: r.y + dy * step }))
                }}>
                <img alt={photo.file.name} draggable={false} src={photo.thumb}/>
                <div className={styles.frame} style={{
                  left: r.x * 100 / photo.width + '%', top: r.y * 100 / photo.height + '%',
                  width: r.width * 100 / photo.width + '%', height: r.height * 100 / photo.height + '%',
                }}>{['nw', 'ne', 'sw', 'se'].map(c => <span key={c} data-corner={c}/>)}</div>
              </div>
            </div>
            <div className={styles.caption}>
              <span>{index + 1}/{photos.length} · {photo.file.name}</span>
              <b>{photo.width} × {photo.height} → {output?.width ?? r.width} × {output?.height ?? r.height}</b>
              <button type="button" className={styles.plain} onClick={remove}>{ui.remove}</button>
            </div>
            <div className={styles.film} aria-label={ui.preview}>
              {photos.map((item, i) => <button key={item.id} type="button" aria-pressed={i === index}
                aria-label={(i + 1) + ' · ' + item.file.name} onClick={() => { setIndex(i); setMessage('') }}>
                <svg viewBox={[item.rect.x, item.rect.y, item.rect.width, item.rect.height].join(' ')} aria-hidden="true">
                  <image width={item.width} height={item.height} href={item.thumb} preserveAspectRatio="none"/>
                </svg>
                <span>{results?.images.has(item.id) && '✓ '}{i + 1}</span>
              </button>)}
            </div>
            <p className={styles.hint}>{w.hint}</p>
            {message && <p className={styles.notice} role="status">{message}</p>}
          </div>
          <div className={styles.settings}>
            <strong>{ui.cropMode} · {ui.images} ({photos.length})</strong>
            <div className={styles.tabs}>
              {(['ratio', 'pixels', 'trim'] as const).map(k =>
                <button type="button" key={k} aria-pressed={mode === k} onClick={() => {
                  if (k !== mode) setRule(k)
                  trackToolPresetClick(slug, k)
                }}>{w[k]}</button>)}
            </div>
            {mode === 'ratio' && <div className={styles.ratios}>{ratios.map(name =>
              <button key={name} type="button" aria-pressed={name === preset}
                onClick={() => setRule('ratio', name)}>{name}</button>)}</div>}
            {exact && <>
              <div className={styles.pair}>
                <label>{ui.width} (px)
                  <input type="number" inputMode="numeric" value={width} min="1" max="8192" aria-invalid={!valid(+width, 8192)}
                    onChange={e => setRule('pixels', preset, e.target.value, height)}/>
                </label>
                <label>{ui.height} (px)
                  <input type="number" inputMode="numeric" value={height} min="1" max="8192" aria-invalid={!valid(+height, 8192)}
                    onChange={e => setRule('pixels', preset, width, e.target.value)}/>
                </label>
              </div>
              <p className={styles.hint}>{w.pixelHint} (1–8192 px)</p>
            </>}
            {trim && <div className={styles.pair}>{edges.map(key =>
              <label key={key}>{edgeLabels[key]} (%)
                <input type="number" inputMode="decimal" value={trimValues(photo)[key]} min={0} max={99.9} step="0.1"
                  onFocus={e => e.target.select()} onChange={e => editTrim(key, Number(e.target.value))}/>
              </label>)}</div>}
            <div className={styles.placement}>
              <div className={styles.anchors} role="group" aria-label={ui.position}>
                {arrows.map((arrow, i) => <button type="button" key={i} title={directions[i]} aria-label={directions[i]}
                  onClick={() => adjustFrame(item => move(item, (i % 3) / 2, Math.floor(i / 3) / 2))}>
                  <span aria-hidden="true">{arrow}</span>
                </button>)}
              </div>
              <div className={styles.alignment}>
                {!trim && <button type="button" className={styles.light} onClick={() => void autoCrop()}>{w.auto}</button>}
                <button type="button" className={styles.plain} onClick={() => adjustFrame(item => fitCrop(item.width, item.height, ratio))}>↺ {ui.reset}</button>
              </div>
            </div>
            {!trim && <label className={styles.range}>{ui.zoom} · {magnification}%
              <input type="range" min={100} max={500} step={1} value={clamp(magnification, 100, 500)}
                onChange={e => apply(zoom(photo, ratio, Number(e.target.value) / 100))}/>
            </label>}
            <div className={styles.output}>
              <label>{ui.format}
                <select value={format} onChange={e => { invalidate(); setFormat(e.target.value as Format) }}>
                  <option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option>
                </select>
              </label>
              {format !== 'image/png' && <label>{ui.quality} · {quality}%
                <input type="range" min={10} max={100} value={quality} onChange={e => { invalidate(); setQuality(+e.target.value) }}/>
              </label>}
            </div>
            <label className={styles.check}>
              <input type="checkbox" checked={capped} onChange={e => { invalidate(); setCapped(e.target.checked) }}/>{w.limit} (KB)
            </label>
            {capped && <label className={styles.cap}>
              <input aria-label={w.limit} aria-invalid={!validLimit} type="number" inputMode="numeric" min={1} max={20000} value={limit}
                onChange={e => { invalidate(); setLimit(e.target.value) }}/>
              <span>KB · {validLimit ? '< ' + (+limit * 1000).toLocaleString() + ' B' : '1–20,000'}</span>
            </label>}
          </div>
        </div>
        <div className={styles.exportBar} aria-live="polite">
          {busy ? <strong role="status">{busy}</strong> : <>
            {invalid ? <span className={styles.error}>{w.invalid}</span> :
              <small>{types[format].toUpperCase()} · {photos.length} {ui.images} {results?.archive && '✓'}</small>}
            <div className={styles.actions}>
              {result ? <DownloadButton key={photo.id} result={result} label={ui.download} primary={one}/> :
                <button type="button" disabled={invalid} className={one ? styles.primary : styles.light}
                  onClick={() => void processBatch(false)}>{w.crop}</button>}
              {!one && (results?.archive ?
                <DownloadButton result={results.archive} label={ui.downloadZip} primary/> :
                <button type="button" disabled={invalid} className={styles.primary} onClick={() => void processBatch(true)}>{w.batch}</button>)}
            </div>
          </>}
        </div>
      </>
    )}
    {error && <p className={styles.error} role="alert">{error}</p>}
  </section>
}
