'use client'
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
  const h1 = lang === 'en' ? tool.title : (entry?.name ?? tool.title)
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

export function BackgroundRemoverPage({ tool, navigate }: { tool: Tool; navigate: (to: string) => void }) {
  return (
    <AiToolShell tool={tool} navigate={navigate}>
      <BackgroundRemoverTool
        modelSizeMb={168}
        modelNote="First use downloads the RMBG-1.4 model (~168 MB). Cached locally for offline reuse."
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
