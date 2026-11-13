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
