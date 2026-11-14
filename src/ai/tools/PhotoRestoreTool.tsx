'use client'
import { useState, useRef, useCallback, useEffect } from 'react'
import { useI18n, type LangCode } from '@/src/i18n'
import { PostProcessPanel } from '@/src/components/PostProcessPanel'
import { trackToolDownload, trackToolFileLoaded, trackToolProcessComplete } from '@/src/lib/analytics'
import { DropZone } from '../components/DropZone'
import { BeforeAfterSlider } from '../components/BeforeAfterSlider'
import { restorePhoto, colorizePhoto, restoreAndColorize } from '../lib/photoRestore'

type Mode = 'restore' | 'colorize' | 'both'
type Phase = 'idle' | 'processing' | 'done' | 'error'
type PendingUpload = { id: number; files: File[] }

const PR_COPY: Record<'en' | 'zh' | 'ko' | 'ru' | 'hi' | 'id', {
  restore: string
  colorize: string
  both: string
  colorStrength: string
  starting: string
  restoring: string
  colorizing: string
  bothWorking: string
  processingPct: string
  localSub: string
  tryAgain: string
  before: string
  afterRestore: string
  afterColorize: string
  afterBoth: string
  download: string
  newImg: string
  verifyTip: string
}> = {
  en: {
    restore: '🔧 Restore',
    colorize: '🎨 Colorize',
    both: '✨ Restore + Colorize',
    colorStrength: 'Color strength:',
    starting: 'Starting…',
    restoring: 'Restoring photo…',
    colorizing: 'Colorizing…',
    bothWorking: 'Restoring + colorizing…',
    processingPct: 'Processing…',
    localSub: 'Processing on your device — nothing is uploaded',
    tryAgain: 'Try again',
    before: 'Original',
    afterRestore: 'Restored',
    afterColorize: 'Colorized',
    afterBoth: 'Restored + Colorized',
    download: '⬇ Download PNG',
    newImg: '↩ New image',
    verifyTip: '✓ Verify: open DevTools → Network — no image upload requests were made.',
  },
  zh: {
    restore: '🔧 清晰度修复',
    colorize: '🎨 黑白上色',
    both: '✨ 修复 + 上色',
    colorStrength: '上色强度：',
    starting: '正在启动…',
    restoring: '正在修复老照片…',
    colorizing: '正在上色…',
    bothWorking: '正在修复并上色…',
    processingPct: '处理中…',
    localSub: '100% 在本机处理 — 绝不上传服务器',
    tryAgain: '重试',
    before: '原图',
    afterRestore: '已修复',
    afterColorize: '已上色',
    afterBoth: '修复 + 上色',
    download: '⬇ 下载 PNG',
    newImg: '↩ 更换图片',
    verifyTip: '✓ 验证隐私：打开 DevTools → Network，全程无任何图片上传请求。',
  },
  ko: {
    restore: '🔧 화질 복원',
    colorize: '🎨 흑백 컬러화',
    both: '✨ 복원 + 컬러화',
    colorStrength: '채색 강도:',
    starting: '시작 중…',
    restoring: '사진 복원 중…',
    colorizing: '컬러화 중…',
    bothWorking: '복원 + 컬러화 중…',
    processingPct: '처리 중…',
    localSub: '기기에서 로컬 처리 — 서버 업로드 없음',
    tryAgain: '다시 시도',
    before: '원본',
    afterRestore: '복원됨',
    afterColorize: '컬러화됨',
    afterBoth: '복원 + 컬러화',
    download: '⬇ PNG 다운로드',
    newImg: '↩ 새 이미지',
    verifyTip: '✓ 확인: DevTools → Network에서 업로드 요청이 없음을 확인하세요.',
  },
  ru: {
    restore: '🔧 Реставрация',
    colorize: '🎨 Раскрасить Ч/Б',
    both: '✨ Реставрация + цвет',
    colorStrength: 'Насыщенность цвета:',
    starting: 'Запуск…',
    restoring: 'Восстановление фото…',
    colorizing: 'Раскрашивание…',
    bothWorking: 'Восстановление и раскрашивание…',
    processingPct: 'Обработка…',
    localSub: 'Локальная обработка на устройстве — без загрузки на сервер',
    tryAgain: 'Повторить',
    before: 'Оригинал',
    afterRestore: 'Восстановлено',
    afterColorize: 'Раскрашено',
    afterBoth: 'Восстановлено + цвет',
    download: '⬇ Скачать PNG',
    newImg: '↩ Новое фото',
    verifyTip: '✓ Проверка: откройте DevTools → Network — запросов на загрузку нет.',
  },
  hi: {
    restore: '🔧 रीस्टोर करें',
    colorize: '🎨 रंग भरें (Colorize)',
    both: '✨ रीस्टोर + रंग भरें',
    colorStrength: 'रंग की तीव्रता:',
    starting: 'शुरू हो रहा है…',
    restoring: 'फ़ोटो रीस्टोर हो रही है…',
    colorizing: 'रंग भरा जा रहा है…',
    bothWorking: 'रीस्टोर और रंग भरना जारी है…',
    processingPct: 'प्रोसेस हो रहा है…',
    localSub: 'आपके डिवाइस पर प्रोसेसिंग — कुछ भी अपलोड नहीं होता',
    tryAgain: 'फिर से प्रयास करें',
    before: 'मूल',
    afterRestore: 'रीस्टोर्ड',
    afterColorize: 'कलराइज़्ड',
    afterBoth: 'रीस्टोर्ड + कलराइज़्ड',
    download: '⬇ PNG डाउनलोड करें',
    newImg: '↩ नई इमेज',
    verifyTip: '✓ जांचें: DevTools → Network खोलें — कोई इमेज अपलोड अनुरोध नहीं दिखेगा।',
  },
  id: {
    restore: '🔧 Pulihkan',
    colorize: '🎨 Warnai',
    both: '✨ Pulihkan + Warnai',
    colorStrength: 'Kekuatan warna:',
    starting: 'Memulai…',
    restoring: 'Memulihkan foto…',
    colorizing: 'Mewarnai…',
    bothWorking: 'Memulihkan + mewarnai…',
    processingPct: 'Memproses…',
    localSub: 'Diproses di perangkat Anda — tidak ada yang diunggah',
    tryAgain: 'Coba lagi',
    before: 'Asli',
    afterRestore: 'Dipulihkan',
    afterColorize: 'Diwarnai',
    afterBoth: 'Dipulihkan + Diwarnai',
    download: '⬇ Unduh PNG',
    newImg: '↩ Gambar baru',
    verifyTip: '✓ Verifikasi: buka DevTools → Network — tidak ada permintaan unggah gambar.',
  },
}

function resolvePrLang(lang: LangCode): keyof typeof PR_COPY {
  if (lang === 'zh-CN' || lang === 'zh-TW') return 'zh'
  if (lang === 'ko' || lang === 'ru' || lang === 'hi' || lang === 'id') return lang
  return 'en'
}

export function PhotoRestoreTool({
  navigate,
  pendingUpload,
  onPendingUploadConsumed,
}: {
  navigate?: (to: string) => void
  pendingUpload?: PendingUpload | null
  onPendingUploadConsumed?: () => void
} = {}) {
  const { lang } = useI18n()
  const copy = PR_COPY[resolvePrLang(lang)]
  const [phase, setPhase] = useState<Phase>('idle')
  const [error, setError] = useState('')
  const [pct, setPct] = useState(0)
  const [mode, setMode] = useState<Mode>('restore')
  const [colorStrength, setColorStrength] = useState(0.8)
  const [phaseLabel, setPhaseLabel] = useState('')

  const bitmapRef = useRef<ImageBitmap | null>(null)
  const [beforeCanvas, setBeforeCanvas] = useState<HTMLCanvasElement | null>(null)
  const [afterCanvas, setAfterCanvas] = useState<HTMLCanvasElement | null>(null)

  const run = useCallback(async (file: File, source: 'upload' | 'chain' = 'upload') => {
    const t0 = performance.now()
    const inKb = Math.round(file.size / 1024)
    trackToolFileLoaded('photo-restore', source, file.type, inKb)
    setPhase('processing')
    setError('')
    setPct(0)

    try {
      const bitmap = await createImageBitmap(file)
      bitmapRef.current = bitmap

      // Before: original
      const before = document.createElement('canvas')
      before.width = bitmap.width; before.height = bitmap.height
      before.getContext('2d')!.drawImage(bitmap, 0, 0)
      setBeforeCanvas(before)

      let after: HTMLCanvasElement
      if (mode === 'restore') {
        setPhaseLabel(copy.restoring)
        after = await restorePhoto(bitmap, (p) => { setPct(p.pct); setPhaseLabel(`${copy.restoring} ${p.pct}%`) })
      } else if (mode === 'colorize') {
        setPhaseLabel(copy.colorizing)
        after = await colorizePhoto(bitmap, colorStrength, (p) => { setPct(p.pct); setPhaseLabel(`${copy.colorizing} ${p.pct}%`) })
      } else {
        setPhaseLabel(copy.bothWorking)
        after = await restoreAndColorize(bitmap, colorStrength, (p) => { setPct(p.pct); setPhaseLabel(`${copy.processingPct} ${p.pct}%`) })
      }

      setAfterCanvas(after)
      setPhase('done')
      trackToolProcessComplete('photo-restore', performance.now() - t0, inKb, 0, mode)
    } catch (e) {
      setError(String(e))
      setPhase('error')
    }
  }, [mode, colorStrength, copy])

  useEffect(() => {
    if (pendingUpload?.files?.[0]) {
      const f = pendingUpload.files[0]
      onPendingUploadConsumed?.()
      void run(f, 'chain')
    }
  }, [pendingUpload, onPendingUploadConsumed, run])

  function downloadResult() {
    if (!afterCanvas) return
    trackToolDownload('photo-restore', 'png', false)
    const a = document.createElement('a')
    a.href = afterCanvas.toDataURL('image/png')
    a.download = `photo-${mode}.png`
    a.click()
  }

  function reset() {
    setPhase('idle')
    setPct(0)
    bitmapRef.current = null
    setBeforeCanvas(null)
    setAfterCanvas(null)
  }

  return (
    <div className="tool-wrap">
      {/* Mode selector */}
      {phase !== 'done' && (
        <>
          <div className="controls-bar">
            <div className="pill-group" role="group" aria-label="Processing mode">
              {([
                ['restore', copy.restore],
                ['colorize', copy.colorize],
                ['both', copy.both],
              ] as [Mode, string][]).map(([m, label]) => (
                <button key={m} className={`pill${mode === m ? ' active' : ''}`} onClick={() => setMode(m)}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {(mode === 'colorize' || mode === 'both') && (
            <div className="slider-row">
              <label className="slider-label" htmlFor="color-strength">
                {copy.colorStrength} <strong>{Math.round(colorStrength * 100)}%</strong>
              </label>
              <input
                id="color-strength"
                type="range" min={0.2} max={1} step={0.05}
                value={colorStrength}
                onChange={(e) => setColorStrength(parseFloat(e.target.value))}
                className="blur-slider"
              />
            </div>
          )}
        </>
      )}

      {/* Upload */}
      {phase === 'idle' && (
        <DropZone
          accept="image/jpeg,image/png,image/webp"
          onFiles={(files) => { if (files[0]) run(files[0]) }}
        />
      )}

      {/* Processing */}
      {phase === 'processing' && (
        <div className="status-panel">
          <div className="progress-bar-wrap">
            <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
          </div>
          <p className="status-label">{phaseLabel || copy.starting}</p>
          <p className="status-sub">{copy.localSub}</p>
        </div>
      )}

      {/* Error */}
      {phase === 'error' && (
        <div className="error-panel">
          <p>{error}</p>
          <button className="btn" onClick={reset}>{copy.tryAgain}</button>
        </div>
      )}

      {/* Result */}
      {phase === 'done' && beforeCanvas && afterCanvas && (
        <div className="result-wrap">
          <BeforeAfterSlider
            beforeCanvas={beforeCanvas}
            afterCanvas={afterCanvas}
            beforeLabel={copy.before}
            afterLabel={mode === 'restore' ? copy.afterRestore : mode === 'colorize' ? copy.afterColorize : copy.afterBoth}
          />
          <div className="action-row">
            <button className="btn btn-primary" onClick={downloadResult}>{copy.download}</button>
            <button className="btn" onClick={reset}>{copy.newImg}</button>
          </div>
          <p className="privacy-tip">
            {copy.verifyTip}
          </p>
          <PostProcessPanel
            toolSlug="photo-restore"
            canvas={afterCanvas}
            fileName={`photo-${mode}.png`}
            navigate={navigate}
          />
        </div>
      )}
    </div>
  )
}
