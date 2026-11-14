'use client'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import JSZip from 'jszip'
import type { Tool } from '@/src/data'
import { useI18n, type LangCode } from '@/src/i18n'
import { Breadcrumbs } from '@/src/shared/breadcrumbs'
import { PostProcessPanel } from '@/src/components/PostProcessPanel'
import { blobToFile } from '@/src/lib/workflow-chain'
import {
  trackBatchDownloadZip,
  trackToolDownload,
  trackToolFileLoaded,
  trackToolProcessComplete,
} from '@/src/lib/analytics'
import '@/src/app-pages/static-tools/static-tools.css'

type PendingUpload = { id: number; files: File[] }

type ConvertedItem = {
  id: string
  originalName: string
  originalSize: number
  outputName: string
  outputBlob: Blob
  outputUrl: string
  width?: number
  height?: number
}

function fmtBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function stripExt(name: string): string {
  return name.replace(/\.[^.]+$/, '') || 'image'
}

function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Canvas encoding failed'))),
      mime,
      quality,
    )
  })
}

async function decodeHeicOrImageToBlob(
  file: File,
  outputMime: 'image/jpeg' | 'image/png',
  qualityPct: number,
): Promise<{ blob: Blob; width?: number; height?: number }> {
  const quality = outputMime === 'image/jpeg' ? Math.min(1, Math.max(0.1, qualityPct / 100)) : undefined

  // Fast path: Safari / WebKit decodes HEIC natively via createImageBitmap in <15ms
  try {
    const bmp = await createImageBitmap(file)
    const canvas = document.createElement('canvas')
    canvas.width = bmp.width
    canvas.height = bmp.height
    const ctx = canvas.getContext('2d')!
    if (outputMime === 'image/jpeg') {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
    ctx.drawImage(bmp, 0, 0)
    const width = bmp.width
    const height = bmp.height
    bmp.close?.()
    const blob = await canvasToBlob(canvas, outputMime, quality)
    return { blob, width, height }
  } catch {
    // Fallback to on-device libheif WASM bundle (Chrome, Edge, Firefox, Windows, Android)
    const { heicTo } = await import('heic-to/next')
    const blob = await heicTo({
      blob: file,
      type: outputMime,
      ...(outputMime === 'image/jpeg' ? { quality } : {}),
    })
    let width: number | undefined
    let height: number | undefined
    try {
      const checkBmp = await createImageBitmap(blob)
      width = checkBmp.width
      height = checkBmp.height
      checkBmp.close?.()
    } catch {
      // ignore dimension probe failure
    }
    return { blob, width, height }
  }
}

async function decodeAvifToBlob(
  file: File,
  outputMime: 'image/png' | 'image/jpeg',
  qualityPct: number,
): Promise<{ blob: Blob; width: number; height: number }> {
  const bmp = await createImageBitmap(file)
  const canvas = document.createElement('canvas')
  canvas.width = bmp.width
  canvas.height = bmp.height
  const ctx = canvas.getContext('2d')!
  if (outputMime === 'image/jpeg') {
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }
  ctx.drawImage(bmp, 0, 0)
  const width = bmp.width
  const height = bmp.height
  bmp.close?.()
  const blob = await canvasToBlob(
    canvas,
    outputMime,
    outputMime === 'image/jpeg' ? Math.min(1, Math.max(0.1, qualityPct / 100)) : undefined,
  )
  return { blob, width, height }
}

type ConverterCopy = {
  badges: [string, string, string, string]
  dropTitle: string
  dropHint: string
  formatLabel: string
  qualityLabel: string
  exifBadge: string
  convertBtn: string
  convertingLabel: string
  downloadOne: string
  downloadZip: string
  clearBtn: string
  addMoreBtn: string
  emptyError: string
}

const HEIC_UI: Record<'en' | 'zh' | 'ko' | 'ru' | 'hi' | 'id', ConverterCopy> = {
  en: {
    badges: ['100% Free', 'Batch up to 50 HEICs', 'No Server Upload', 'GPS & EXIF Stripped'],
    dropTitle: 'Drop iPhone .HEIC / .HEIF photos here or click to select',
    dropHint: 'Supports up to 50 files at once · Decoded 100% locally in your browser via WebAssembly',
    formatLabel: 'Output format',
    qualityLabel: 'JPG quality',
    exifBadge: '✓ Hidden GPS coordinates & camera EXIF metadata are automatically stripped during conversion',
    convertBtn: 'Convert All Now',
    convertingLabel: 'Converting locally',
    downloadOne: 'Download',
    downloadZip: 'Download All (.ZIP)',
    clearBtn: 'Clear All',
    addMoreBtn: '+ Add More HEICs',
    emptyError: 'Could not decode one or more files. Make sure they are valid .heic or .heif photos.',
  },
  zh: {
    badges: ['100% 免费', '支持 50 张批量转码', '零服务器上传', '自动抹除 GPS 定位'],
    dropTitle: '拖入 iPhone .HEIC / .HEIF 照片，或点击选择文件',
    dropHint: '单次最高支持 50 张并发转换 · 浏览器本地 WASM 解码，私密原图绝不离机',
    formatLabel: '导出格式',
    qualityLabel: 'JPG 画质',
    exifBadge: '✓ 转换过程自动剥离隐藏的家庭住址 GPS 经纬度与拍摄设备 EXIF 信息',
    convertBtn: '立即批量转换',
    convertingLabel: '正在本地极速解码',
    downloadOne: '下载',
    downloadZip: '一键打包下载 (.ZIP)',
    clearBtn: '清空列表',
    addMoreBtn: '+ 继续添加 HEIC',
    emptyError: '部分文件解码失败，请确认文件为有效的 .heic 或 .heif 图片。',
  },
  ko: {
    badges: ['100% 무료', '최대 50장 일괄 변환', '서버 업로드 없음', 'GPS·EXIF 자동 삭제'],
    dropTitle: 'iPhone .HEIC / .HEIF 사진을 여기에 드롭하거나 클릭하여 선택',
    dropHint: '한 번에 최대 50장 지원 · 브라우저 내 WebAssembly로 안전하게 로컬 변환',
    formatLabel: '출력 형식',
    qualityLabel: 'JPG 품질',
    exifBadge: '✓ 변환 시 숨겨진 GPS 위치 좌표 및 카메라 EXIF 메타데이터가 자동 제거됩니다',
    convertBtn: '전체 변환 시작',
    convertingLabel: '로컬에서 변환 중',
    downloadOne: '다운로드',
    downloadZip: '전체 ZIP 다운로드',
    clearBtn: '모두 지우기',
    addMoreBtn: '+ HEIC 추가',
    emptyError: '일부 파일을 읽을 수 없습니다. 올바른 .heic 또는 .heif 파일인지 확인하세요.',
  },
  ru: {
    badges: ['100% бесплатно', 'Пакетно до 50 HEIC', 'Без загрузки на сервер', 'Очистка GPS и EXIF'],
    dropTitle: 'Перетащите фото iPhone .HEIC / .HEIF сюда или нажмите для выбора',
    dropHint: 'До 50 файлов за раз · 100% локальное декодирование в браузере через WebAssembly',
    formatLabel: 'Формат вывода',
    qualityLabel: 'Качество JPG',
    exifBadge: '✓ Скрытые GPS-координаты и метаданные EXIF автоматически удаляются при конвертации',
    convertBtn: 'Конвертировать все',
    convertingLabel: 'Локальная конвертация',
    downloadOne: 'Скачать',
    downloadZip: 'Скачать все (.ZIP)',
    clearBtn: 'Очистить',
    addMoreBtn: '+ Добавить HEIC',
    emptyError: 'Не удалось декодировать файл. Убедитесь, что это корректный .heic или .heif снимок.',
  },
  hi: {
    badges: ['100% मुफ़्त', '50 HEIC तक बैच', 'कोई सर्वर अपलोड नहीं', 'GPS और EXIF हटता है'],
    dropTitle: 'iPhone .HEIC / .HEIF फ़ोटो यहाँ छोड़ें या चुनने के लिए क्लिक करें',
    dropHint: 'एक बार में अधिकतम 50 फ़ाइलें · WebAssembly से ब्राउज़र में 100% स्थानीय डिकोडिंग',
    formatLabel: 'आउटपुट फ़ॉर्मेट',
    qualityLabel: 'JPG क्वालिटी',
    exifBadge: '✓ रूपांतरण के दौरान छिपे GPS कोऑर्डिनेट्स और कैमरा EXIF मेटाडेटा स्वतः हट जाते हैं',
    convertBtn: 'अभी सभी कन्वर्ट करें',
    convertingLabel: 'स्थानीय रूप से कन्वर्ट हो रहा है',
    downloadOne: 'डाउनलोड',
    downloadZip: 'सभी डाउनलोड करें (.ZIP)',
    clearBtn: 'सभी हटाएं',
    addMoreBtn: '+ और HEIC जोड़ें',
    emptyError: 'एक या अधिक फ़ाइलें डिकोड नहीं हो सकीं। सुनिश्चित करें कि वे मान्य .heic या .heif फ़ोटो हैं।',
  },
  id: {
    badges: ['100% Gratis', 'Batch hingga 50 HEIC', 'Tanpa Unggah Server', 'GPS & EXIF Dihapus'],
    dropTitle: 'Letakkan foto iPhone .HEIC / .HEIF di sini atau klik untuk memilih',
    dropHint: 'Mendukung hingga 50 file sekaligus · Didekode 100% lokal di browser via WebAssembly',
    formatLabel: 'Format output',
    qualityLabel: 'Kualitas JPG',
    exifBadge: '✓ Koordinat GPS tersembunyi & metadata EXIF kamera otomatis dihapus saat konversi',
    convertBtn: 'Konversi Semua Sekarang',
    convertingLabel: 'Mengonversi secara lokal',
    downloadOne: 'Unduh',
    downloadZip: 'Unduh Semua (.ZIP)',
    clearBtn: 'Bersihkan Semua',
    addMoreBtn: '+ Tambah HEIC Lain',
    emptyError: 'Tidak dapat mendekode satu atau beberapa file. Pastikan file adalah foto .heic atau .heif yang valid.',
  },
}

const AVIF_UI: Record<'en' | 'zh' | 'ko' | 'ru' | 'hi' | 'id', ConverterCopy> = {
  en: {
    badges: ['Lossless PNG Alpha', 'Batch up to 30 Files', 'No Server Upload', 'Instant In-Browser'],
    dropTitle: 'Drop .AVIF images here or click to select',
    dropHint: 'Preserves full RGBA transparency for Figma, Photoshop, Office & legacy apps · Zero upload',
    formatLabel: 'Output format',
    qualityLabel: 'JPG quality',
    exifBadge: '✓ Full 8-bit alpha channel preserved in PNG mode (checkerboard preview below)',
    convertBtn: 'Convert AVIF Now',
    convertingLabel: 'Decoding AVIF locally',
    downloadOne: 'Download',
    downloadZip: 'Download All (.ZIP)',
    clearBtn: 'Clear All',
    addMoreBtn: '+ Add More AVIFs',
    emptyError: 'Your browser could not decode this AVIF file. Please use a modern Chrome, Edge, Firefox, or Safari browser.',
  },
  zh: {
    badges: ['无损保留透明通道', '支持 30 张批量转换', '零服务器上传', '浏览器原生秒转'],
    dropTitle: '拖入网页保存的 .AVIF 图片，或点击选择文件',
    dropHint: '完整保留 Alpha 透明背景，轻松导入 PS、Figma、PPT 与剪映 · 100% 本机处理',
    formatLabel: '导出格式',
    qualityLabel: 'JPG 画质',
    exifBadge: '✓ PNG 模式 100% 无损保留透明图层（下方棋盘格实时预览透明区域）',
    convertBtn: '立即转换 AVIF',
    convertingLabel: '正在本地解码 AVIF',
    downloadOne: '下载',
    downloadZip: '一键打包下载 (.ZIP)',
    clearBtn: '清空列表',
    addMoreBtn: '+ 继续添加 AVIF',
    emptyError: '当前浏览器无法解码该 AVIF 文件，请使用最新版 Chrome、Edge、Firefox 或 Safari。',
  },
  ko: {
    badges: ['무손실 투명 PNG', '최대 30장 일괄 변환', '서버 업로드 없음', '즉시 브라우저 변환'],
    dropTitle: '.AVIF 이미지를 여기에 드롭하거나 클릭하여 선택',
    dropHint: '투명 배경(알파 채널) 완벽 유지 · 포토샵, 피그마, 오피스 호환용 무손실 변환',
    formatLabel: '출력 형식',
    qualityLabel: 'JPG 품질',
    exifBadge: '✓ PNG 모드에서 투명 배경이 무손실로 유지됩니다',
    convertBtn: 'AVIF 변환 시작',
    convertingLabel: '로컬에서 디코딩 중',
    downloadOne: '다운로드',
    downloadZip: '전체 ZIP 다운로드',
    clearBtn: '모두 지우기',
    addMoreBtn: '+ AVIF 추가',
    emptyError: '이 AVIF 파일을 디코딩할 수 없습니다. 최신 브라우저를 사용해 주세요.',
  },
  ru: {
    badges: ['PNG без потерь + Альфа', 'До 30 файлов сразу', 'Без загрузки на сервер', 'Мгновенно в браузере'],
    dropTitle: 'Перетащите файлы .AVIF сюда или нажмите для выбора',
    dropHint: 'Полное сохранение прозрачности для Photoshop, Figma и Office · 100% локально',
    formatLabel: 'Формат вывода',
    qualityLabel: 'Качество JPG',
    exifBadge: '✓ В режиме PNG полностью сохраняется альфа-канал прозрачности',
    convertBtn: 'Конвертировать AVIF',
    convertingLabel: 'Декодирование AVIF',
    downloadOne: 'Скачать',
    downloadZip: 'Скачать все (.ZIP)',
    clearBtn: 'Очистить',
    addMoreBtn: '+ Добавить AVIF',
    emptyError: 'Не удалось декодировать файл AVIF. Используйте актуальную версию Chrome, Edge, Firefox или Safari.',
  },
  hi: {
    badges: ['लॉसलेस PNG अल्फा', '30 फ़ाइलों तक बैच', 'कोई सर्वर अपलोड नहीं', 'ब्राउज़र में तुरंत'],
    dropTitle: '.AVIF इमेज यहाँ छोड़ें या चुनने के लिए क्लिक करें',
    dropHint: 'Figma, Photoshop, Office के लिए पूर्ण RGBA पारदर्शिता सुरक्षित · शून्य अपलोड',
    formatLabel: 'आउटपुट फ़ॉर्मेट',
    qualityLabel: 'JPG क्वालिटी',
    exifBadge: '✓ PNG मोड में पूर्ण 8-बिट अल्फा पारदर्शिता सुरक्षित रहती है',
    convertBtn: 'अभी AVIF कन्वर्ट करें',
    convertingLabel: 'AVIF स्थानीय रूप से डिकोड हो रहा है',
    downloadOne: 'डाउनलोड',
    downloadZip: 'सभी डाउनलोड करें (.ZIP)',
    clearBtn: 'सभी हटाएं',
    addMoreBtn: '+ और AVIF जोड़ें',
    emptyError: 'आपका ब्राउज़र इस AVIF फ़ाइल को डिकोड नहीं कर सका। कृपया आधुनिक Chrome, Edge, Firefox या Safari उपयोग करें।',
  },
  id: {
    badges: ['PNG Alfa Lossless', 'Batch hingga 30 File', 'Tanpa Unggah Server', 'Instan di Browser'],
    dropTitle: 'Letakkan gambar .AVIF di sini atau klik untuk memilih',
    dropHint: 'Menjaga transparansi RGBA penuh untuk Figma, Photoshop & Office · Tanpa unggah',
    formatLabel: 'Format output',
    qualityLabel: 'Kualitas JPG',
    exifBadge: '✓ Saluran alfa 8-bit penuh dipertahankan dalam mode PNG (pratinjau kotak-kotak di bawah)',
    convertBtn: 'Konversi AVIF Sekarang',
    convertingLabel: 'Mendekode AVIF secara lokal',
    downloadOne: 'Unduh',
    downloadZip: 'Unduh Semua (.ZIP)',
    clearBtn: 'Bersihkan Semua',
    addMoreBtn: '+ Tambah AVIF Lain',
    emptyError: 'Browser Anda tidak dapat mendekode file AVIF ini. Gunakan Chrome, Edge, Firefox, atau Safari terbaru.',
  },
}

function resolveLangKey(lang: LangCode): 'en' | 'zh' | 'ko' | 'ru' | 'hi' | 'id' {
  if (lang === 'zh-CN' || lang === 'zh-TW') return 'zh'
  if (lang === 'ko') return 'ko'
  if (lang === 'ru') return 'ru'
  if (lang === 'hi') return 'hi'
  if (lang === 'id') return 'id'
  return 'en'
}

export function BatchFormatConverterTool({
  tool,
  mode,
  breadcrumbLabel,
  navigate,
  pendingUpload,
  onPendingUploadConsumed,
}: {
  tool: Tool
  mode: 'heic' | 'avif'
  breadcrumbLabel: string
  navigate: (to: string) => void
  pendingUpload?: PendingUpload | null
  onPendingUploadConsumed?: () => void
}) {
  const { t, lang } = useI18n()
  const lk = resolveLangKey(lang)
  const ui = mode === 'heic' ? HEIC_UI[lk] : AVIF_UI[lk]
  const maxFiles = mode === 'heic' ? 50 : 30

  const toolsData = t.toolsData as Record<string, { name?: string; description?: string }>
  const heading = lk === 'en' ? tool.title : (toolsData?.[tool.slug]?.name ?? tool.title)
  const subtitle = lk === 'en' ? tool.subtitle : (toolsData?.[tool.slug]?.description ?? tool.subtitle)

  const [outputMime, setOutputMime] = useState<'image/jpeg' | 'image/png'>(
    mode === 'heic' ? 'image/jpeg' : 'image/png',
  )
  const [quality, setQuality] = useState(mode === 'heic' ? 90 : 92)
  const [files, setFiles] = useState<File[]>([])
  const [items, setItems] = useState<ConvertedItem[]>([])
  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null)
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const urlsRef = useRef<string[]>([])
  const filesRef = useRef<File[]>([])
  const runIdRef = useRef(0)

  const revokeAll = useCallback(() => {
    urlsRef.current.forEach((u) => URL.revokeObjectURL(u))
    urlsRef.current = []
  }, [])

  useEffect(() => () => revokeAll(), [revokeAll])

  const runBatchConversion = useCallback(
    async (sourceFiles: File[], targetMime: 'image/jpeg' | 'image/png', q: number) => {
      if (!sourceFiles.length) return
      const t0 = performance.now()
      const runId = ++runIdRef.current
      setBusy(true)
      setError('')
      revokeAll()
      setItems([])
      const capped = sourceFiles.slice(0, maxFiles)
      setProgress({ done: 0, total: capped.length })

      const ext = targetMime === 'image/png' ? 'png' : 'jpg'
      const converted: { idx: number; item: ConvertedItem }[] = []
      let failed = 0
      let cursor = 0
      const concurrency = mode === 'heic' ? 2 : 4

      const worker = async () => {
        while (cursor < capped.length) {
          const idx = cursor++
          const f = capped[idx]
          try {
            const res =
              mode === 'heic'
                ? await decodeHeicOrImageToBlob(f, targetMime, q)
                : await decodeAvifToBlob(f, targetMime, q)
            if (runId !== runIdRef.current) return
            const outUrl = URL.createObjectURL(res.blob)
            urlsRef.current.push(outUrl)
            converted.push({
              idx,
              item: {
                id: `${idx}-${f.name}`,
                originalName: f.name,
                originalSize: f.size,
                outputName: `${stripExt(f.name)}.${ext}`,
                outputBlob: res.blob,
                outputUrl: outUrl,
                width: res.width,
                height: res.height,
              },
            })
          } catch {
            failed++
          } finally {
            if (runId === runIdRef.current) {
              setProgress((prev) => (prev ? { done: prev.done + 1, total: prev.total } : null))
            }
          }
        }
      }

      await Promise.all(Array.from({ length: Math.min(concurrency, capped.length) }, () => worker()))
      if (runId !== runIdRef.current) return
      const sorted = converted.sort((a, b) => a.idx - b.idx).map((c) => c.item)
      setItems(sorted)
      setBusy(false)
      if (sorted.length > 0) {
        const totalInKb = sorted.reduce((acc, it) => acc + it.originalSize, 0) / 1024
        const totalOutKb = sorted.reduce((acc, it) => acc + it.outputBlob.size, 0) / 1024
        trackToolProcessComplete(tool.slug, performance.now() - t0, totalInKb, totalOutKb, ext)
      }
      if (failed > 0 && converted.length === 0) {
        setError(ui.emptyError)
      }
    },
    [maxFiles, mode, revokeAll, tool.slug, ui.emptyError],
  )

  const handleIncomingFiles = useCallback(
    (incoming: FileList | File[], source: 'upload' | 'chain' = 'upload') => {
      const arr = Array.from(incoming)
      if (!arr.length) return
      trackToolFileLoaded(tool.slug, source, arr[0].type || mode, arr[0].size / 1024)
      const merged = [...filesRef.current, ...arr].slice(0, maxFiles)
      filesRef.current = merged
      setFiles(merged)
      void runBatchConversion(merged, outputMime, quality)
    },
    [maxFiles, mode, outputMime, quality, runBatchConversion, tool.slug],
  )

  useEffect(() => {
    if (pendingUpload?.files?.length) {
      const incoming = pendingUpload.files
      onPendingUploadConsumed?.()
      handleIncomingFiles(incoming, 'chain')
    }
  }, [pendingUpload, onPendingUploadConsumed, handleIncomingFiles])

  const handleDownloadZip = async () => {
    if (!items.length) return
    const zip = new JSZip()
    items.forEach((it) => {
      zip.file(it.outputName, it.outputBlob)
    })
    const zipBlob = await zip.generateAsync({ type: 'blob' })
    const totalOrig = items.reduce((acc, it) => acc + it.originalSize, 0)
    const totalOut = items.reduce((acc, it) => acc + it.outputBlob.size, 0)
    const savedPct = totalOrig > 0 ? Math.max(0, Math.round((1 - totalOut / totalOrig) * 100)) : 0
    trackBatchDownloadZip(items.length, savedPct)
    trackToolDownload(tool.slug, 'zip', true)
    const url = URL.createObjectURL(zipBlob)
    const a = document.createElement('a')
    a.href = url
    a.download = `nanoimage-${tool.slug}-${items.length}files.zip`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 3000)
  }

  const handleClear = () => {
    runIdRef.current++
    revokeAll()
    filesRef.current = []
    setFiles([])
    setBusy(false)
    setItems([])
    setProgress(null)
    setError('')
  }

  const acceptAttr =
    mode === 'heic'
      ? '.heic,.heif,image/heic,image/heif,image/*'
      : '.avif,image/avif,image/webp'

  const chainedFiles = useMemo(() => items.map((it) => blobToFile(it.outputBlob, it.outputName)), [items])

  return (
    <div className="wc-wrap">
      <Breadcrumbs current={breadcrumbLabel} categoryId={tool.category} navigate={navigate} />

      <section className="wc-hero">
        <h1>{heading}</h1>
        <p>{subtitle}</p>
        <div className="st-badges">
          {ui.badges.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      </section>

      <div className="wc-grid">
        <div className="wc-card">
          <div
            className={`wc-drop${dragging ? ' drag' : ''}`}
            role="button"
            tabIndex={0}
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                inputRef.current?.click()
              }
            }}
            onDragOver={(e) => {
              e.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragging(false)
              if (e.dataTransfer.files?.length) handleIncomingFiles(e.dataTransfer.files)
            }}
          >
            <strong>{ui.dropTitle}</strong>
            <div className="wc-drop-meta">{ui.dropHint}</div>
            {files.length > 0 && (
              <div className="wc-drop-count">
                {files.length} / {maxFiles}
              </div>
            )}
          </div>

          <input
            ref={inputRef}
            type="file"
            accept={acceptAttr}
            multiple
            hidden
            onChange={(e) => {
              if (e.target.files?.length) handleIncomingFiles(e.target.files)
              e.target.value = ''
            }}
          />

          <p className="privacy-tip" style={{ marginTop: 12 }}>
            {ui.exifBadge}
          </p>

          {busy && progress && (
            <div className="status-panel" style={{ marginTop: 14 }}>
              <div className="progress-bar-wrap">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${Math.round((progress.done / Math.max(1, progress.total)) * 100)}%` }}
                />
              </div>
              <p className="status-label">
                {ui.convertingLabel}… {progress.done} / {progress.total}
              </p>
            </div>
          )}

          {error && (
            <p className="gc-error" style={{ marginTop: 12 }}>
              {error}
            </p>
          )}

          {items.length > 0 && (
            <div style={{ marginTop: 16, display: 'grid', gap: 10 }}>
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid var(--line, #e5e7eb)',
                    background: 'var(--surface, #fff)',
                  }}
                >
                  <img
                    src={item.outputUrl}
                    alt={item.outputName}
                    style={{
                      width: 56,
                      height: 56,
                      objectFit: 'contain',
                      borderRadius: 6,
                      flexShrink: 0,
                      background:
                        outputMime === 'image/png'
                          ? 'repeating-conic-gradient(#e5e7eb 0% 25%, #ffffff 0% 50%) 50% / 12px 12px'
                          : '#f3f4f6',
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 14,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.outputName}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted, #6b7280)', marginTop: 2 }}>
                      {fmtBytes(item.originalSize)} → <strong>{fmtBytes(item.outputBlob.size)}</strong>
                      {item.width && item.height ? ` · ${item.width}×${item.height}px` : ''}
                    </div>
                  </div>
                  <a
                    href={item.outputUrl}
                    download={item.outputName}
                    className="download"
                    style={{ margin: 0, padding: '7px 14px', fontSize: 13, width: 'auto' }}
                    onClick={() => trackToolDownload(tool.slug, outputMime === 'image/png' ? 'png' : 'jpg', false)}
                  >
                    {ui.downloadOne}
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="wc-card wc-actions">
          <label>
            {ui.formatLabel}
            <select
              value={outputMime}
              onChange={(e) => {
                const next = e.target.value as 'image/jpeg' | 'image/png'
                setOutputMime(next)
                if (files.length) void runBatchConversion(files, next, quality)
              }}
            >
              {mode === 'heic' ? (
                <>
                  <option value="image/jpeg">JPG / JPEG (Universal)</option>
                  <option value="image/png">PNG (Lossless)</option>
                </>
              ) : (
                <>
                  <option value="image/png">PNG (Lossless + Transparency)</option>
                  <option value="image/jpeg">JPG / JPEG (Smaller File)</option>
                </>
              )}
            </select>
          </label>

          {outputMime === 'image/jpeg' && (
            <label>
              {ui.qualityLabel} <span>{quality}%</span>
              <input
                type="range"
                min={50}
                max={100}
                step={2}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
              />
            </label>
          )}

          {files.length > 0 && (
            <button
              type="button"
              disabled={busy}
              onClick={() => void runBatchConversion(files, outputMime, quality)}
            >
              {ui.convertBtn} ({files.length})
            </button>
          )}

          {items.length > 1 && (
            <button type="button" className="download" onClick={() => void handleDownloadZip()}>
              {ui.downloadZip} ({items.length})
            </button>
          )}

          {items.length === 1 && (
            <a href={items[0].outputUrl} download={items[0].outputName} className="download">
              {ui.downloadOne} ({items[0].outputName})
            </a>
          )}

          {files.length > 0 && (
            <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
              <button
                type="button"
                style={{ flex: 1, background: 'transparent', color: 'inherit', border: '1px solid var(--line, #d1d5db)' }}
                onClick={() => inputRef.current?.click()}
              >
                {ui.addMoreBtn}
              </button>
              <button
                type="button"
                style={{ background: 'transparent', color: 'inherit', border: '1px solid var(--line, #d1d5db)' }}
                onClick={handleClear}
              >
                {ui.clearBtn}
              </button>
            </div>
          )}
        </div>
      </div>

      {items.length > 0 && (
        <PostProcessPanel
          toolSlug={tool.slug}
          blob={items[0].outputBlob}
          fileName={items[0].outputName}
          files={chainedFiles}
          navigate={navigate}
        />
      )}
    </div>
  )
}
