'use client'
import { useEffect, useRef, useState } from 'react'
import type { Tool } from '@/src/data'
import { Breadcrumbs } from '@/src/shared/breadcrumbs'
import { PostProcessPanel } from '@/src/components/PostProcessPanel'
import { StaticToolHero, StaticToolSeoBlocks, useStaticToolCopy } from './StaticToolSeo'
import { loadScriptOnce, runModuleScript, useStaticToolBoot } from './static-tool-runtime'
import './static-tools.css'

const OMGGIF_SRC = '/assets/gif-compressor/omggif.js'
const COMPRESSOR_SRC = '/assets/gif-compressor/compressor-app.js?v=20261226'

const UI = {
  en: {
    drop: 'Drop a GIF here or choose a local file',
    before: 'Before',
    after: 'After',
    preset: 'Target size preset',
    custom: 'Custom',
    customKb: 'Custom KB',
    scale: 'Scale',
    colors: 'Colors / palette',
    frameSkip: 'Frame skip',
    compress: 'Compress GIF',
    download: 'Download GIF',
  },
  zh: {
    drop: '拖放 GIF 到此处，或点击选择本地文件',
    before: '压缩前',
    after: '压缩后',
    preset: '目标体积预设',
    custom: '自定义',
    customKb: '自定义 KB',
    scale: '缩放',
    colors: '色板 / 颜色数',
    frameSkip: '抽帧',
    compress: '压缩 GIF',
    download: '下载 GIF',
  },
  hi: {
    drop: 'GIF यहाँ छोड़ें या अपलोड करने के लिए क्लिक करें',
    before: 'पहले',
    after: 'बाद में',
    preset: 'लक्ष्य आकार प्रीसेट',
    custom: 'कस्टम',
    customKb: 'कस्टम KB',
    scale: 'स्केल',
    colors: 'रंग / पैलेट',
    frameSkip: 'फ़्रेम स्किप',
    compress: 'GIF कंप्रेस करें',
    download: 'कंप्रेस्ड GIF डाउनलोड करें',
  },
  id: {
    drop: 'Letakkan GIF di sini atau klik untuk mengunggah',
    before: 'Sebelum',
    after: 'Sesudah',
    preset: 'Preset ukuran target',
    custom: 'Kustom',
    customKb: 'KB Kustom',
    scale: 'Skala',
    colors: 'Warna / palet',
    frameSkip: 'Lewati frame',
    compress: 'Kompres GIF',
    download: 'Unduh GIF terkompresi',
  },
} as const

/**
 * GIF Compressor — React shell around the production vanilla scripts. The DOM ids
 * (#gc-*) are the contract with /assets/gif-compressor/compressor-app.js.
 */
export function GifCompressorTool({
  tool,
  navigate,
  breadcrumbLabel,
  defaultPreset = '10mb',
  copySlug = 'gif-compressor',
}: {
  tool: Tool
  navigate: (to: string) => void
  breadcrumbLabel: string
  defaultPreset?: 'discord' | '50mb' | '25mb' | '20mb' | '10mb' | '5mb' | '512kb' | '256kb'
  copySlug?: 'gif-compressor' | 'compress-gif-for-discord'
}) {
  const { copy, copyLang } = useStaticToolCopy(copySlug)
  const ui = UI[copyLang]
  const rootRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(100)
  const [outResult, setOutResult] = useState<{ blob: Blob; fileName: string } | null>(null)

  useEffect(() => {
    const root = rootRef.current
    const onDone = (e: Event) => {
      const detail = (e as CustomEvent<{ blob: Blob; fileName: string }>).detail
      if (detail?.blob) setOutResult(detail)
    }
    const reset = () => setOutResult(null)
    window.addEventListener('nanoimage:gif-compressed', onDone)
    window.addEventListener('nanoimage:gif-reset', reset)
    return () => {
      window.removeEventListener('nanoimage:gif-compressed', onDone)
      window.removeEventListener('nanoimage:gif-reset', reset)
      root?.dispatchEvent(new Event('nanoimage:gif-dispose'))
    }
  }, [])

  useStaticToolBoot(rootRef, async () => {
    // omggif defines the global GifReader used by compressor-app.js; load it once per page.
    if (typeof window.GifReader === 'undefined') await loadScriptOnce(OMGGIF_SRC)
    // compressor-app.js binds at module evaluation, so re-evaluate it for every mount.
    if (rootRef.current?.isConnected) await runModuleScript(COMPRESSOR_SRC)
  })

  return (
    <div className="gc-wrap" ref={rootRef} data-gc-lang={copyLang}>
      <Breadcrumbs current={breadcrumbLabel} categoryId={tool.category} navigate={navigate} />
      <StaticToolHero prefix="gc" copy={copy} />
      <div className="gc-grid">
        <div className="gc-card">
          <div className="gc-drop" id="gc-drop" role="button" tabIndex={0} style={{ overflowWrap: 'anywhere' }}>
            <strong>{ui.drop}</strong>
            <div id="gc-filename" className="gc-drop-meta" />
            <div id="gc-meta" className="gc-drop-count" />
          </div>
          <input id="gc-file" type="file" accept="image/gif,.gif" hidden />
          <div className="gc-previews">
            <figure>
              <img id="gc-preview-before" alt="" hidden />
              <figcaption>
                {ui.before}: <span id="gc-before-size">—</span>
              </figcaption>
            </figure>
            <figure>
              <img id="gc-preview-after" alt="" hidden />
              <figcaption>
                {ui.after}: <span id="gc-after-size">—</span>
              </figcaption>
            </figure>
          </div>
          <p id="gc-status" role="status" aria-live="polite" />
        </div>
        <div className="gc-card gc-actions" id="gc-actions" hidden>
          <label>
            {ui.preset}
            <select id="gc-preset" defaultValue={defaultPreset} aria-describedby="gc-limit">
              <option value="50mb">50 MB</option>
              <option value="25mb">25 MB</option>
              <option value="20mb">20 MB</option>
              <option value="10mb">10 MB</option>
              <option value="discord">8 MB</option>
              <option value="5mb">5 MB</option>
              <option value="512kb">512 KB</option>
              <option value="256kb">256 KB</option>
              <option value="custom">{ui.custom}</option>
            </select>
          </label>
          <label id="gc-custom-wrap" hidden>
            {ui.customKb}
            <input id="gc-custom-kb" type="number" min={1} step={1} defaultValue={512} aria-describedby="gc-limit" />
          </label>
          <small id="gc-limit" aria-live="polite" />
          <label>
            {ui.scale} <span id="gc-scale-val">{scale}%</span>
            <input
              id="gc-scale"
              type="range"
              min={30}
              max={100}
              step={5}
              defaultValue={100}
              onInput={(event) => setScale(Number(event.currentTarget.value))}
            />
          </label>
          <label>
            {ui.colors}
            <select id="gc-colors" defaultValue="128">
              <option>256</option>
              <option>128</option>
              <option>64</option>
              <option>32</option>
            </select>
          </label>
          <label>
            {ui.frameSkip}
            <select id="gc-frame-skip" defaultValue="1">
              <option value="1">{copyLang === 'zh' ? '1 · 每帧都保留' : copyLang === 'en' ? '1 · Keep every frame' : '1'}</option>
              <option value="2">{copyLang === 'zh' ? '2 · 每 2 帧保留 1 帧' : copyLang === 'en' ? '2 · Keep every second frame' : '2'}</option>
              <option value="3">{copyLang === 'zh' ? '3 · 每 3 帧保留 1 帧' : copyLang === 'en' ? '3 · Keep every third frame' : '3'}</option>
            </select>
          </label>
          <button type="button" id="gc-compress">
            {ui.compress}
          </button>
          <a className="download" id="gc-download" hidden>
            {ui.download}
          </a>
        </div>
      </div>
      {outResult && (
        <PostProcessPanel
          toolSlug={tool.slug}
          blob={outResult.blob}
          fileName={outResult.fileName}
          navigate={navigate}
        />
      )}
      <StaticToolSeoBlocks prefix="gc" copy={copy} slug={copySlug} />
    </div>
  )
}
