'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { useI18n, type LangCode } from '@/src/i18n'
import { useCapability } from '../components/CapabilityBanner'
import { ModelLoader } from '../components/ModelLoader'
import { DropZone } from '../components/DropZone'
import { canRunModel, type Capability } from '../lib/capability'
import { removeBackground, compositeOnColor, type DownloadProgress } from '../lib/runModel'
import { PostProcessPanel } from '@/src/components/PostProcessPanel'
import { consumeWorkflowFiles } from '@/src/lib/workflow-chain'
import { trackToolDownload, trackToolFileLoaded, trackToolProcessComplete } from '@/src/lib/analytics'

type Phase = 'idle' | 'loading-model' | 'inferring' | 'done' | 'error'
type BgMode = 'transparent' | 'color'

const PRESET_COLORS = ['#ffffff', '#000000', '#f5f5f5', '#e8f5e9', '#e3f2fd', '#fce4ec', '#fff8e1']

// Public-domain sample (Wikimedia Commons, CORS-enabled).
// A dog against a plain background — great for showcasing bg removal.
const SAMPLE_URL = 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Golde33443.jpg/480px-Golde33443.jpg'

const BG_COPY: Record<'en' | 'zh' | 'ko' | 'ru' | 'hi' | 'id', {
  detecting: string
  webgpu: string
  wasm: string
  unsupported: string
  sampleCta: string
  inferring: string
  tryAgain: string
  bgTitle: string
  bgHint: string
  transparent: string
  customColor: string
  download: string
  another: string
  verifyLead: string
  verifyBody: string
}> = {
  en: {
    detecting: 'Detecting browser capabilities…',
    webgpu: '⚡ WebGPU detected — fastest on-device processing',
    wasm: '⚙️ Running in compatibility mode (WASM) — works, just a bit slower',
    unsupported: '⚠️ Limited device — some features may be disabled',
    sampleCta: '🐕 Try with a sample photo — no upload needed',
    inferring: '⏳ Running AI inference on your device…',
    tryAgain: 'Try again',
    bgTitle: 'Background',
    bgHint: 'Solid colors available now · Gradient & image backgrounds coming soon',
    transparent: 'Transparent',
    customColor: 'Custom color',
    download: '⬇ Download',
    another: 'Try another image',
    verifyLead: '🔒 Verify it yourself:',
    verifyBody: 'Open browser DevTools → Network tab → run the tool. You’ll see zero image upload requests. Only the AI model weights download from our CDN — your photo never leaves this tab.',
  },
  zh: {
    detecting: '正在检测浏览器算力…',
    webgpu: '⚡ 已启用 WebGPU — 端侧极速推理',
    wasm: '⚙️ 兼容模式运行（WASM）— 同样在本地完成，速度稍慢',
    unsupported: '⚠️ 当前设备内存有限 — 部分功能可能受限',
    sampleCta: '🐕 用示例照片试一试 — 无需上传',
    inferring: '⏳ 正在本机运行 AI 抠图…',
    tryAgain: '重试',
    bgTitle: '背景设置',
    bgHint: '支持透明或纯色背景一键替换',
    transparent: '透明背景',
    customColor: '自定义颜色',
    download: '⬇ 下载',
    another: '换一张图片',
    verifyLead: '🔒 亲自验证隐私：',
    verifyBody: '打开浏览器开发者工具 → Network 网络面板，运行工具过程中不会有任何图片上传请求，图片始终留在本机。',
  },
  ko: {
    detecting: '브라우저 성능 감지 중…',
    webgpu: '⚡ WebGPU 감지됨 — 가장 빠른 온디바이스 처리',
    wasm: '⚙️ 호환 모드(WASM) 실행 중 — 로컬에서 안전하게 처리됩니다',
    unsupported: '⚠️ 기기 메모리가 제한적입니다 — 일부 기능이 제한될 수 있습니다',
    sampleCta: '🐕 샘플 사진으로 바로 체험하기',
    inferring: '⏳ 기기에서 AI 배경제거 실행 중…',
    tryAgain: '다시 시도',
    bgTitle: '배경',
    bgHint: '투명 배경 또는 단색 배경을 즉시 적용할 수 있습니다',
    transparent: '투명 배경',
    customColor: '사용자 지정 색상',
    download: '⬇ 다운로드',
    another: '다른 이미지 선택',
    verifyLead: '🔒 직접 확인해 보세요:',
    verifyBody: '개발자 도구 → Network 탭에서 이미지 업로드 요청이 전혀 없음을 확인할 수 있습니다.',
  },
  ru: {
    detecting: 'Определение возможностей браузера…',
    webgpu: '⚡ Обнаружен WebGPU — максимальная скорость на устройстве',
    wasm: '⚙️ Режим совместимости (WASM) — работает локально, чуть медленнее',
    unsupported: '⚠️ Ограниченные ресурсы устройства — часть функций может быть недоступна',
    sampleCta: '🐕 Попробовать на примере фото — без загрузки',
    inferring: '⏳ Выполняется локальный ИИ-расчёт…',
    tryAgain: 'Повторить',
    bgTitle: 'Фон',
    bgHint: 'Доступен прозрачный фон или сплошной цвет',
    transparent: 'Прозрачный',
    customColor: 'Свой цвет',
    download: '⬇ Скачать',
    another: 'Другое изображение',
    verifyLead: '🔒 Проверьте сами:',
    verifyBody: 'Откройте DevTools → Network: при обработке нет ни одного запроса на загрузку фото на сервер.',
  },
  hi: {
    detecting: 'ब्राउज़र क्षमता जांची जा रही है…',
    webgpu: '⚡ WebGPU सक्रिय — सबसे तेज़ ऑन-डिवाइस प्रोसेसिंग',
    wasm: '⚙️ संगतता मोड (WASM) में चल रहा है — डिवाइस पर ही सुरक्षित',
    unsupported: '⚠️ सीमित डिवाइस क्षमता — कुछ सुविधाएं धीमी हो सकती हैं',
    sampleCta: '🐕 सैंपल फ़ोटो के साथ आज़माएं — कोई अपलोड नहीं',
    inferring: '⏳ आपके डिवाइस पर AI बैकग्राउंड रिमूवल चल रहा है…',
    tryAgain: 'फिर से प्रयास करें',
    bgTitle: 'बैकग्राउंड',
    bgHint: 'पारदर्शी या ठोस रंग का बैकग्राउंड चुनें',
    transparent: 'पारदर्शी',
    customColor: 'कस्टम रंग',
    download: '⬇ डाउनलोड करें',
    another: 'दूसरी इमेज आज़माएं',
    verifyLead: '🔒 खुद जांचें:',
    verifyBody: 'ब्राउज़र DevTools → Network टैब खोलकर टूल चलाएं — आपको शून्य इमेज अपलोड अनुरोध दिखेंगे। आपकी फ़ोटो कभी इस टैब से बाहर नहीं जाती।',
  },
  id: {
    detecting: 'Mendeteksi kemampuan browser…',
    webgpu: '⚡ WebGPU terdeteksi — pemrosesan di perangkat tercepat',
    wasm: '⚙️ Berjalan dalam mode kompatibilitas (WASM) — tetap lokal di perangkat',
    unsupported: '⚠️ Perangkat terbatas — beberapa fitur mungkin dinonaktifkan',
    sampleCta: '🐕 Coba dengan foto contoh — tanpa unggah',
    inferring: '⏳ Menjalankan AI penghapus latar di perangkat Anda…',
    tryAgain: 'Coba lagi',
    bgTitle: 'Latar Belakang',
    bgHint: 'Tersedia latar transparan atau warna solid instan',
    transparent: 'Transparan',
    customColor: 'Warna kustom',
    download: '⬇ Unduh',
    another: 'Coba gambar lain',
    verifyLead: '🔒 Verifikasi sendiri:',
    verifyBody: 'Buka DevTools browser → tab Network saat menjalankan alat ini — Anda akan melihat nol permintaan unggah gambar. Foto Anda tidak pernah meninggalkan perangkat.',
  },
}

function resolveBgLang(lang: LangCode): keyof typeof BG_COPY {
  if (lang === 'zh-CN' || lang === 'zh-TW') return 'zh'
  if (lang === 'ko' || lang === 'ru' || lang === 'hi' || lang === 'id') return lang
  return 'en'
}

// ── Capability status pill shown above the upload zone ───────────────────────

function CapStatusPill({ cap, copy }: { cap: Capability | null; copy: (typeof BG_COPY)['en'] }) {
  if (!cap) {
    return (
      <span className="cap-pill cap-pill--detecting">
        <span className="cap-pill-dot" /> {copy.detecting}
      </span>
    )
  }
  if (cap.tier === 'webgpu') {
    return (
      <span className="cap-pill cap-pill--webgpu">
        {copy.webgpu}
      </span>
    )
  }
  if (cap.tier === 'wasm') {
    return (
      <span className="cap-pill cap-pill--wasm">
        {copy.wasm}
      </span>
    )
  }
  return (
    <span className="cap-pill cap-pill--unsupported">
      {copy.unsupported}
    </span>
  )
}

export function BackgroundRemoverTool({
  modelNote,
  modelSizeMb,
  navigate,
}: {
  modelNote: string
  modelSizeMb: number
  navigate?: (to: string) => void
}) {
  const { lang } = useI18n()
  const copy = BG_COPY[resolveBgLang(lang)]
  const cap = useCapability()
  const [phase, setPhase] = useState<Phase>('idle')
  const [progress, setProgress] = useState<DownloadProgress | null>(null)
  const [resultCanvas, setResultCanvas] = useState<HTMLCanvasElement | null>(null)
  const [sourceName, setSourceName] = useState<string>('')
  const [bgMode, setBgMode] = useState<BgMode>('transparent')
  const [bgColor, setBgColor] = useState('#ffffff')
  const [errorMsg, setErrorMsg] = useState('')
  const alphaCanvasRef = useRef<HTMLCanvasElement | null>(null)

  const capability = cap ? canRunModel(cap, modelSizeMb) : null

  const runFromSource = useCallback(
    async (source: File | string, displayName: string, loadSource: 'upload' | 'sample' | 'chain' = 'upload') => {
      if (!cap) return
      const t0 = performance.now()
      const inKb = source instanceof File ? Math.round(source.size / 1024) : 0
      trackToolFileLoaded('background-remover', loadSource, source instanceof File ? source.type : 'image/jpeg', inKb)
      setSourceName(displayName)
      setPhase('loading-model')
      setProgress({ percent: 0 })
      setResultCanvas(null)
      setErrorMsg('')

      try {
        const result = await removeBackground(source, cap.tier, (p) => {
          setProgress(p)
          if (p.percent >= 100) setPhase('inferring')
        })
        alphaCanvasRef.current = result.canvas
        const display =
          bgMode === 'transparent' ? result.canvas : compositeOnColor(result.canvas, bgColor)
        setResultCanvas(display)
        setPhase('done')
        trackToolProcessComplete('background-remover', performance.now() - t0, inKb, 0, cap.tier)
      } catch (e) {
        console.error(e)
        setErrorMsg(e instanceof Error ? e.message : 'Something went wrong. Please try again.')
        setPhase('error')
      }
    },
    [cap, bgMode, bgColor],
  )

  function applyBg(mode: BgMode, color?: string) {
    const ac = alphaCanvasRef.current
    if (!ac) return
    const c = color ?? bgColor
    const display = mode === 'transparent' ? ac : compositeOnColor(ac, c)
    setResultCanvas(display)
    setBgMode(mode)
    if (color) setBgColor(color)
  }

  function downloadResult() {
    if (!resultCanvas) return
    const isPng = bgMode === 'transparent'
    trackToolDownload('background-remover', isPng ? 'png' : 'jpg', false)
    const a = document.createElement('a')
    a.href = resultCanvas.toDataURL(isPng ? 'image/png' : 'image/jpeg', 0.92)
    a.download = `${sourceName.replace(/\.[^.]+$/, '') || 'result'}-no-bg.${isPng ? 'png' : 'jpg'}`
    a.click()
  }

  function reset() {
    setPhase('idle')
    setResultCanvas(null)
    setProgress(null)
    setErrorMsg('')
  }

  const isDisabled = !cap || !capability?.allowed

  useEffect(() => {
    if (isDisabled || phase !== 'idle') return
    const incoming = consumeWorkflowFiles('background-remover')
    if (incoming?.[0]) {
      void runFromSource(incoming[0], incoming[0].name, 'chain')
    }
  }, [isDisabled, phase, runFromSource])

  return (
    <div>
      {/* ── Inline capability status ── */}
      <div style={{ marginBottom: '1rem' }}>
        <CapStatusPill cap={cap} copy={copy} />
      </div>

      {/* Hard block for unsupported devices */}
      {capability && !capability.allowed && (
        <div className="cap-banner unsupported">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="7" stroke="#c0392b" strokeWidth="1.5" />
            <path d="M8 4v4M8 10v1.5" stroke="#c0392b" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span>{capability.message}</span>
        </div>
      )}

      {/* Soft warning for WASM heavy */}
      {capability?.allowed && capability.warn && (
        <div className="cap-banner wasm" style={{ marginBottom: '1rem' }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="7" stroke="#b8860b" strokeWidth="1.5" />
            <path d="M8 5v3l2 2" stroke="#b8860b" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span>{capability.message}</span>
        </div>
      )}

      {/* ── Upload zone (idle) ── */}
      {phase === 'idle' && (
        <>
          <DropZone onFiles={([f]) => runFromSource(f, f.name)} disabled={isDisabled} />

          {/* Sample image CTA */}
          {!isDisabled && (
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <button
                className="btn btn-secondary"
                style={{ fontSize: '13px', padding: '8px 18px' }}
                onClick={() => runFromSource(SAMPLE_URL, 'sample-dog', 'sample')}
              >
                {copy.sampleCta}
              </button>
            </div>
          )}

          {/* Model size notice */}
          <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--muted)', marginTop: '.75rem' }}>
            {modelNote}
          </p>
        </>
      )}

      {/* ── Model download / inference progress ── */}
      {(phase === 'loading-model' || phase === 'inferring') && (
        <div>
          <ModelLoader progress={progress} modelNote={modelNote} />
          {phase === 'inferring' && (
            <div
              style={{
                textAlign: 'center',
                color: 'var(--muted)',
                fontSize: '14px',
                padding: '2rem 0',
              }}
            >
              {copy.inferring}
            </div>
          )}
        </div>
      )}

      {/* ── Error ── */}
      {phase === 'error' && (
        <div className="cap-banner unsupported" style={{ marginBottom: '1rem' }}>
          <span>⚠️ {errorMsg}</span>
          <button
            className="btn btn-secondary"
            style={{ marginLeft: 'auto', padding: '6px 12px', fontSize: '13px' }}
            onClick={reset}
          >
            {copy.tryAgain}
          </button>
        </div>
      )}

      {/* ── Result ── */}
      {phase === 'done' && resultCanvas && (
        <div className="result-wrap">
          <div className="result-canvas-wrap">
            <CanvasDisplay canvas={resultCanvas} />
          </div>

          {/* Background controls — P2: solid color only in M1; gradient/image planned */}
          <div
            style={{
              background: 'var(--paper)',
              border: '1.5px solid var(--line)',
              borderRadius: '14px',
              padding: '1.25rem',
            }}
          >
            <p style={{ fontWeight: 600, fontSize: '14px', color: 'var(--ink)', margin: '0 0 .5rem' }}>
              {copy.bgTitle}
            </p>
            <p style={{ fontSize: '12px', color: 'var(--muted)', margin: '0 0 .75rem' }}>
              {copy.bgHint}
            </p>
            <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                className="btn btn-secondary"
                style={{
                  fontSize: '13px',
                  padding: '6px 14px',
                  borderColor: bgMode === 'transparent' ? 'var(--ai-accent)' : 'var(--line)',
                  color: bgMode === 'transparent' ? 'var(--ai-accent)' : 'var(--muted)',
                }}
                onClick={() => applyBg('transparent')}
              >
                {copy.transparent}
              </button>
              {PRESET_COLORS.map((c) => (
                <button
                  key={c}
                  title={c}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    background: c,
                    border:
                      bgMode === 'color' && bgColor === c
                        ? '2.5px solid var(--ai-accent)'
                        : '2px solid var(--line)',
                    cursor: 'pointer',
                  }}
                  onClick={() => applyBg('color', c)}
                />
              ))}
              <label title={copy.customColor} style={{ cursor: 'pointer' }}>
                <input
                  type="color"
                  value={bgColor}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'block',
                  }}
                  onChange={(e) => applyBg('color', e.target.value)}
                />
              </label>
            </div>
          </div>

          <div className="result-controls">
            <button className="btn btn-primary" onClick={downloadResult}>
              {copy.download} {bgMode === 'transparent' ? 'PNG' : 'JPG'}
            </button>
            <button className="btn btn-secondary" onClick={reset}>
              {copy.another}
            </button>
          </div>

          <PostProcessPanel
            toolSlug="background-remover"
            canvas={resultCanvas}
            fileName={`${sourceName.replace(/\.[^.]+$/, '') || 'result'}-no-bg.png`}
            navigate={navigate}
          />
        </div>
      )}

      {/* ── Verifiable privacy tip ── */}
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

/** Renders a canvas element inside a React-managed div without mutating the prop. */
function CanvasDisplay({ canvas }: { canvas: HTMLCanvasElement }) {
  const ref = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return
      node.innerHTML = ''
      const clone = document.createElement('canvas')
      clone.width = canvas.width
      clone.height = canvas.height
      clone.style.cssText = 'max-width:100%;max-height:60vh;display:block;'
      clone.getContext('2d')?.drawImage(canvas, 0, 0)
      node.appendChild(clone)
    },
    [canvas],
  )
  return <div ref={ref} />
}
