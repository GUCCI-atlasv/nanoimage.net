'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { cropBlob, drawCrop, fitCrop, type CropOptions, type Rect } from '@/src/lib/crop-engine'
import { BATCH_IMAGE_LIMIT, uniqueArchiveName } from '@/src/lib/image-tools'
import { loadJSZip } from '@/src/lib/heavy-deps'
import { trackToolDownload, trackToolFileLoaded, trackToolProcessComplete } from '@/src/lib/analytics'
import s from './CircleCrop.module.css'

const slug = 'circle-crop-image'
const sample = '/assets/showcase/v2/change-background/headshot-before.webp'
const sizes = [128, 256, 512, 1024]
const en = {
  upload: 'Choose images', drop: 'Drop up to 50 photos here', sample: 'Try sample', add: 'Add images', remove: 'Remove', clear: 'Clear all',
  move: 'Drag the photo or use the arrow keys. Pinch to zoom.', center: 'Center', zoom: 'Zoom', preview: 'Profile previews',
  mode: 'Export as', circle: 'Circle', square: 'Square avatar', guide: 'The dashed circle previews the visible area. It won’t appear in your PNG.',
  size: 'Image size', bg: 'Background', alpha: 'Transparent', fill: 'Solid color', ring: 'Border', color: 'Border color',
  save: 'Download PNG', zip: 'Download all', retry: 'Download again', wait: 'Processing', limit: 'Choose up to 50 images at a time.',
  bad: 'Couldn’t open this image. Use JPG, PNG or WebP.', fail: 'Export failed. Try a smaller size or fewer images.',
}
const messages: Record<string, typeof en> = {
  en,
  zh: {
    upload: '选择图片', drop: '拖入照片，最多可选 50 张', sample: '试用示例图片', add: '添加图片', remove: '移除', clear: '清空',
    move: '拖动照片或按方向键调整位置，双指缩放。', center: '居中', zoom: '缩放', preview: '头像预览',
    mode: '导出样式', circle: '圆形', square: '方形头像', guide: '虚线圈内为头像可见区域，导出时不含虚线。',
    size: '图片尺寸', bg: '背景', alpha: '透明', fill: '纯色', ring: '边框', color: '边框颜色',
    save: '下载 PNG', zip: '下载全部', retry: '重新下载', wait: '处理中', limit: '一次最多选择 50 张图片。',
    bad: '无法打开该图片，请使用 JPG、PNG 或 WebP。', fail: '导出失败，请调小尺寸或减少图片数量。',
  },
  'zh-TW': {
    upload: '選擇圖片', drop: '拖入相片，最多可選 50 張', sample: '試用範例圖片', add: '加入圖片', remove: '移除', clear: '全部清除',
    move: '拖曳相片或按方向鍵調整位置，雙指縮放。', center: '置中', zoom: '縮放', preview: '頭像預覽',
    mode: '匯出樣式', circle: '圓形', square: '方形頭像', guide: '虛線圈內為頭像顯示範圍，匯出時不含虛線。',
    size: '圖片尺寸', bg: '背景', alpha: '透明', fill: '純色', ring: '邊框', color: '邊框顏色',
    save: '下載 PNG', zip: '全部下載', retry: '重新下載', wait: '處理中', limit: '一次最多選擇 50 張圖片。',
    bad: '無法開啟圖片，請使用 JPG、PNG 或 WebP。', fail: '匯出失敗，請縮小尺寸或減少圖片數量。',
  },
  ja: {
    upload: '画像を選択', drop: '写真をここにドロップ（最大50枚）', sample: 'サンプルを試す', add: '画像を追加', remove: '削除', clear: 'すべてクリア',
    move: 'ドラッグか矢印キーで移動。ピンチで拡大・縮小できます。', center: '中央に配置', zoom: 'ズーム', preview: 'アイコンのプレビュー',
    mode: '出力形式', circle: '円形', square: '正方形', guide: '破線の内側が表示範囲です。破線は保存されません。',
    size: '画像サイズ', bg: '背景', alpha: '透明', fill: '単色', ring: '枠線', color: '枠線の色',
    save: 'PNGを保存', zip: 'すべて保存', retry: '再ダウンロード', wait: '処理中', limit: '一度に選べる画像は50枚までです。',
    bad: '画像を開けません。JPG、PNG、WebP をお使いください。', fail: '保存に失敗しました。サイズや枚数を減らしてください。',
  },
  ko: {
    upload: '이미지 선택', drop: '여기에 사진을 최대 50장 놓으세요', sample: '샘플 사용', add: '이미지 추가', remove: '삭제', clear: '모두 지우기',
    move: '드래그하거나 화살표 키로 이동하고 두 손가락으로 확대하세요.', center: '가운데 맞춤', zoom: '확대', preview: '프로필 미리보기',
    mode: '내보내기 모양', circle: '원형', square: '정사각형', guide: '점선 안쪽이 표시 영역입니다. 점선은 저장되지 않습니다.',
    size: '이미지 크기', bg: '배경', alpha: '투명', fill: '단색', ring: '테두리', color: '테두리 색',
    save: 'PNG 저장', zip: '모두 저장', retry: '다시 다운로드', wait: '처리 중', limit: '한 번에 최대 50장까지 선택할 수 있습니다.',
    bad: '이미지를 열 수 없습니다. JPG, PNG 또는 WebP를 사용하세요.', fail: '내보내기에 실패했습니다. 크기나 이미지 수를 줄이세요.',
  },
  es: {
    upload: 'Elegir imágenes', drop: 'Suelta hasta 50 fotos aquí', sample: 'Probar ejemplo', add: 'Añadir imágenes', remove: 'Quitar', clear: 'Borrar todo',
    move: 'Arrastra la foto o usa las flechas. Pellizca para ampliar.', center: 'Centrar', zoom: 'Zoom', preview: 'Vista previa de perfil',
    mode: 'Formato de salida', circle: 'Círculo', square: 'Avatar cuadrado', guide: 'El círculo de puntos indica el área visible. No aparece en el PNG.',
    size: 'Tamaño de imagen', bg: 'Fondo', alpha: 'Transparente', fill: 'Color sólido', ring: 'Borde', color: 'Color del borde',
    save: 'Descargar PNG', zip: 'Descargar todo', retry: 'Volver a descargar', wait: 'Procesando', limit: 'Elige hasta 50 imágenes a la vez.',
    bad: 'No se pudo abrir la imagen. Usa JPG, PNG o WebP.', fail: 'Error de exportación. Reduce el tamaño o la cantidad de imágenes.',
  },
  pt: {
    upload: 'Escolher imagens', drop: 'Arraste até 50 fotos para cá', sample: 'Testar exemplo', add: 'Adicionar imagens', remove: 'Remover', clear: 'Limpar tudo',
    move: 'Arraste a foto ou use as setas. Amplie com dois dedos.', center: 'Centralizar', zoom: 'Zoom', preview: 'Prévia do perfil',
    mode: 'Exportar como', circle: 'Círculo', square: 'Avatar quadrado', guide: 'O círculo pontilhado mostra a área visível. Ele não aparece no PNG.',
    size: 'Tamanho da imagem', bg: 'Fundo', alpha: 'Transparente', fill: 'Cor sólida', ring: 'Borda', color: 'Cor da borda',
    save: 'Baixar PNG', zip: 'Baixar tudo', retry: 'Baixar novamente', wait: 'Processando', limit: 'Escolha até 50 imagens por vez.',
    bad: 'Não foi possível abrir a imagem. Use JPG, PNG ou WebP.', fail: 'Falha ao exportar. Reduza o tamanho ou a quantidade de imagens.',
  },
  fr: {
    upload: 'Choisir des images', drop: 'Déposez jusqu’à 50 photos ici', sample: 'Essayer un exemple', add: 'Ajouter', remove: 'Retirer', clear: 'Tout effacer',
    move: 'Déplacez la photo avec la souris ou les flèches. Pincez pour zoomer.', center: 'Centrer', zoom: 'Zoom', preview: 'Aperçu du profil',
    mode: 'Exporter en', circle: 'Cercle', square: 'Avatar carré', guide: 'Le cercle en pointillés indique la zone visible. Il ne sera pas enregistré.',
    size: 'Taille de l’image', bg: 'Fond', alpha: 'Transparent', fill: 'Uni', ring: 'Bordure', color: 'Couleur du contour',
    save: 'Télécharger le PNG', zip: 'Tout télécharger', retry: 'Télécharger à nouveau', wait: 'Traitement', limit: 'Choisissez jusqu’à 50 images à la fois.',
    bad: 'Impossible d’ouvrir cette image. Utilisez JPG, PNG ou WebP.', fail: 'Échec de l’export. Réduisez la taille ou le nombre d’images.',
  },
  ru: {
    upload: 'Выбрать фото', drop: 'Перетащите сюда до 50 фотографий', sample: 'Попробовать пример', add: 'Добавить фото', remove: 'Удалить', clear: 'Очистить всё',
    move: 'Перетащите фото или используйте стрелки. Раздвиньте пальцы для увеличения.', center: 'По центру', zoom: 'Масштаб', preview: 'Вид в профиле',
    mode: 'Форма аватара', circle: 'Круг', square: 'Квадрат', guide: 'Пунктир показывает видимую область и не сохраняется в PNG.',
    size: 'Размер', bg: 'Фон', alpha: 'Прозрачный', fill: 'Сплошной', ring: 'Рамка', color: 'Цвет рамки',
    save: 'Скачать PNG', zip: 'Скачать всё', retry: 'Скачать ещё раз', wait: 'Обработка', limit: 'Можно выбрать до 50 фотографий за раз.',
    bad: 'Не удалось открыть фото. Выберите JPG, PNG или WebP.', fail: 'Ошибка экспорта. Уменьшите размер или количество фото.',
  },
  hi: {
    upload: 'तस्वीरें चुनें', drop: 'यहाँ अधिकतम 50 तस्वीरें डालें', sample: 'उदाहरण आज़माएँ', add: 'तस्वीरें जोड़ें', remove: 'हटाएँ', clear: 'सभी हटाएँ',
    move: 'फ़ोटो खींचें या तीर कुंजियों का इस्तेमाल करें। ज़ूम के लिए दो उँगलियाँ फैलाएँ।', center: 'बीच में रखें', zoom: 'ज़ूम', preview: 'प्रोफ़ाइल पूर्वावलोकन',
    mode: 'आकार चुनें', circle: 'गोल', square: 'चौकोर अवतार', guide: 'बिंदीदार घेरा दिखाई देने वाला हिस्सा बताता है। यह PNG में नहीं दिखेगा।',
    size: 'चित्र का आकार', bg: 'बैकग्राउंड', alpha: 'पारदर्शी', fill: 'एक रंग', ring: 'बॉर्डर', color: 'बॉर्डर का रंग',
    save: 'PNG डाउनलोड करें', zip: 'सभी डाउनलोड करें', retry: 'फिर डाउनलोड करें', wait: 'प्रोसेस हो रहा है', limit: 'एक बार में अधिकतम 50 तस्वीरें चुनें।',
    bad: 'यह तस्वीर नहीं खुली। JPG, PNG या WebP का उपयोग करें।', fail: 'निर्यात विफल रहा। आकार या तस्वीरों की संख्या घटाएँ।',
  },
  id: {
    upload: 'Pilih gambar', drop: 'Letakkan hingga 50 foto di sini', sample: 'Coba contoh', add: 'Tambah gambar', remove: 'Hapus', clear: 'Hapus semua',
    move: 'Geser foto atau gunakan tombol panah. Cubit untuk memperbesar.', center: 'Tengahkan', zoom: 'Zoom', preview: 'Pratinjau profil',
    mode: 'Ekspor sebagai', circle: 'Lingkaran', square: 'Avatar persegi', guide: 'Lingkaran putus-putus menunjukkan area tampilan dan tidak muncul di PNG.',
    size: 'Ukuran gambar', bg: 'Latar', alpha: 'Transparan', fill: 'Warna solid', ring: 'Bingkai', color: 'Warna bingkai',
    save: 'Unduh PNG', zip: 'Unduh semua', retry: 'Unduh lagi', wait: 'Memproses', limit: 'Pilih maksimal 50 gambar sekaligus.',
    bad: 'Gambar tidak dapat dibuka. Gunakan JPG, PNG atau WebP.', fail: 'Ekspor gagal. Kurangi ukuran atau jumlah gambar.',
  },
}

type Photo = { id: number; file: File; thumb: string; width: number; height: number; rect: Rect }
type Point = { x: number; y: number }
const clamp = (value: number, max: number) => Math.max(0, Math.min(max, value))

// The editing canvas is a viewport onto a square in original image coordinates.
// Keep the pixel under the pinch center stationary until a source edge is reached.
function reframe(photo: Photo, rect: Rect, size: number, from: Point, to: Point): Rect {
  const max = Math.min(photo.width, photo.height)
  const side = Math.max(Math.ceil(max / 6), Math.min(max, Math.round(size)))
  return {
    x: clamp(Math.round(rect.x + from.x * rect.width - to.x * side), photo.width - side),
    y: clamp(Math.round(rect.y + from.y * rect.height - to.y * side), photo.height - side),
    width: side, height: side,
  }
}

const middle = { x: .5, y: .5 }
function gesture(points: Map<number, Point>) {
  const [a, b] = points.values()
  if (!b) return { ...a, span: 0 }
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, span: Math.hypot(a.x - b.x, a.y - b.y) }
}

async function readPhoto(file: File, id: number): Promise<Photo> {
  if (!/^image\/(png|jpe?g|webp)$/i.test(file.type)) throw Error()
  const image = await createImageBitmap(file)
  try {
    const { width, height } = image
    const rect = fitCrop(width, height, 1)
    const thumb = document.createElement('canvas')
    drawCrop(thumb, image, rect, { width: 96, height: 96 })
    return { id, file, width, height, rect, thumb: thumb.toDataURL('image/webp', .8) }
  } finally {
    image.close()
  }
}

function PhotoEditor({ photo, options, text, onChange }: {
  photo: Photo
  options: CropOptions
  text: typeof en
  onChange: (rect: Rect) => void
}) {
  const [source, setSource] = useState<ImageBitmap>()
  const [failed, setFailed] = useState(false)
  const surface = useRef<HTMLCanvasElement>(null)
  const previews = useRef<HTMLDivElement>(null)
  const pointers = useRef(new Map<number, Point>())
  const original = useRef<{ rect: Rect; start: ReturnType<typeof gesture> } | null>(null)
  const { rect, file, width, height } = photo
  const max = Math.min(width, height)
  const zoom = Math.round(100 * max / rect.width)

  useEffect(() => {
    let active = true
    let bitmap: ImageBitmap | undefined
    createImageBitmap(file).then(image => {
      if (!active) return image.close()
      bitmap = image
      setSource(image)
    }).catch(() => { if (active) setFailed(true) })
    return () => { active = false; bitmap?.close() }
  }, [file])

  useEffect(() => {
    if (!surface.current || !source) return
    const canvas = surface.current
    try {
      drawCrop(canvas, source, rect, options)
      previews.current?.querySelectorAll('canvas').forEach(preview => {
        const context = preview.getContext('2d')
        if (!context) return
        context.clearRect(0, 0, preview.width, preview.height)
        context.drawImage(canvas, 0, 0, preview.width, preview.height)
      })
    } catch { setFailed(true) }
  }, [source, rect, options])

  function point(e: PointerEvent<HTMLCanvasElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    return { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height }
  }
  function stop(e: PointerEvent<HTMLCanvasElement>) {
    if (!pointers.current.delete(e.pointerId)) return
    original.current = pointers.current.size ? { start: gesture(pointers.current), rect } : null
  }

  return <div className={s.editor}>
    <div className={s.stage}>
      <div className={s.viewport}>
        <canvas ref={surface} tabIndex={0} aria-label={text.move} width={options.width} height={options.height}
          onPointerDown={e => {
            if (e.button !== 0 || pointers.current.size >= 2) return
            e.currentTarget.setPointerCapture(e.pointerId)
            pointers.current.set(e.pointerId, point(e))
            original.current = { start: gesture(pointers.current), rect }
          }}
          onPointerMove={e => {
            if (!pointers.current.has(e.pointerId) || !original.current) return
            pointers.current.set(e.pointerId, point(e))
            const now = gesture(pointers.current)
            const { start, rect: initial } = original.current
            const size = start.span && now.span ? initial.width * start.span / now.span : initial.width
            onChange(reframe(photo, initial, size, start, now))
          }}
          onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}
          onKeyDown={e => {
            const x = Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft')
            const y = Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp')
            if (!x && !y) return
            e.preventDefault()
            const step = e.shiftKey ? .05 : 1 / rect.width
            onChange(reframe(photo, rect, rect.width, middle, { x: .5 + x * step, y: .5 + y * step }))
          }} />
        {!options.circle && <span className={s.guide} aria-hidden="true" />}
      </div>
    </div>
    {failed && <p role="alert">{text.bad}</p>}
    <p className={s.hint}>{text.move}</p>
    <div className={s.zoom}>
      <span>{zoom}%</span>
      <input aria-label={text.zoom} type="range" min="100" max="600" value={zoom}
        onChange={e => onChange(reframe(photo, rect, max * 100 / Number(e.target.value), middle, middle))} />
      <button type="button" className={s.plain} onClick={() => onChange({
        ...rect, x: Math.round((width - rect.width) / 2), y: Math.round((height - rect.height) / 2),
      })}>{text.center}</button>
    </div>
    <div className={s.previews} ref={previews} aria-label={text.preview} role="group">
      {['Discord', 'Instagram', 'LinkedIn'].map(name => <figure key={name}>
        <div><canvas width="120" height="120" aria-hidden="true" /></div>
        <figcaption>{name}</figcaption>
      </figure>)}
    </div>
  </div>
}

type Props = {
  lang: string
  pendingUpload?: { files: File[] } | null
  onPendingUploadConsumed?: () => void
}

async function render(photo: Photo, options: CropOptions) {
  const source = await createImageBitmap(photo.file)
  try {
    const blob = await cropBlob(source, photo.rect, options)
    const stem = Array.from(photo.file.name).filter(c => c.charCodeAt(0) >= 32).join('').replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|]/g, '_') || 'photo'
    return { blob, name: stem + (options.circle ? '-circle' : '-avatar') + '.png' }
  } finally { source.close() }
}

export default function CircleCrop({ lang, pendingUpload, onPendingUploadConsumed }: Props) {
  const text = messages[lang === 'zh-CN' ? 'zh' : lang] ?? en
  const [photos, setPhotos] = useState<Photo[]>([])
  const [index, setIndex] = useState(0)
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [drag, setDrag] = useState(false)
  const [size, setSize] = useState(512)
  const [circle, setCircle] = useState(true)
  const [solid, setSolid] = useState(false)
  const [background, setBackground] = useState('#ffffff')
  const [borderColor, setBorderColor] = useState('#7045dd')
  const [borderWidth, setBorderWidth] = useState(0)
  const [result, setResult] = useState<{ url: string; name: string; zip: boolean }>()
  const job = useRef(0)
  const strip = useRef<HTMLDivElement>(null)
  const current = photos[index]
  const options: CropOptions = { width: size, height: size, circle, format: 'image/png', borderWidth, borderColor, background: solid ? background : undefined }
  useEffect(() => {
    const list = strip.current
    const selected = list?.children[index] as HTMLDivElement | undefined
    if (!list || !selected) return
    const left = selected.offsetLeft - list.offsetLeft
    if (left < list.scrollLeft || left + selected.offsetWidth > list.scrollLeft + list.clientWidth) {
      list.scrollLeft = left - (list.clientWidth - selected.offsetWidth) / 2
    }
  }, [index, photos.length])
  useEffect(() => () => { job.current++ }, [])
  useEffect(() => () => { if (result) URL.revokeObjectURL(result.url) }, [result])

  function invalidate() {
    setResult(undefined)
    setError('')
  }

  async function add(files: File[], source: 'upload' | 'sample' | 'chain' = 'upload') {
    const id = ++job.current
    invalidate()
    setBusy(text.wait)
    const additions: Photo[] = []
    const existing = source === 'chain' ? [] : photos
    try {
      if (source === 'sample') {
        const signal = new AbortController()
        const timer = window.setTimeout(() => signal.abort(), 12000)
        try {
          const response = await fetch(sample, { signal: signal.signal })
          if (!response.ok) throw Error()
          files = [new File([await response.blob()], 'portrait.webp', { type: 'image/webp' })]
        } finally { window.clearTimeout(timer) }
      }
      if (id !== job.current || !files.length) return
      if (existing.length + files.length > BATCH_IMAGE_LIMIT) {
        setError(text.limit)
        return
      }
      // Retain only the small thumbnails and one editing bitmap, even for a full queue.
      for (const [i, file] of files.entries()) {
        try { additions.push(await readPhoto(file, id * BATCH_IMAGE_LIMIT + i)) }
        catch {
          if (id !== job.current) return
          setError(text.bad + ' ' + file.name)
        }
        if (id !== job.current) return
        setBusy(text.wait + ' ' + (i + 1) + ' / ' + files.length)
      }
      if (!additions.length) return
      const first = additions[0].file
      setPhotos([...existing, ...additions])
      setIndex(existing.length)
      trackToolFileLoaded(slug, source, first.type, first.size / 1024)
    } catch {
      if (id === job.current) setError(text.bad)
    } finally {
      if (id === job.current) setBusy('')
    }
  }

  useEffect(() => {
    if (!pendingUpload?.files.length) return
    let cancelled = false
    queueMicrotask(() => {
      if (cancelled) return
      void add(pendingUpload.files, 'chain')
      onPendingUploadConsumed?.()
    })
    return () => { cancelled = true }
    // Only a new upload should start the import, never edits to the active list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingUpload])

  async function download(all: boolean) {
    const id = ++job.current
    const start = performance.now()
    invalidate()
    setBusy(text.wait)
    try {
      const selected = all ? photos : [current]
      let file: { name: string; blob: Blob }
      if (all) {
        const JSZip = await loadJSZip()
        const archive = new JSZip()
        const used = new Set<string>()
        for (const [i, photo] of selected.entries()) {
          if (id !== job.current) return
          const item = await render(photo, options)
          if (id !== job.current) return
          archive.file(uniqueArchiveName(item.name, used), item.blob)
          setBusy(text.wait + ' ' + (i + 1) + ' / ' + selected.length)
        }
        file = { name: 'nanoimage-avatars.zip', blob: await archive.generateAsync({ type: 'blob' }) }
      } else file = await render(current, options)
      if (id !== job.current) return
      const url = URL.createObjectURL(file.blob)
      setResult({ url, name: file.name, zip: all })
      trackToolProcessComplete(slug, performance.now() - start, selected.reduce((sum, p) => sum + p.file.size, 0) / 1024,
        file.blob.size / 1024, (circle ? 'circle-' : 'square-') + size)
      const link = document.createElement('a')
      link.href = url
      link.download = file.name
      document.body.append(link)
      link.click()
      link.remove()
      trackToolDownload(slug, all ? 'zip' : 'png', all)
    } catch {
      if (id === job.current) setError(text.fail)
    } finally {
      if (id === job.current) setBusy('')
    }
  }

  const upload = <label className={s.upload}>
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3M12 15V3m-5 5 5-5 5 5" />
    </svg>
    {current ? text.add : text.upload}
    <input type="file" multiple accept="image/png,image/jpeg,image/webp" onChange={event => {
      const files = Array.from(event.target.files ?? [])
      event.currentTarget.value = ''
      if (files.length) void add(files)
    }} />
  </label>
  return <div className={s.root} data-drag={drag} aria-busy={!!busy}
    onDragOver={e => { e.preventDefault(); if (!busy) setDrag(true) }}
    onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDrag(false) }}
    onDrop={e => {
      e.preventDefault()
      setDrag(false)
      if (!busy) void add(Array.from(e.dataTransfer.files))
    }}>
    <div inert={!!busy}>
      {!current ? (
        <div className={s.empty}>
          <div className={s.dropzone}>
            <strong>{text.drop}</strong>
            <span>JPG · PNG · WebP</span>
            {upload}
          </div>
          <button type="button" className={s.sample} onClick={() => void add([], 'sample')}>
            <span><img src={sample} alt="" width="150" height="150" draggable={false} /></span>
            <strong>{text.sample} <span aria-hidden="true">→</span></strong>
          </button>
        </div>
      ) : (
        <>
          <div className={s.header}>
            {upload}
            <span className={s.name} title={current.file.name}>{current.file.name}</span>
            <span>{current.width} × {current.height}</span>
            <span>{index + 1} / {photos.length}</span>
            <button type="button" className={s.plain} onClick={() => { invalidate(); setPhotos([]); setIndex(0) }}>{text.clear}</button>
          </div>
          {photos.length > 1 && <div ref={strip} className={s.strip}>
            {photos.map((photo, i) => <div key={photo.id} className={s.thumb}>
              <button type="button" title={photo.file.name} aria-pressed={index === i} onClick={() => { invalidate(); setIndex(i) }}>
                <img src={photo.thumb} alt={photo.file.name} width="54" height="54" />
              </button>
              <button type="button" aria-label={text.remove + ' ' + photo.file.name} onClick={() => {
                invalidate()
                setPhotos(photos.filter((_, j) => i !== j))
                setIndex(i < index || index === photos.length - 1 ? index - 1 : index)
              }}>×</button>
            </div>)}
          </div>}
          <div className={s.workspace}>
            <PhotoEditor key={current.id} photo={current} options={options} text={text} onChange={rect => {
              invalidate()
              setPhotos(list => list.map((p, i) => i === index ? { ...p, rect } : p))
            }} />
            <div className={s.settings}>
              <div className={s.field}>
                <strong>{text.mode}</strong>
                <div className={s.options}>
                  <button type="button" aria-pressed={circle} onClick={() => { invalidate(); setCircle(true) }}><i className={s.round} />{text.circle}</button>
                  <button type="button" aria-pressed={!circle} onClick={() => { invalidate(); setCircle(false) }}><i className={s.square} />{text.square}</button>
                </div>
                {!circle && <p className={s.hint}>{text.guide}</p>}
              </div>
              <div className={s.field}>
                <strong>{text.size} <span>{size} × {size} px</span></strong>
                <div className={s.options}>
                  {sizes.map(n => <button type="button" key={n} aria-pressed={size === n}
                    onClick={() => { invalidate(); setSize(n) }}>{n}</button>)}
                </div>
              </div>
              <div className={s.field}>
                <strong>{text.bg}</strong>
                <div className={s.row}>
                  <div className={s.options}>
                    <button type="button" aria-pressed={!solid} onClick={() => { invalidate(); setSolid(false) }}>{text.alpha}</button>
                    <button type="button" aria-pressed={solid} onClick={() => { invalidate(); setSolid(true) }}>{text.fill}</button>
                  </div>
                  <input type="color" aria-label={text.bg} value={background}
                    onChange={e => { invalidate(); setSolid(true); setBackground(e.target.value) }} />
                </div>
              </div>
              <div className={s.field}>
                <strong>{text.ring} <span>{borderWidth} px</span></strong>
                <div className={s.row}>
                  <input type="range" min="0" max="24" value={borderWidth} aria-label={text.ring}
                    onChange={e => { invalidate(); setBorderWidth(Number(e.target.value)) }} />
                  <input type="color" value={borderColor} aria-label={text.color}
                    onChange={e => { invalidate(); setBorderColor(e.target.value); if (!borderWidth) setBorderWidth(4) }} />
                </div>
              </div>
              <div className={s.actions}>
                <button type="button" className={s.primary} onClick={() => void download(false)}>{text.save}</button>
                {photos.length > 1 && <button type="button" className={s.secondary} onClick={() => void download(true)}>{text.zip} · ZIP ({photos.length})</button>}
                {result && <a href={result.url} download={result.name} onClick={() => trackToolDownload(slug, result.zip ? 'zip' : 'png', result.zip)}>
                  {text.retry} · {result.zip ? 'ZIP' : 'PNG'}
                </a>}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
    {busy && <div className={s.progress} role="status"><span>{busy}</span></div>}
    {error && <p className={s.error} role="alert">{error}</p>}
  </div>
}
