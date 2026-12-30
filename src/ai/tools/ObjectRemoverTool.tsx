'use client'
import { useState, useRef, useCallback, useEffect } from 'react'
import { useI18n, type LangCode } from '@/src/i18n'
import { PostProcessPanel } from '@/src/components/PostProcessPanel'
import { trackToolDownload, trackToolFileLoaded, trackToolProcessComplete } from '@/src/lib/analytics'
import { DropZone } from '../components/DropZone'
import { BeforeAfterSlider } from '../components/BeforeAfterSlider'
import { exampleMask, removalExamples, type RemovalExample } from '../lib/removalExamples'
import { examplesCopy, RemovalExamples } from './RemovalExamples'
import {
  createMaskCanvas,
  strokeMask,
  strokeMaskLine,
  clearMask,
  rectMask,
  inpaintMasked,
} from '../lib/objectRemover'

type Phase = 'idle' | 'painting' | 'processing' | 'done' | 'error'
type BrushMode = 'paint' | 'box' | 'erase'
type PendingUpload = { id: number; files: File[] }

const BRUSH_SIZES = [8, 18, 32, 50] as const

const COPY: Record<
  LangCode,
  {
    brush: string
    box: string
    erase: string
    undo: string
    clear: string
    hintObject: string
    hintWatermark: string
    runObject: string
    runWatermark: string
    newImg: string
    keepEdit: string
    download: string
    filling: string
    localSub: string
    rightsNote: string
  }
> = {
  en: {
    brush: '🖌 Brush',
    box: '▭ Corner Box',
    erase: '◻ Erase Mask',
    undo: '↩ Undo',
    clear: '🗑 Clear',
    hintObject: 'Paint or drag a box over the object you want to erase (red = selected area · [ / ] adjusts brush)',
    hintWatermark: 'Paint over text/logos or use Corner Box to select camera date stamps (red = selected area)',
    runObject: '🪄 Remove Object',
    runWatermark: '🪄 Remove Watermark',
    newImg: '↩ New image',
    keepEdit: '✏ Touch up more',
    download: '⬇ Download Clean PNG',
    filling: 'Reconstructing background pixels…',
    localSub: '100% on-device in your browser — nothing is uploaded',
    rightsNote: 'Note: Please only remove watermarks, timestamps, or proof marks from photos you own or are authorized to edit.',
  },
  'zh-CN': {
    brush: '🖌 自由涂抹',
    box: '▭ 矩形框选（去角落水印/日期）',
    erase: '◻ 橡皮擦选区',
    undo: '↩ 撤销',
    clear: '🗑 清空选区',
    hintObject: '涂抹或框选需要擦除的路人/杂物（红色为选中区域 · 按 [ / ] 键快捷缩放画笔）',
    hintWatermark: '涂抹文字水印，或切换「矩形框选」一秒框住角落 Logo / 相机日期戳（红色为待清除区域）',
    runObject: '🪄 立即消除物体',
    runWatermark: '🪄 立即去除水印',
    newImg: '↩ 更换图片',
    keepEdit: '✏ 继续局部精修',
    download: '⬇ 下载无水印 PNG',
    filling: '正在本地智能重建背景纹理…',
    localSub: '100% 在浏览器本机内存完成 —— 零服务器上传',
    rightsNote: '合规提示：请仅对您拥有版权或已获授权的照片（如自有相机日期戳、样片预览字样）使用去水印功能。',
  },
  'zh-TW': {
    brush: '🖌 筆刷', box: '▭ 矩形選取', erase: '◻ 擦除選取範圍', undo: '↩ 復原', clear: '🗑 清除選取',
    hintObject: '用筆刷塗抹或框選要移除的物件。紅色代表選取範圍，可按 [ 或 ] 調整筆刷大小。',
    hintWatermark: '塗抹文字或標誌，也可以用矩形框選日期戳記。紅色代表選取範圍。',
    runObject: '移除物件', runWatermark: '移除浮水印', newImg: '更換圖片', keepEdit: '繼續修飾', download: '下載 PNG',
    filling: '正在修補背景…', localSub: '全程在裝置的瀏覽器中處理，圖片不會上傳。',
    rightsNote: '請只移除自己擁有或已獲授權編輯的圖片上的浮水印、日期或樣張標記。',
  },
  ja: {
    brush: '🖌 ブラシ', box: '▭ 矩形選択', erase: '◻ 選択を消す', undo: '↩ 元に戻す', clear: '🗑 選択を解除',
    hintObject: '消したい部分を塗るか、四角で囲んでください。赤い部分が選択範囲です。[ と ] でブラシの大きさを変えられます。',
    hintWatermark: '文字やロゴを塗るか、日付を四角で囲んでください。赤い部分が選択範囲です。',
    runObject: '選択部分を消去', runWatermark: '透かしを消去', newImg: '別の画像を選ぶ', keepEdit: 'さらに修正', download: 'PNGをダウンロード',
    filling: '背景を補完しています…', localSub: 'ブラウザ内で処理します。画像はアップロードされません。',
    rightsNote: '透かしや日付、見本のマークを消す場合は、自分の画像または編集の許可を得た画像のみを使用してください。',
  },
  es: {
    brush: '🖌 Pincel', box: '▭ Rectángulo', erase: '◻ Borrar selección', undo: '↩ Deshacer', clear: '🗑 Quitar selección',
    hintObject: 'Pinta o traza un rectángulo sobre el objeto. La selección se ve en rojo. Ajusta el pincel con [ y ].',
    hintWatermark: 'Pinta el texto o el logotipo, o encuadra la fecha con un rectángulo. La selección se ve en rojo.',
    runObject: 'Borrar objeto', runWatermark: 'Quitar marca de agua', newImg: 'Otra imagen', keepEdit: 'Seguir retocando', download: 'Descargar PNG',
    filling: 'Reconstruyendo el fondo…', localSub: 'El proceso se realiza en tu navegador sin subir la imagen.',
    rightsNote: 'Retira marcas de agua, fechas o marcas de prueba solo de imágenes tuyas o que tengas permiso para editar.',
  },
  fr: {
    brush: '🖌 Pinceau', box: '▭ Rectangle', erase: '◻ Gomme', undo: '↩ Annuler', clear: '🗑 Désélectionner',
    hintObject: 'Peignez sur l’objet ou encadrez-le. La zone sélectionnée apparaît en rouge. Réglez le pinceau avec [ et ].',
    hintWatermark: 'Peignez sur le texte ou le logo, ou encadrez la date. La zone sélectionnée apparaît en rouge.',
    runObject: 'Effacer l’objet', runWatermark: 'Retirer le filigrane', newImg: 'Autre image', keepEdit: 'Continuer la retouche', download: 'Télécharger le PNG',
    filling: 'Reconstitution du fond…', localSub: 'Le traitement se fait dans votre navigateur, sans envoi de l’image.',
    rightsNote: 'Ne retirez les filigranes, dates et marques d’épreuve que sur vos propres photos ou celles que vous pouvez modifier avec autorisation.',
  },
  pt: {
    brush: '🖌 Pincel', box: '▭ Retângulo', erase: '◻ Borracha', undo: '↩ Desfazer', clear: '🗑 Limpar seleção',
    hintObject: 'Pinte ou desenhe um retângulo sobre o objeto. A seleção aparece em vermelho. Use [ e ] para ajustar o pincel.',
    hintWatermark: 'Pinte o texto ou logotipo ou selecione a data com um retângulo. A seleção aparece em vermelho.',
    runObject: 'Remover objeto', runWatermark: 'Remover marca-d’água', newImg: 'Outra imagem', keepEdit: 'Continuar editando', download: 'Baixar PNG',
    filling: 'Reconstruindo o fundo…', localSub: 'Tudo é processado no navegador, sem enviar a imagem.',
    rightsNote: 'Remova marcas-d’água, datas ou marcas de prova apenas de imagens suas ou que tenha autorização para editar.',
  },
  ko: {
    brush: '🖌 브러시 칠하기',
    box: '▭ 사각형 선택 (로고·날짜)',
    erase: '◻ 마스크 지우개',
    undo: '↩ 실행 취소',
    clear: '🗑 초기화',
    hintObject: '지우고 싶은 개체나 인물을 칠하거나 사각형으로 선택하세요 (빨간색 = 선택 영역)',
    hintWatermark: '워터마크 텍스트나 날짜 스탬프를 브러시 또는 사각형 박스로 지정하세요 (빨간색 = 제거 영역)',
    runObject: '🪄 개체 지우기',
    runWatermark: '🪄 워터마크 제거',
    newImg: '↩ 새 이미지',
    keepEdit: '✏ 추가 다듬기',
    download: '⬇ PNG 다운로드',
    filling: '배경 픽셀 자연스럽게 복원 중…',
    localSub: '기기 브라우저에서 100% 로컬 처리 — 서버 업로드 없음',
    rightsNote: '안내: 본인이 소유하거나 편집 권한이 있는 사진의 날짜 스탬프·워터마크 정리 용도로만 사용해 주세요.',
  },
  ru: {
    brush: '🖌 Кисть',
    box: '▭ Рамка (штамп даты / угол)',
    erase: '◻ Ластик маски',
    undo: '↩ Отменить',
    clear: '🗑 Очистить',
    hintObject: 'Закрасьте кистью или выделите рамкой лишний объект (красный = область удаления)',
    hintWatermark: 'Закрасьте водяной знак кистью или выделите угловой штамп даты рамкой (красный = область очистки)',
    runObject: '🪄 Удалить объект',
    runWatermark: '🪄 Удалить водяной знак',
    newImg: '↩ Новое фото',
    keepEdit: '✏ Доработать ещё',
    download: '⬇ Скачать чистый PNG',
    filling: 'Локальное восстановление фона…',
    localSub: '100% локально в браузере — файл не загружается на сервер',
    rightsNote: 'Примечание: удаляйте штампы даты и водяные знаки только с собственных или разрешённых для редактирования изображений.',
  },
  hi: {
    brush: '🖌 ब्रश',
    box: '▭ कॉर्नर बॉक्स',
    erase: '◻ मास्क मिटाएं',
    undo: '↩ पूर्ववत',
    clear: '🗑 साफ़ करें',
    hintObject: 'जिस वस्तु को हटाना है उस पर पेंट करें या बॉक्स खींचें (लाल = चयनित क्षेत्र · [ / ] से ब्रश आकार बदलें)',
    hintWatermark: 'टेक्स्ट/लोगो पर पेंट करें या कैमरा डेट स्टैम्प चुनने के लिए कॉर्नर बॉक्स उपयोग करें',
    runObject: '🪄 वस्तु हटाएं',
    runWatermark: '🪄 वॉटरमार्क हटाएं',
    newImg: '↩ नई इमेज',
    keepEdit: '✏ और सुधारें',
    download: '⬇ साफ़ PNG डाउनलोड करें',
    filling: 'बैकग्राउंड पिक्सेल स्थानीय रूप से भरे जा रहे हैं…',
    localSub: 'आपके ब्राउज़र में 100% ऑन-डिवाइस — कुछ भी अपलोड नहीं होता',
    rightsNote: 'नोट: कृपया केवल उन्हीं फ़ोटो से वॉटरमार्क या डेट स्टैम्प हटाएं जिनके आप स्वामी हैं या जिन्हें एडिट करने के लिए अधिकृत हैं।',
  },
  id: {
    brush: '🖌 Kuas',
    box: '▭ Kotak Sudut',
    erase: '◻ Hapus Masker',
    undo: '↩ Urungkan',
    clear: '🗑 Bersihkan',
    hintObject: 'Sapukan kuas atau seret kotak di atas objek yang ingin dihapus (merah = area terpilih · [ / ] ubah ukuran kuas)',
    hintWatermark: 'Sapukan di atas teks/logo atau gunakan Kotak Sudut untuk memilih cap tanggal kamera',
    runObject: '🪄 Hapus Objek',
    runWatermark: '🪄 Hapus Watermark',
    newImg: '↩ Gambar baru',
    keepEdit: '✏ Perbaiki lagi',
    download: '⬇ Unduh PNG Bersih',
    filling: 'Merekonstruksi piksel latar belakang…',
    localSub: '100% di perangkat dalam browser Anda — tidak ada yang diunggah',
    rightsNote: 'Catatan: Harap hanya hapus watermark, cap tanggal, atau tanda bukti dari foto milik Anda sendiri atau yang Anda miliki izinnya.',
  },
}

const repairError: Partial<Record<LangCode, string>> = {
  en: 'Could not repair the image. Try a smaller image or selection.',
  'zh-CN': '修复失败，请换用较小的图片或缩小选区重试。',
  'zh-TW': '修補失敗，請改用較小的圖片或縮小選取範圍後再試。',
  ja: '修復できませんでした。画像または選択範囲を小さくしてお試しください。',
  es: 'No se pudo retocar la imagen. Prueba con una imagen o selección más pequeña.',
  fr: 'La retouche a échoué. Réduisez la taille de l’image ou de la sélection.',
  pt: 'Não foi possível retocar a imagem. Reduza o tamanho da imagem ou da seleção.',
  ru: 'Не удалось восстановить фон. Уменьшите изображение или область выделения.',
}

export function ObjectRemoverTool({
  variant = 'object',
  toolSlug,
  navigate,
  pendingUpload,
  onPendingUploadConsumed,
}: {
  variant?: 'object' | 'watermark'
  toolSlug?: string
  navigate?: (to: string) => void
  pendingUpload?: PendingUpload | null
  onPendingUploadConsumed?: () => void
} = {}) {
  const { t, lang } = useI18n()
  const ui = COPY[lang]
  const activeSlug = toolSlug ?? (variant === 'watermark' ? 'watermark-remover' : 'object-remover')

  const [phase, setPhase] = useState<Phase>('idle')
  const [error, setError] = useState<'load' | 'repair'>('load')
  const [pct, setPct] = useState(0)
  const [brushMode, setBrushMode] = useState<BrushMode>('paint')
  const [brushSize, setBrushSize] = useState(18)
  const [presetResult, setPresetResult] = useState(false)
  const [sample, setSample] = useState<RemovalExample | null>(null)
  const [loading, setLoading] = useState(false)
  const editor = useRef<HTMLDivElement>(null)
  const loadId = useRef(0)
  const exampleText = examplesCopy[lang]

  const srcCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const displayRef = useRef<HTMLCanvasElement>(null)
  const [beforeCanvas, setBeforeCanvas] = useState<HTMLCanvasElement | null>(null)
  const [afterCanvas, setAfterCanvas] = useState<HTMLCanvasElement | null>(null)
  const [pngUrl, setPngUrl] = useState('')
  const inputBytes = useRef(0)
  const outputName = (base: string) => base + (variant === 'watermark' ? '-no-watermark.png' : '-cleaned.png')
  useEffect(() => () => {
    if (pngUrl) URL.revokeObjectURL(pngUrl)
  }, [pngUrl])
  useEffect(() => () => { ++loadId.current }, [])
  const [srcW, setSrcW] = useState(1)
  const [fileBaseName, setFileBaseName] = useState('image')
  const historyRef = useRef<ImageData[]>([])
  const pointerRef = useRef<{ x: number; y: number } | null>(null)
  const boxStartRef = useRef<{ x: number; y: number } | null>(null)
  const boxCurrentRef = useRef<{ x: number; y: number } | null>(null)
  const paintingRef = useRef(false)

  const renderComposite = useCallback(() => {
    const display = displayRef.current
    const src = srcCanvasRef.current
    const mask = maskCanvasRef.current
    if (!display || !src || !mask) return

    display.width = src.width
    display.height = src.height
    const ctx = display.getContext('2d')!
    ctx.drawImage(src, 0, 0)

    const mData = mask.getContext('2d')!.getImageData(0, 0, mask.width, mask.height)
    const overlayData = new ImageData(mData.width, mData.height)
    for (let i = 0; i < mData.data.length; i += 4) {
      if (mData.data[i + 3] >= 64) {
        overlayData.data[i] = 220
        overlayData.data[i + 1] = 40
        overlayData.data[i + 2] = 40
        overlayData.data[i + 3] = 140
      }
    }
    const tmp = document.createElement('canvas')
    tmp.width = mData.width
    tmp.height = mData.height
    tmp.getContext('2d')!.putImageData(overlayData, 0, 0)
    ctx.drawImage(tmp, 0, 0)

    // Live preview rectangle when dragging in Corner Box mode
    if (boxStartRef.current && boxCurrentRef.current) {
      const a = boxStartRef.current
      const b = boxCurrentRef.current
      const left = Math.min(a.x, b.x)
      const top = Math.min(a.y, b.y)
      const w = Math.abs(b.x - a.x)
      const h = Math.abs(b.y - a.y)
      ctx.save()
      ctx.fillStyle = 'rgba(220, 40, 40, 0.35)'
      ctx.strokeStyle = 'rgba(220, 40, 40, 0.95)'
      ctx.lineWidth = Math.max(2, Math.round(src.width / 350))
      ctx.setLineDash([8, 5])
      ctx.fillRect(left, top, w, h)
      ctx.strokeRect(left, top, w, h)
      ctx.restore()
    }
  }, [])

  const loadImage = useCallback(
    async (input: File | RemovalExample, source: 'upload' | 'chain' | 'sample' = 'upload') => {
      const request = ++loadId.current
      setLoading(true)
      try {
        const example = 'url' in input ? input : null
        let file: File
        if ('url' in input) {
          const response = await fetch(input.url)
          if (!response.ok) throw new Error('Sample unavailable')
          file = new File([await response.blob()], input.id + '.webp', { type: 'image/webp' })
        } else file = input
        const bitmap = await createImageBitmap(file)
        if (loadId.current !== request) {
          bitmap.close()
          return false
        }
        const W = bitmap.width
        const H = bitmap.height

        const src = document.createElement('canvas')
        src.width = W
        src.height = H
        src.getContext('2d')!.drawImage(bitmap, 0, 0)
        bitmap.close()
        srcCanvasRef.current = src

        const mask = createMaskCanvas(W, H)
        if (example) {
          mask.getContext('2d')!.putImageData(new ImageData(exampleMask(example, W, H), W, H), 0, 0)
          setBrushSize(8)
        }
        setSample(example)
        setBrushMode('paint')
        maskCanvasRef.current = mask

        const before = document.createElement('canvas')
        before.width = W
        before.height = H
        before.getContext('2d')!.drawImage(src, 0, 0)
        inputBytes.current = file.size
        setPngUrl('')
        setBeforeCanvas(before)
        setSrcW(W)
        setFileBaseName(file.name.replace(/\.[^.]+$/, '') || 'image')

        historyRef.current = []
        trackToolFileLoaded(activeSlug, source, file.type, file.size / 1024)
        if (!example) setPhase('painting')
        return true
      } catch {
        if (loadId.current === request) {
          setError('load')
          setPhase('error')
        }
        return false
      } finally {
        if (loadId.current === request) setLoading(false)
      }
    },
    [activeSlug],
  )

  useEffect(() => {
    if (pendingUpload?.files?.[0]) {
      const f = pendingUpload.files[0]
      onPendingUploadConsumed?.()
      void loadImage(f, 'chain')
    }
  }, [pendingUpload, onPendingUploadConsumed, loadImage])

  useEffect(() => {
    if (phase === 'painting') renderComposite()
  }, [phase, renderComposite])

  // Keyboard shortcuts [ and ] to step brush sizes quickly
  useEffect(() => {
    if (phase !== 'painting') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '[' || e.key === ']') {
        setBrushSize((prev) => {
          const idx = BRUSH_SIZES.indexOf(prev as (typeof BRUSH_SIZES)[number])
          const cur = idx === -1 ? 1 : idx
          const next = e.key === '[' ? Math.max(0, cur - 1) : Math.min(BRUSH_SIZES.length - 1, cur + 1)
          return BRUSH_SIZES[next]
        })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase])

  function canvasCoords(e: React.PointerEvent): { x: number; y: number } {
    const canvas = displayRef.current!
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY }
  }

  function onPointerDown(e: React.PointerEvent) {
    if (phase !== 'painting') return
    paintingRef.current = true
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    const mask = maskCanvasRef.current!
    historyRef.current.push(mask.getContext('2d')!.getImageData(0, 0, mask.width, mask.height))
    if (historyRef.current.length > 30) historyRef.current.shift()

    const pt = canvasCoords(e)
    if (brushMode === 'box') {
      boxStartRef.current = pt
      boxCurrentRef.current = pt
      renderComposite()
      return
    }
    pointerRef.current = pt
    strokeMask(mask, pt.x, pt.y, brushSize, brushMode)
    renderComposite()
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!paintingRef.current || phase !== 'painting') return
    const pt = canvasCoords(e)
    if (brushMode === 'box') {
      boxCurrentRef.current = pt
      renderComposite()
      return
    }
    const prev = pointerRef.current ?? pt
    strokeMaskLine(maskCanvasRef.current!, prev.x, prev.y, pt.x, pt.y, brushSize, brushMode)
    pointerRef.current = pt
    renderComposite()
  }

  function onPointerUp(e: React.PointerEvent) {
    if (!paintingRef.current) return
    paintingRef.current = false
    ;(e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId)
    if (brushMode === 'box' && boxStartRef.current && boxCurrentRef.current && maskCanvasRef.current) {
      rectMask(
        maskCanvasRef.current,
        boxStartRef.current.x,
        boxStartRef.current.y,
        boxCurrentRef.current.x,
        boxCurrentRef.current.y,
        'paint',
      )
      boxStartRef.current = null
      boxCurrentRef.current = null
      renderComposite()
      return
    }
    pointerRef.current = null
  }

  function undo() {
    const snap = historyRef.current.pop()
    if (!snap || !maskCanvasRef.current) return
    maskCanvasRef.current.getContext('2d')!.putImageData(snap, 0, 0)
    renderComposite()
  }

  function clear() {
    if (!maskCanvasRef.current) return
    historyRef.current.push(
      maskCanvasRef.current.getContext('2d')!.getImageData(0, 0, maskCanvasRef.current.width, maskCanvasRef.current.height),
    )
    clearMask(maskCanvasRef.current)
    renderComposite()
  }

  async function runInpaint(preset: string = brushMode) {
    const src = srcCanvasRef.current
    const mask = maskCanvasRef.current
    if (!src || !mask) return

    const request = loadId.current
    const t0 = performance.now()
    setPhase('processing')
    setPngUrl('')
    setPct(0)
    try {
      const result = await inpaintMasked(src, mask, (p) => { if (request === loadId.current) setPct(p.pct) })
      if (request !== loadId.current) return
      // Encode before enabling the link so a native click can save the PNG.
      const png = await new Promise<Blob | null>(resolve => result.toBlob(resolve, 'image/png'))
      if (request !== loadId.current) return
      if (!png) throw new Error('PNG export failed')
      setPngUrl(URL.createObjectURL(png))
      setPresetResult(preset.startsWith('sample-'))
      setAfterCanvas(result)
      setPhase('done')
      trackToolProcessComplete(activeSlug, performance.now() - t0, inputBytes.current / 1024, png.size / 1024, preset)
    } catch {
      if (request !== loadId.current) return
      setError('repair')
      setPhase('error')
    }
  }

  async function tryExample(example: RemovalExample) {
    if (!await loadImage(example, 'sample')) return
    editor.current?.scrollIntoView({ block: 'start' })
    await runInpaint('sample-' + example.id)
  }

  function keepEditing() {
    if (!afterCanvas) return
    const src = srcCanvasRef.current!
    src.getContext('2d')!.drawImage(afterCanvas, 0, 0)
    clearMask(maskCanvasRef.current!)
    setSample(null)
    historyRef.current = []
    setPhase('painting')
    renderComposite()
  }

  function reset() {
    loadId.current++
    setLoading(false)
    setSample(null)
    setPhase('idle')
    setPct(0)
    srcCanvasRef.current = null
    maskCanvasRef.current = null
    setBeforeCanvas(null)
    setPngUrl('')
    setAfterCanvas(null)
    historyRef.current = []
  }

  const maxW = 760
  const dW = Math.min(maxW, srcW)

  return (
    <div ref={editor} className={variant === 'object' ? 'tool-wrap object-removal-tool' : 'tool-wrap'}>
      {phase === 'idle' && (
        <>
          <DropZone
            disabled={loading}
            accept="image/jpeg,image/png,image/webp"
            onFiles={(files) => {
              if (files[0]) void loadImage(files[0])
            }}
          />
          {variant === 'object' && (
            <RemovalExamples lang={lang} busy={loading} onTry={tryExample} />
          )}
          {variant === 'watermark' && (
            <p className="privacy-tip" style={{ marginTop: 10 }}>
              {ui.rightsNote}
            </p>
          )}
        </>
      )}

      {phase === 'painting' && (
        <>
          <div className="controls-bar">
            <div className="pill-group" role="group" aria-label={t.tool.select}>
              <button
                className={`pill${brushMode === 'paint' ? ' active' : ''}`}
                onClick={() => setBrushMode('paint')}
              >
                {ui.brush}
              </button>
              <button
                className={`pill${brushMode === 'box' ? ' active' : ''}`}
                onClick={() => setBrushMode('box')}
              >
                {variant === 'object' && lang.startsWith('zh') ? (lang === 'zh-TW' ? '矩形選取' : '矩形框选') : ui.box}
              </button>
              <button
                className={`pill${brushMode === 'erase' ? ' active' : ''}`}
                onClick={() => setBrushMode('erase')}
              >
                {ui.erase}
              </button>
            </div>
            {brushMode !== 'box' && (
              <div className="pill-group" role="group" aria-label={t.tool.brushSize}>
                {BRUSH_SIZES.map((s) => (
                  <button
                    key={s}
                    className={`pill${brushSize === s ? ' active' : ''}`}
                    onClick={() => setBrushSize(s)}
                    title={`${s}px`}
                  >
                    {s === 8 ? 'S' : s === 18 ? 'M' : s === 32 ? 'L' : 'XL'}
                  </button>
                ))}
              </div>
            )}
            <div className="pill-group">
              <button className="pill" onClick={undo} title={t.tool.undo}>
                {ui.undo}
              </button>
              <button className="pill" onClick={clear} title={ui.clear}>
                {ui.clear}
              </button>
            </div>
          </div>

          <p className="tool-hint">{variant === 'watermark' ? ui.hintWatermark : ui.hintObject}</p>

          <canvas
            ref={displayRef}
            style={{
              width: dW,
              height: 'auto',
              display: 'block',
              cursor: brushMode === 'erase' ? 'cell' : 'crosshair',
              borderRadius: 12,
              border: '1.5px solid var(--line)',
              touchAction: 'none',
              maxWidth: '100%',
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          />

          <div className="action-row" style={{ marginTop: 16 }}>
            <button className="btn btn-primary" onClick={() => void runInpaint()}>
              {variant === 'watermark' ? ui.runWatermark : ui.runObject}
            </button>
            <button className="btn" onClick={reset}>
              {ui.newImg}
            </button>
          </div>
        </>
      )}

      {phase === 'processing' && (
        <div className="status-panel">
          <div className="progress-bar-wrap">
            <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
          </div>
          <p className="status-label">
            {ui.filling} {pct}%
          </p>
          <p className="status-sub">{ui.localSub}</p>
        </div>
      )}

      {phase === 'error' && (
        <div className="error-panel">
          <p>{error === 'load' ? t.tool.errorNotImage : (repairError[lang] ?? repairError.en)}</p>
          <button className="btn" onClick={reset}>
            {ui.newImg}
          </button>
        </div>
      )}

      {phase === 'done' && beforeCanvas && afterCanvas && pngUrl && (
        <div className="result-wrap">
          {sample && presetResult && <p className="object-removal-caption">{exampleText.tips[removalExamples.indexOf(sample)]}</p>}
          <BeforeAfterSlider
            beforeCanvas={beforeCanvas}
            afterCanvas={afterCanvas}
            beforeLabel={exampleText.labels[0]}
            afterLabel={exampleText.labels[2]}
          />
          <div className="action-row">
            <a className="btn btn-primary" href={pngUrl} download={outputName(fileBaseName)}
              onClick={() => trackToolDownload(activeSlug, 'png', false)}>
              {variant === 'object' && lang === 'zh-CN' ? '下载 PNG' : variant === 'object' && lang === 'zh-TW' ? '下載 PNG' : ui.download}
            </a>
            {sample && <button className="btn btn-secondary" onClick={() => setPhase('painting')}>{exampleText.adjust}</button>}
            <button className="btn" onClick={keepEditing}>
              {ui.keepEdit}
            </button>
            <button className="btn" onClick={reset}>
              {ui.newImg}
            </button>
          </div>
          <PostProcessPanel
            toolSlug={activeSlug}
            canvas={afterCanvas}
            fileName={outputName(fileBaseName)}
            navigate={navigate}
          />
        </div>
      )}
    </div>
  )
}
