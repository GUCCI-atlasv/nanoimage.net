'use client'
import { useEffect, useState } from 'react'
import { useI18n, useLangPath, type LangCode } from '@/src/i18n'
import {
  blobToFile,
  canvasToFile,
  getRecommendedNextActions,
  queueWorkflowFiles,
} from '@/src/lib/workflow-chain'
import { saveToLocalHistory } from '@/src/lib/local-history'
import { trackPrivacySealShare, trackToolChainClick } from '@/src/lib/analytics'

const PANEL_COPY: Record<'en' | 'zh' | 'ko' | 'ru', {
  nextTitle: string
  nextHint: string
  sealText: string
  copyBtn: string
  copiedBtn: string
  shareBtn: string
}> = {
  en: {
    nextTitle: 'Next Recommended Actions (Zero Re-Upload)',
    nextHint: 'Continue editing this exact result in memory — no need to re-select your file:',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.',
    copyBtn: 'Copy Link',
    copiedBtn: 'Copied!',
    shareBtn: 'Recommend Tool',
  },
  zh: {
    nextTitle: '下一步智能建议（内存直传 · 免二次上传）',
    nextHint: '直接将当前处理结果无缝传递至下一款工具，无需重复拖拽文件：',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.（100% 本机处理 · 零服务端上传）',
    copyBtn: '复制工具链接',
    copiedBtn: '已复制！',
    shareBtn: '推荐给同事',
  },
  ko: {
    nextTitle: '다음 추천 작업 (재업로드 없이 바로 이동)',
    nextHint: '현재 결과물을 메모리에서 다음 도구로 즉시 전달합니다:',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.',
    copyBtn: '링크 복사',
    copiedBtn: '복사됨!',
    shareBtn: '도구 공유',
  },
  ru: {
    nextTitle: 'Следующее действие (без повторной загрузки)',
    nextHint: 'Передайте готовый файл сразу в другой инструмент прямо в памяти браузера:',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.',
    copyBtn: 'Копировать ссылку',
    copiedBtn: 'Скопировано!',
    shareBtn: 'Поделиться',
  },
}

function resolveCopyKey(lang: LangCode): 'en' | 'zh' | 'ko' | 'ru' {
  if (lang === 'zh-CN' || lang === 'zh-TW') return 'zh'
  if (lang === 'ko') return 'ko'
  if (lang === 'ru') return 'ru'
  return 'en'
}

export function PostProcessPanel({
  toolSlug,
  blob,
  canvas,
  fileName,
  navigate,
  canChainImage = true,
}: {
  toolSlug: string
  blob?: Blob | null
  canvas?: HTMLCanvasElement | null
  fileName?: string
  navigate?: (to: string) => void
  canChainImage?: boolean
}) {
  const { lang } = useI18n()
  const lp = useLangPath()
  const [copied, setCopied] = useState(false)
  const [chainingSlug, setChainingSlug] = useState<string | null>(null)
  const copy = PANEL_COPY[resolveCopyKey(lang)]
  const actions = getRecommendedNextActions(toolSlug, lang)
  const isImageBlob = !blob || (!fileName?.endsWith('.zip') && !fileName?.endsWith('.pdf') && blob.type !== 'application/pdf')

  // Automatically persist image/PDF output into the on-device IndexedDB history vault (max 5 items)
  useEffect(() => {
    const safeName = fileName || `nanoimage-${toolSlug}.png`
    if (blob) {
      void saveToLocalHistory({ blob, name: safeName, toolSlug })
      return
    }
    if (canvas) {
      canvas.toBlob((b) => {
        if (b) void saveToLocalHistory({ blob: b, name: safeName, toolSlug })
      }, 'image/png')
    }
  }, [blob, canvas, fileName, toolSlug])

  const handleChain = async (targetSlug: string) => {
    setChainingSlug(targetSlug)
    try {
      let file: File | null = null
      const safeName = fileName || `nanoimage-${toolSlug}.png`
      if (blob) {
        file = blobToFile(blob, safeName)
      } else if (canvas) {
        file = await canvasToFile(canvas, safeName, 'image/png')
      }
      trackToolChainClick(toolSlug, targetSlug)
      if (file) {
        queueWorkflowFiles([file], targetSlug, toolSlug)
      }
      if (navigate) {
        navigate(`/${targetSlug}`)
      } else if (typeof window !== 'undefined') {
        window.location.href = lp(`/${targetSlug}`)
      }
    } finally {
      setChainingSlug(null)
    }
  }

  const shareUrl = typeof window !== 'undefined'
    ? window.location.origin + lp(`/${toolSlug}`)
    : `https://nanoimage.net/${toolSlug}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`Processed 100% locally with NanoImage.net — No server touched. ${shareUrl}`)
      trackPrivacySealShare(toolSlug, 'copy')
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // ignore clipboard errors
    }
  }

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'NanoImage — 100% Local Image Tool',
          text: 'Processed 100% locally with NanoImage.net — No server touched.',
          url: shareUrl,
        })
        trackPrivacySealShare(toolSlug, 'native_share')
        return
      } catch {
        // user cancelled or unsupported, fall back to copy
      }
    }
    await handleCopy()
  }

  return (
    <div className="post-process-panel" role="region" aria-label={copy.nextTitle}>
      {canChainImage && isImageBlob && (blob || canvas) && (
        <div className="workflow-chain-box">
          <div className="workflow-chain-head">
            <strong>{copy.nextTitle}</strong>
            <span>{copy.nextHint}</span>
          </div>
          <div className="workflow-chain-actions">
            {actions.map((act) => (
              <button
                key={act.slug}
                type="button"
                className="workflow-chain-btn"
                disabled={chainingSlug === act.slug}
                onClick={() => void handleChain(act.slug)}
              >
                <span aria-hidden="true">{act.icon}</span>
                <span>{act.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="privacy-seal-card">
        <div className="privacy-seal-badge">
          <span className="privacy-seal-dot" aria-hidden="true">🛡️</span>
          <code>{copy.sealText}</code>
        </div>
        <div className="privacy-seal-btns">
          <button type="button" className="privacy-seal-btn" onClick={() => void handleCopy()}>
            {copied ? `✓ ${copy.copiedBtn}` : `🔗 ${copy.copyBtn}`}
          </button>
          <button type="button" className="privacy-seal-btn primary-seal" onClick={() => void handleNativeShare()}>
            📤 {copy.shareBtn}
          </button>
        </div>
      </div>
    </div>
  )
}
