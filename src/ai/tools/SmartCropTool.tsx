'use client'
import {
  useState, useRef, useCallback, useEffect, type PointerEvent as ReactPointerEvent,
} from 'react'
import { useI18n, type LangCode } from '@/src/i18n'
import { DropZone } from '../components/DropZone'
import { ModelLoader } from '../components/ModelLoader'
import { useCapability } from '../components/CapabilityBanner'
import {
  ASPECT_RATIOS, findBestCrop, drawCropOverlay, exportCrop,
  type CropBox, type AspectRatio,
} from '../lib/smartCrop'
import { blurBackground, type BlurPhase } from '../lib/portraitBlur'

// ── Shared upload state ───────────────────────────────────────────────────────

type Tab = 'crop' | 'blur'

const SC_COPY: Record<'en' | 'zh' | 'ko' | 'ru' | 'hi' | 'id', {
  tabCrop: string
  tabBlur: string
  changeImg: string
  verifyLead: string
  verifyBody: string
  targetRatio: string
  dragHint: string
  autoDetect: string
  downloadCrop: string
  yourImg: string
  blurNoteLead: string
  blurNoteBody: string
  blurStrength: string
  subtle: string
  heavy: string
  processing: string
  applyBlur: string
  tryAgain: string
  after: string
  before: string
  downloadPng: string
  reapply: string
}> = {
  en: {
    tabCrop: '✂️ Smart Crop',
    tabBlur: '🌫️ Portrait Blur',
    changeImg: '← Change image',
    verifyLead: '🔒 Verify it yourself:',
    verifyBody: 'Open DevTools → Network → use the tool. You’ll see zero image upload requests. Smart Crop uses no network at all; Portrait Blur only downloads the 3 MB model once.',
    targetRatio: 'Target ratio',
    dragHint: 'Drag the box to reposition · drag corners to resize · maintains aspect ratio',
    autoDetect: '✨ Auto-detect subject',
    downloadCrop: '⬇ Download crop',
    yourImg: 'Your image',
    blurNoteLead: 'First run:',
    blurNoteBody: 'downloads the MediaPipe selfie segmentation model (~3 MB) and caches it for offline use. Subsequent runs are instant.',
    blurStrength: 'Blur strength',
    subtle: 'Subtle',
    heavy: 'Heavy',
    processing: '⏳ Processing…',
    applyBlur: '🌫️ Apply blur',
    tryAgain: 'Try again',
    after: 'After',
    before: 'Before',
    downloadPng: '⬇ Download PNG',
    reapply: 'Adjust & reapply',
  },
  zh: {
    tabCrop: '✂️ 智能裁剪',
    tabBlur: '🌫️ 人像背景虚化',
    changeImg: '← 更换图片',
    verifyLead: '🔒 亲自验证隐私：',
    verifyBody: '打开 DevTools → Network，使用过程中没有任何图片上传请求。智能裁剪完全离线，人像虚化仅首次下载约 3 MB 模型。',
    targetRatio: '目标比例',
    dragHint: '拖动选框移动位置 · 拖动四角调整大小 · 保持宽高比',
    autoDetect: '✨ 自动识别主体',
    downloadCrop: '⬇ 下载裁剪结果',
    yourImg: '当前图片',
    blurNoteLead: '首次使用：',
    blurNoteBody: '将下载约 3 MB 的 MediaPipe 人像分割模型并缓存在本地，后续使用即时响应。',
    blurStrength: '虚化强度',
    subtle: '柔和',
    heavy: '强烈',
    processing: '⏳ 处理中…',
    applyBlur: '🌫️ 应用背景虚化',
    tryAgain: '重试',
    after: '处理后',
    before: '原图',
    downloadPng: '⬇ 下载 PNG',
    reapply: '重新调整',
  },
  ko: {
    tabCrop: '✂️ 스마트 자르기',
    tabBlur: '🌫️ 인물 배경 흐림',
    changeImg: '← 이미지 변경',
    verifyLead: '🔒 직접 확인하세요:',
    verifyBody: 'DevTools → Network에서 이미지 업로드 요청이 전혀 없음을 확인할 수 있습니다.',
    targetRatio: '목표 비율',
    dragHint: '상자를 드래그해 이동 · 모서리를 드래그해 크기 조정 · 비율 유지',
    autoDetect: '✨ 피사체 자동 감지',
    downloadCrop: '⬇ 자르기 결과 다운로드',
    yourImg: '내 이미지',
    blurNoteLead: '첫 실행:',
    blurNoteBody: 'MediaPipe 인물 분할 모델(~3 MB)을 한 번 다운로드하여 오프라인용으로 캐시합니다.',
    blurStrength: '흐림 강도',
    subtle: '약하게',
    heavy: '강하게',
    processing: '⏳ 처리 중…',
    applyBlur: '🌫️ 배경 흐림 적용',
    tryAgain: '다시 시도',
    after: '적용 후',
    before: '원본',
    downloadPng: '⬇ PNG 다운로드',
    reapply: '다시 조정',
  },
  ru: {
    tabCrop: '✂️ Умная обрезка',
    tabBlur: '🌫️ Размытие фона портрета',
    changeImg: '← Другое фото',
    verifyLead: '🔒 Проверьте сами:',
    verifyBody: 'Откройте DevTools → Network: никаких запросов на отправку фото на сервер нет.',
    targetRatio: 'Соотношение сторон',
    dragHint: 'Перетаскивайте рамку · тяните углы для масштаба · пропорции сохраняются',
    autoDetect: '✨ Найти объект автоматически',
    downloadCrop: '⬇ Скачать фрагмент',
    yourImg: 'Ваше фото',
    blurNoteLead: 'Первый запуск:',
    blurNoteBody: 'загружается модель сегментации (~3 МБ) и кэшируется для дальнейшей работы офлайн.',
    blurStrength: 'Сила размытия',
    subtle: 'Мягкое',
    heavy: 'Сильное',
    processing: '⏳ Обработка…',
    applyBlur: '🌫️ Применить размытие',
    tryAgain: 'Повторить',
    after: 'После',
    before: 'До',
    downloadPng: '⬇ Скачать PNG',
    reapply: 'Изменить',
  },
  hi: {
    tabCrop: '✂️ स्मार्ट क्रॉप',
    tabBlur: '🌫️ पोर्ट्रेट ब्लर',
    changeImg: '← इमेज बदलें',
    verifyLead: '🔒 खुद जांचें:',
    verifyBody: 'DevTools → Network खोलें — आपको शून्य इमेज अपलोड अनुरोध दिखेंगे। स्मार्ट क्रॉप बिना नेटवर्क चलता है; पोर्ट्रेट ब्लर केवल पहली बार 3 MB मॉडल कैश करता है।',
    targetRatio: 'लक्ष्य अनुपात',
    dragHint: 'जगह बदलने के लिए बॉक्स खींचें · आकार बदलने के लिए कोने खींचें · अनुपात बना रहता है',
    autoDetect: '✨ विषय स्वतः पहचानें',
    downloadCrop: '⬇ क्रॉप डाउनलोड करें',
    yourImg: 'आपकी इमेज',
    blurNoteLead: 'पहली बार:',
    blurNoteBody: 'MediaPipe सेल्फ़ी सेगमेंटेशन मॉडल (~3 MB) डाउनलोड होकर ऑफ़लाइन उपयोग के लिए कैश हो जाता है।',
    blurStrength: 'ब्लर तीव्रता',
    subtle: 'हल्का',
    heavy: 'गहरा',
    processing: '⏳ प्रोसेस हो रहा है…',
    applyBlur: '🌫️ ब्लर लागू करें',
    tryAgain: 'फिर प्रयास करें',
    after: 'बाद में',
    before: 'पहले',
    downloadPng: '⬇ PNG डाउनलोड करें',
    reapply: 'बदलें और पुनः लागू करें',
  },
  id: {
    tabCrop: '✂️ Potong Cerdas',
    tabBlur: '🌫️ Blur Potret',
    changeImg: '← Ganti gambar',
    verifyLead: '🔒 Verifikasi sendiri:',
    verifyBody: 'Buka DevTools → Network — Anda akan melihat nol permintaan unggah gambar. Potong Cerdas berjalan tanpa jaringan; Blur Potret hanya mengunduh model 3 MB sekali saja.',
    targetRatio: 'Rasio target',
    dragHint: 'Seret kotak untuk memindahkan · seret sudut untuk mengubah ukuran · rasio terjaga',
    autoDetect: '✨ Deteksi subjek otomatis',
    downloadCrop: '⬇ Unduh hasil potong',
    yourImg: 'Gambar Anda',
    blurNoteLead: 'Pemakaian pertama:',
    blurNoteBody: 'mengunduh model segmentasi MediaPipe (~3 MB) sekali dan menyimpannya di cache untuk pemakaian berikutnya.',
    blurStrength: 'Kekuatan blur',
    subtle: 'Halus',
    heavy: 'Kuat',
    processing: '⏳ Memproses…',
    applyBlur: '🌫️ Terapkan blur',
    tryAgain: 'Coba lagi',
    after: 'Sesudah',
    before: 'Sebelum',
    downloadPng: '⬇ Unduh PNG',
    reapply: 'Atur ulang & terapkan',
  },
}

function resolveScLang(lang: LangCode): keyof typeof SC_COPY {
  if (lang === 'zh-CN' || lang === 'zh-TW') return 'zh'
  if (lang === 'ko' || lang === 'ru' || lang === 'hi' || lang === 'id') return lang
  return 'en'
}

export function SmartCropTool() {
  const { lang } = useI18n()
  const copy = SC_COPY[resolveScLang(lang)]
  const cap = useCapability()
  const [bitmap, setBitmap] = useState<ImageBitmap | null>(null)
  const [fileName, setFileName] = useState('image')
  const [tab, setTab] = useState<Tab>('crop')

  async function handleFiles(files: File[]) {
    const f = files[0]
    if (!f) return
    const bmp = await createImageBitmap(f)
    setBitmap(bmp)
    setFileName(f.name.replace(/\.[^.]+$/, ''))
  }

  return (
    <div>
      {/* Upload zone — always visible until image loaded */}
      {!bitmap && (
        <DropZone onFiles={handleFiles} />
      )}

      {/* Tab bar — only after upload */}
      {bitmap && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '.75rem' }}>
            <div className="tab-bar">
              <button className={`tab-btn${tab === 'crop' ? ' active' : ''}`} onClick={() => setTab('crop')}>
                {copy.tabCrop}
              </button>
              <button className={`tab-btn${tab === 'blur' ? ' active' : ''}`} onClick={() => setTab('blur')}>
                {copy.tabBlur}
              </button>
            </div>
            <button
              className="btn btn-secondary"
              style={{ fontSize: '13px', padding: '7px 14px' }}
              onClick={() => setBitmap(null)}
            >
              {copy.changeImg}
            </button>
          </div>

          {tab === 'crop' && (
            <CropPanel bitmap={bitmap} fileName={fileName} copy={copy} />
          )}
          {tab === 'blur' && (
            <BlurPanel bitmap={bitmap} fileName={fileName} preferGpu={cap?.tier === 'webgpu'} copy={copy} />
          )}
        </>
      )}

      {/* Verifiable privacy tip */}
      <div
        style={{
          marginTop: '1.5rem',
          background: '#f0fdf4',
          border: '1.5px solid #bbf7d0',
          borderRadius: '12px',
          padding: '1rem 1.25rem',
          fontSize: '13px',
          lineHeight: 1.7,
          color: '#166534',
        }}
      >
        <strong>{copy.verifyLead}</strong> {copy.verifyBody}
      </div>
    </div>
  )
}

// ── Smart Crop Panel ──────────────────────────────────────────────────────────

const MAX_DISPLAY = 780 // px wide limit for canvas display

function CropPanel({ bitmap, fileName, copy }: { bitmap: ImageBitmap; fileName: string; copy: (typeof SC_COPY)['en'] }) {
  const [ratio, setRatio] = useState<AspectRatio>(ASPECT_RATIOS[0])
  const [cropBox, setCropBox] = useState<CropBox | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Scale factor: image → display canvas
  const scale = Math.min(MAX_DISPLAY / bitmap.width, 1)
  const dW = Math.round(bitmap.width * scale)
  const dH = Math.round(bitmap.height * scale)

  // Convert crop box (image px) → display px
  function toDisplay(b: CropBox): CropBox {
    return { x: b.x * scale, y: b.y * scale, w: b.w * scale, h: b.h * scale }
  }
  // Convert display px → image px
  function toImage(b: CropBox): CropBox {
    return {
      x: Math.round(b.x / scale), y: Math.round(b.y / scale),
      w: Math.round(b.w / scale), h: Math.round(b.h / scale),
    }
  }

  // Draw image + overlay whenever cropBox changes
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width = dW
    canvas.height = dH
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(bitmap, 0, 0, dW, dH)
    if (cropBox) drawCropOverlay(ctx, dW, dH, toDisplay(cropBox))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bitmap, cropBox, dW, dH])

  // Auto-detect on first render and when ratio changes
  useEffect(() => {
    const box = findBestCrop(bitmap, ratio)
    setCropBox(box)
  }, [bitmap, ratio])

  // ── Drag interaction ─────────────────────────────────────────────────────
  const dragState = useRef<{
    startX: number; startY: number
    origBox: CropBox // in display px
    mode: 'move' | 'tl' | 'tr' | 'bl' | 'br'
  } | null>(null)

  function getPointerPos(e: ReactPointerEvent<HTMLCanvasElement>) {
    const rect = canvasRef.current!.getBoundingClientRect()
    return {
      x: (e.clientX - rect.left) * (dW / rect.width),
      y: (e.clientY - rect.top) * (dH / rect.height),
    }
  }

  function hitTest(px: number, py: number, box: CropBox) {
    const hs = 14
    const corners: [string, number, number][] = [
      ['tl', box.x, box.y],
      ['tr', box.x + box.w, box.y],
      ['bl', box.x, box.y + box.h],
      ['br', box.x + box.w, box.y + box.h],
    ]
    for (const [name, cx, cy] of corners) {
      if (Math.abs(px - cx) < hs && Math.abs(py - cy) < hs) return name
    }
    if (px >= box.x && px <= box.x + box.w && py >= box.y && py <= box.y + box.h)
      return 'move'
    return null
  }

  function onPointerDown(e: ReactPointerEvent<HTMLCanvasElement>) {
    if (!cropBox) return
    const { x, y } = getPointerPos(e)
    const db = toDisplay(cropBox)
    const mode = hitTest(x, y, db)
    if (!mode) return
    e.currentTarget.setPointerCapture(e.pointerId)
    dragState.current = { startX: x, startY: y, origBox: db, mode: mode as never }
  }

  function onPointerMove(e: ReactPointerEvent<HTMLCanvasElement>) {
    const ds = dragState.current
    if (!ds || !cropBox) return
    const { x, y } = getPointerPos(e)
    const dx = x - ds.startX
    const dy = y - ds.startY
    const ob = ds.origBox
    const nb = { ...ob }

    if (ds.mode === 'move') {
      nb.x = Math.max(0, Math.min(dW - ob.w, ob.x + dx))
      nb.y = Math.max(0, Math.min(dH - ob.h, ob.y + dy))
    } else {
      // Resize — maintain aspect ratio by moving the appropriate corner
      const ar = ob.w / ob.h
      if (ds.mode === 'br') {
        const nw = Math.max(40, Math.min(dW - ob.x, ob.w + dx))
        nb.w = nw; nb.h = nw / ar
      } else if (ds.mode === 'tr') {
        const nw = Math.max(40, Math.min(dW - ob.x, ob.w + dx))
        nb.w = nw; nb.h = nw / ar
        nb.y = ob.y + ob.h - nb.h
      } else if (ds.mode === 'bl') {
        const nw = Math.max(40, Math.min(ob.x + ob.w, ob.w - dx))
        nb.w = nw; nb.h = nw / ar
        nb.x = ob.x + ob.w - nw
      } else if (ds.mode === 'tl') {
        const nw = Math.max(40, Math.min(ob.x + ob.w, ob.w - dx))
        nb.w = nw; nb.h = nw / ar
        nb.x = ob.x + ob.w - nw
        nb.y = ob.y + ob.h - nb.h
      }
      // Clamp
      if (nb.x < 0) { nb.w += nb.x; nb.x = 0 }
      if (nb.y < 0) { nb.h += nb.y; nb.y = 0 }
      if (nb.x + nb.w > dW) nb.w = dW - nb.x
      if (nb.y + nb.h > dH) nb.h = dH - nb.y
    }

    setCropBox(toImage(nb))
  }

  function onPointerUp(e: ReactPointerEvent<HTMLCanvasElement>) {
    e.currentTarget.releasePointerCapture(e.pointerId)
    dragState.current = null
  }

  function download() {
    if (!cropBox) return
    const url = exportCrop(bitmap, cropBox)
    const a = document.createElement('a')
    a.href = url
    a.download = `${fileName}-crop-${ratio.label.replace(':', 'x')}.png`
    a.click()
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Ratio selector */}
      <div>
        <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink)', margin: '0 0 .5rem' }}>
          {copy.targetRatio}
        </p>
        <div className="ratio-pills">
          {ASPECT_RATIOS.map((r) => (
            <button
              key={r.label}
              className={`ratio-pill${r.label === ratio.label ? ' active' : ''}`}
              onClick={() => setRatio(r)}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Canvas */}
      <div className="crop-canvas-wrap">
        <canvas
          ref={canvasRef}
          style={{ width: dW, height: dH, cursor: 'move' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        />
      </div>

      <p style={{ fontSize: '12px', color: 'var(--muted)', margin: 0 }}>
        {copy.dragHint}
      </p>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
        <button
          className="btn btn-secondary"
          onClick={() => { const box = findBestCrop(bitmap, ratio); setCropBox(box) }}
        >
          {copy.autoDetect}
        </button>
        <button className="btn btn-primary" onClick={download} disabled={!cropBox}>
          {copy.downloadCrop}
        </button>
      </div>

      {cropBox && (
        <p style={{ fontSize: '12px', color: 'var(--muted)', margin: 0 }}>
          Crop: {cropBox.w} × {cropBox.h} px (from {bitmap.width} × {bitmap.height} original)
        </p>
      )}
    </div>
  )
}

// ── Portrait Blur Panel ───────────────────────────────────────────────────────

function BlurPanel({
  bitmap, fileName, preferGpu, copy,
}: {
  bitmap: ImageBitmap
  fileName: string
  preferGpu: boolean
  copy: (typeof SC_COPY)['en']
}) {
  const [blurStrength, setBlurStrength] = useState(12)
  const [phase, setPhase] = useState<BlurPhase>('idle')
  const [resultCanvas, setResultCanvas] = useState<HTMLCanvasElement | null>(null)
  const [errorMsg, setErrorMsg] = useState('')
  const [showOriginal, setShowOriginal] = useState(false)

  async function applyBlur() {
    setPhase('loading')
    setResultCanvas(null)
    setErrorMsg('')
    try {
      const canvas = await blurBackground(bitmap, blurStrength, preferGpu)
      setResultCanvas(canvas)
      setPhase('done')
    } catch (e) {
      console.error(e)
      const msg = e instanceof Error ? e.message : 'Segmentation failed.'
      setErrorMsg(msg)
      setPhase('error')
    }
  }

  function download() {
    if (!resultCanvas) return
    const a = document.createElement('a')
    a.href = resultCanvas.toDataURL('image/png')
    a.download = `${fileName}-portrait-blur.png`
    a.click()
  }

  const isLoading = phase === 'loading' || phase === 'segmenting'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Original image preview — always shown so users can see their upload */}
      {phase !== 'done' && (
        <div>
          <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink)', margin: '0 0 .5rem' }}>
            {copy.yourImg}
          </p>
          <div style={{ borderRadius: 12, overflow: 'hidden', border: '1.5px solid var(--line)', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <OriginalPreview bitmap={bitmap} />
          </div>
        </div>
      )}

      {/* Model note */}
      <div
        style={{
          background: 'var(--ai-accent-light)',
          border: '1.5px solid #c8b8ff',
          borderRadius: '12px',
          padding: '.875rem 1rem',
          fontSize: '13px',
          color: '#3a1f9e',
          lineHeight: 1.6,
        }}
      >
        <strong>{copy.blurNoteLead}</strong> {copy.blurNoteBody}
      </div>

      {/* Blur strength */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.5rem' }}>
          <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink)', margin: 0 }}>
            {copy.blurStrength}
          </p>
          <span style={{ fontSize: '13px', color: 'var(--ai-accent)', fontWeight: 700 }}>
            {blurStrength}
          </span>
        </div>
        <input
          type="range"
          min={2} max={40} step={1}
          value={blurStrength}
          className="blur-slider"
          style={{ '--pct': `${((blurStrength - 2) / 38) * 100}%` } as React.CSSProperties}
          onChange={(e) => setBlurStrength(Number(e.target.value))}
          aria-label={copy.blurStrength}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--muted)', marginTop: '.25rem' }}>
          <span>{copy.subtle}</span><span>{copy.heavy}</span>
        </div>
      </div>

      {/* Apply button */}
      {phase !== 'done' && (
        <button className="btn btn-primary" onClick={applyBlur} disabled={isLoading} style={{ alignSelf: 'flex-start' }}>
          {isLoading ? copy.processing : copy.applyBlur}
        </button>
      )}

      {/* Loading */}
      {isLoading && (
        <ModelLoader
          progress={{ percent: phase === 'loading' ? 40 : 80 }}
          modelNote="~3 MB · MediaPipe selfie segmenter"
        />
      )}

      {/* Error */}
      {phase === 'error' && (
        <div className="cap-banner unsupported">
          <span>⚠️ {errorMsg}</span>
          <button
            className="btn btn-secondary"
            style={{ marginLeft: 'auto', padding: '6px 12px', fontSize: '13px' }}
            onClick={() => { setPhase('idle'); setErrorMsg('') }}
          >
            {copy.tryAgain}
          </button>
        </div>
      )}

      {/* Result */}
      {phase === 'done' && resultCanvas && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Toggle before/after */}
          <div style={{ display: 'flex', gap: '.5rem' }}>
            <button
              className={`tab-btn${!showOriginal ? ' active' : ''}`}
              style={{ fontSize: '13px', padding: '6px 14px', borderRadius: '8px' }}
              onClick={() => setShowOriginal(false)}
            >
              {copy.after}
            </button>
            <button
              className={`tab-btn${showOriginal ? ' active' : ''}`}
              style={{ fontSize: '13px', padding: '6px 14px', borderRadius: '8px' }}
              onClick={() => setShowOriginal(true)}
            >
              {copy.before}
            </button>
          </div>

          <div
            style={{
              borderRadius: '14px',
              overflow: 'hidden',
              border: '1.5px solid var(--line)',
              background: '#1a1a1a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {showOriginal
              ? <OriginalPreview bitmap={bitmap} />
              : <CanvasDisplay canvas={resultCanvas} />
            }
          </div>

          <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={download}>
              {copy.downloadPng}
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => { setPhase('idle'); setResultCanvas(null) }}
            >
              {copy.reapply}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Display helpers ───────────────────────────────────────────────────────────

function CanvasDisplay({ canvas }: { canvas: HTMLCanvasElement }) {
  const ref = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    node.innerHTML = ''
    const clone = document.createElement('canvas')
    clone.width = canvas.width
    clone.height = canvas.height
    clone.style.cssText = 'max-width:100%;max-height:60vh;display:block;'
    clone.getContext('2d')?.drawImage(canvas, 0, 0)
    node.appendChild(clone)
  }, [canvas])
  return <div ref={ref} />
}

function OriginalPreview({ bitmap }: { bitmap: ImageBitmap }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    canvas.width = bitmap.width
    canvas.height = bitmap.height
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0)
  }, [bitmap])
  return (
    <canvas
      ref={ref}
      style={{ maxWidth: '100%', maxHeight: '60vh', display: 'block' }}
    />
  )
}
