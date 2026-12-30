'use client'
import { useMarketGuide } from '@/src/content/markets/context'
/**
 * AI tool pages — merged from ai.nanoimage.net (2026-07) + expanded with
 * WatermarkRemoverPage (2026-11).
 * Each wrapper renders the on-device AI tool component inside the main-site
 * tool page shell (breadcrumbs + hero + tool). All models & algorithms run
 * locally (WebGPU / WASM / Canvas); images never leave the browser.
 */
import type { Tool } from '@/src/data'
import { useI18n } from '@/src/i18n'
import { Breadcrumbs } from '@/src/shared/breadcrumbs'
import { BackgroundRemoverTool } from '@/src/ai/tools/BackgroundRemoverTool'
import { ObjectRemoverTool } from '@/src/ai/tools/ObjectRemoverTool'
import { PhotoRestoreTool } from '@/src/ai/tools/PhotoRestoreTool'
import { SmartCropTool } from '@/src/ai/tools/SmartCropTool'
import '@/src/ai/ai-tools.css'

type PendingUpload = { id: number; files: File[] }

function AiToolShell({
  tool,
  navigate,
  children,
}: {
  tool: Tool
  navigate: (to: string) => void
  children: React.ReactNode
}) {
  const { t, lang } = useI18n()
  const toolsData = t.toolsData as Record<string, { name?: string; description?: string; breadcrumbName?: string }>
  const entry = toolsData?.[tool.slug]
  const crumb = entry?.breadcrumbName ?? entry?.name ?? tool.name
  const h1 = useMarketGuide()?.h1 ?? (lang === 'en' ? tool.title : (entry?.name ?? tool.title))
  const subtitle = lang === 'en' ? tool.subtitle : (entry?.description ?? tool.subtitle)

  return (
    <>
      <Breadcrumbs current={crumb} categoryId={tool.category} navigate={navigate} />
      <header className="ai-tool-hero">
        <h1>{h1}</h1>
        <p>{subtitle}</p>
      </header>
      <div className="tool-wrap">{children}</div>
    </>
  )
}

const BG_MODEL_NOTE = {
  en: 'First use downloads the RMBG-1.4 model (~168 MB). Cached locally for offline reuse.',
  zh: '首次使用需下载 RMBG-1.4 模型（约 168 MB），下载后本地缓存可离线复用。',
  ko: '첫 사용 시 RMBG-1.4 모델(~168 MB)을 다운로드하며 이후 로컬 캐시로 빠르게 실행됩니다.',
  ru: 'При первом запуске загружается модель RMBG-1.4 (~168 МБ), затем она кэшируется локально.',
  hi: 'पहली बार उपयोग करने पर RMBG-1.4 मॉडल (~168 MB) डाउनलोड होता है और फिर ऑफ़लाइन उपयोग के लिए स्थानीय रूप से कैश रहता है।',
  id: 'Penggunaan pertama mengunduh model RMBG-1.4 (~168 MB), lalu disimpan di cache lokal untuk pemakaian berikutnya.',
}

export function BackgroundRemoverPage({ tool, navigate }: { tool: Tool; navigate: (to: string) => void }) {
  const { lang } = useI18n()
  const noteKey: keyof typeof BG_MODEL_NOTE =
    lang === 'zh-CN' || lang === 'zh-TW'
      ? 'zh'
      : lang === 'ko' || lang === 'ru' || lang === 'hi' || lang === 'id'
      ? lang
      : 'en'
  return (
    <AiToolShell tool={tool} navigate={navigate}>
      <BackgroundRemoverTool
        modelSizeMb={168}
        modelNote={BG_MODEL_NOTE[noteKey]}
        navigate={navigate}
      />
    </AiToolShell>
  )
}

export function ObjectRemoverPage({
  tool,
  navigate,
  pendingUpload,
  onPendingUploadConsumed,
}: {
  tool: Tool
  navigate: (to: string) => void
  pendingUpload?: PendingUpload | null
  onPendingUploadConsumed?: () => void
}) {
  return (
    <AiToolShell tool={tool} navigate={navigate}>
      <ObjectRemoverTool
        variant="object"
        toolSlug="object-remover"
        navigate={navigate}
        pendingUpload={pendingUpload}
        onPendingUploadConsumed={onPendingUploadConsumed}
      />
    </AiToolShell>
  )
}

export function WatermarkRemoverPage({
  tool,
  navigate,
  pendingUpload,
  onPendingUploadConsumed,
}: {
  tool: Tool
  navigate: (to: string) => void
  pendingUpload?: PendingUpload | null
  onPendingUploadConsumed?: () => void
}) {
  return (
    <AiToolShell tool={tool} navigate={navigate}>
      <ObjectRemoverTool
        variant="watermark"
        toolSlug="watermark-remover"
        navigate={navigate}
        pendingUpload={pendingUpload}
        onPendingUploadConsumed={onPendingUploadConsumed}
      />
    </AiToolShell>
  )
}

export function PhotoRestorePage({
  tool,
  navigate,
  pendingUpload,
  onPendingUploadConsumed,
}: {
  tool: Tool
  navigate: (to: string) => void
  pendingUpload?: PendingUpload | null
  onPendingUploadConsumed?: () => void
}) {
  return (
    <AiToolShell tool={tool} navigate={navigate}>
      <PhotoRestoreTool
        navigate={navigate}
        pendingUpload={pendingUpload}
        onPendingUploadConsumed={onPendingUploadConsumed}
      />
    </AiToolShell>
  )
}

export function SmartCropPage({ tool, navigate }: { tool: Tool; navigate: (to: string) => void }) {
  return (
    <AiToolShell tool={tool} navigate={navigate}>
      <SmartCropTool />
    </AiToolShell>
  )
}
