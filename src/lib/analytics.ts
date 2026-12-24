'use client'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params ?? {})
    }
  } catch {
    // Analytics must never block local image workflows
  }
}

type InputSource = 'upload' | 'sample' | 'chain'

// Keep only the last input category per tool in this page. A blank canvas may
// produce an export without loading a file, so never infer an upload by default.
const inputByTool = new Map<string, InputSource>()

function sourceParams(toolSlug: string): Record<string, string> {
  const input_source = inputByTool.get(toolSlug)
  return input_source ? { input_source } : {}
}

export function trackToolFileLoaded(
  toolSlug: string,
  source: InputSource,
  fileType: string,
  fileSizeKb: number,
) {
  if (typeof window !== 'undefined') inputByTool.set(toolSlug, source)
  trackEvent('tool_file_loaded', {
    tool_slug: toolSlug,
    source,
    input_source: source,
    file_type: fileType || 'unknown',
    file_size_kb: Math.max(0, Math.round(fileSizeKb)),
  })
}

export function trackToolProcessComplete(
  toolSlug: string,
  durationMs: number,
  inputKb: number,
  outputKb: number,
  presetUsed: string,
) {
  trackEvent('tool_process_complete', {
    tool_slug: toolSlug,
    ...sourceParams(toolSlug),
    duration_ms: Math.max(0, Math.round(durationMs)),
    input_kb: Math.max(0, Math.round(inputKb)),
    output_kb: Math.max(0, Math.round(outputKb)),
    preset_used: presetUsed || 'default',
  })
}

/** GA4 Key Event: fires when user downloads a processed single file or ZIP archive. */
export function trackToolDownload(toolSlug: string, outputFormat: string, isBatch: boolean) {
  trackEvent('tool_download', {
    tool_slug: toolSlug,
    ...sourceParams(toolSlug),
    output_format: outputFormat,
    is_batch: isBatch,
  })
}

export function trackToolPresetClick(toolSlug: string, presetName: string) {
  trackEvent('tool_preset_click', {
    tool_slug: toolSlug,
    preset_name: presetName,
  })
}

export function trackToolChainClick(fromTool: string, toTool: string) {
  trackEvent('tool_chain_click', { from_tool: fromTool, to_tool: toTool })
}

export function trackPwaInstallPrompt(outcome: string) {
  trackEvent('pwa_install_prompt', { outcome })
}

export function trackBatchDownloadZip(fileCount: number, savedPercent: number) {
  trackEvent('batch_download_zip', { file_count: fileCount, saved_percent: savedPercent })
}

export function trackPrivacySealShare(toolSlug: string, method: 'copy' | 'native_share') {
  trackEvent('privacy_seal_share', { tool_slug: toolSlug, method })
}

export function trackLocalHistoryAction(action: 'open' | 'redownload' | 'chain' | 'shred') {
  trackEvent('local_history_action', { action })
}
