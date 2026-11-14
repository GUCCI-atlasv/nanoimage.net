'use client'
import { useEffect, useMemo, useState } from 'react'
import { useI18n, useLangPath, type LangCode } from '@/src/i18n'
import {
  blobToFile,
  canvasToFile,
  getRecommendedNextActions,
  queueWorkflowFiles,
} from '@/src/lib/workflow-chain'
import { saveToLocalHistory } from '@/src/lib/local-history'
import { trackPrivacySealShare, trackToolChainClick } from '@/src/lib/analytics'

const PANEL_COPY: Record<'en' | 'zh' | 'zh-TW' | 'ja' | 'ko' | 'fr' | 'es' | 'pt' | 'ru' | 'hi' | 'id', {
  nextTitle: string
  nextHint: string
  sealText: string
  copyBtn: string
  copiedBtn: string
  shareBtn: string
  estSave: (pct: number) => string
}> = {
  en: {
    nextTitle: 'Next Recommended Actions (Zero Re-Upload)',
    nextHint: 'Continue editing this exact result in memory — no need to re-select your file:',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.',
    copyBtn: 'Copy Link',
    copiedBtn: 'Copied!',
    shareBtn: 'Recommend Tool',
    estSave: (pct) => `~${pct}% smaller`,
  },
  zh: {
    nextTitle: '下一步智能建议（内存直传 · 免二次上传）',
    nextHint: '直接将当前处理结果无缝传递至下一款工具，无需重复拖拽文件：',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.（100% 本机处理 · 零服务端上传）',
    copyBtn: '复制工具链接',
    copiedBtn: '已复制！',
    shareBtn: '推荐给同事',
    estSave: (pct) => `预计再省 ~${pct}%`,
  },
  'zh-TW': {
    nextTitle: '下一步智慧建議（記憶體直傳 · 免重複上傳）',
    nextHint: '直接將目前處理結果傳遞至下一款工具，無需重新選擇檔案：',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.（100% 本機處理 · 零伺服器上傳）',
    copyBtn: '複製工具連結',
    copiedBtn: '已複製！',
    shareBtn: '推薦工具',
    estSave: (pct) => `預計再省 ~${pct}%`,
  },
  ja: {
    nextTitle: '次の推奨アクション（再アップロード不要）',
    nextHint: 'この結果をメモリからそのまま次のツールへ引き継げます：',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.',
    copyBtn: 'リンクをコピー',
    copiedBtn: 'コピーしました',
    shareBtn: 'ツールを共有',
    estSave: (pct) => `さらに約${pct}%削減`,
  },
  fr: {
    nextTitle: 'Actions suivantes recommandées (sans réimport)',
    nextHint: 'Poursuivez l’édition directement depuis la mémoire du navigateur :',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.',
    copyBtn: 'Copier le lien',
    copiedBtn: 'Copié !',
    shareBtn: 'Partager l’outil',
    estSave: (pct) => `~${pct}% plus léger`,
  },
  es: {
    nextTitle: 'Siguientes acciones recomendadas (sin volver a subir)',
    nextHint: 'Sigue editando este resultado directamente en memoria sin reelegir archivo:',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.',
    copyBtn: 'Copiar enlace',
    copiedBtn: '¡Copiado!',
    shareBtn: 'Recomendar',
    estSave: (pct) => `~${pct}% más ligero`,
  },
  pt: {
    nextTitle: 'Próximas ações recomendadas (sem reenvio)',
    nextHint: 'Continue editando este resultado direto na memória sem selecionar de novo:',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.',
    copyBtn: 'Copiar link',
    copiedBtn: 'Copiado!',
    shareBtn: 'Recomendar',
    estSave: (pct) => `~${pct}% menor`,
  },
  ko: {
    nextTitle: '다음 추천 작업 (재업로드 없이 바로 이동)',
    nextHint: '현재 결과물을 메모리에서 다음 도구로 즉시 전달합니다:',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.',
    copyBtn: '링크 복사',
    copiedBtn: '복사됨!',
    shareBtn: '도구 공유',
    estSave: (pct) => `약 ${pct}% 추가 절감`,
  },
  ru: {
    nextTitle: 'Следующее действие (без повторной загрузки)',
    nextHint: 'Передайте готовый файл сразу в другой инструмент прямо в памяти браузера:',
    sealText: 'Processed 100% locally with NanoImage.net — No server touched.',
    copyBtn: 'Копировать ссылку',
    copiedBtn: 'Скопировано!',
    shareBtn: 'Поделиться',
    estSave: (pct) => `ещё −${pct}%`,
  },
  hi: {
    nextTitle: 'अगले अनुशंसित कदम (दोबारा अपलोड की ज़रूरत नहीं)',
    nextHint: 'इसी परिणाम को सीधे मेमोरी में अगले टूल में भेजें — फ़ाइल दोबारा चुनने की ज़रूरत नहीं:',
    sealText: 'NanoImage.net पर 100% स्थानीय रूप से प्रोसेस — कोई सर्वर संपर्क नहीं।',
    copyBtn: 'लिंक कॉपी करें',
    copiedBtn: 'कॉपी हो गया!',
    shareBtn: 'टूल साझा करें',
    estSave: (pct) => `~${pct}% छोटा`,
  },
  id: {
    nextTitle: 'Langkah Berikutnya yang Disarankan (Tanpa Unggah Ulang)',
    nextHint: 'Lanjutkan mengedit hasil ini langsung dari memori — tidak perlu pilih ulang file:',
    sealText: 'Diproses 100% lokal di NanoImage.net — Tanpa sentuh server.',
    copyBtn: 'Salin Tautan',
    copiedBtn: 'Tersalin!',
    shareBtn: 'Bagikan Alat',
    estSave: (pct) => `~${pct}% lebih kecil`,
  },
}

function resolveCopyKey(lang: LangCode): 'en' | 'zh' | 'zh-TW' | 'ja' | 'ko' | 'fr' | 'es' | 'pt' | 'ru' | 'hi' | 'id' {
  if (lang === 'zh-CN') return 'zh'
  if (lang === 'zh-TW' || lang === 'ja' || lang === 'ko' || lang === 'fr' || lang === 'es' || lang === 'pt' || lang === 'ru' || lang === 'hi' || lang === 'id') return lang
  return 'en'
}

export function PostProcessPanel({
  toolSlug,
  blob,
  canvas,
  fileName,
  files,
  navigate,
  canChainImage = true,
}: {
  toolSlug: string
  blob?: Blob | null
  canvas?: HTMLCanvasElement | null
  fileName?: string
  files?: File[]
  navigate?: (to: string) => void
  canChainImage?: boolean
}) {
  const { lang } = useI18n()
  const lp = useLangPath()
  const [copied, setCopied] = useState(false)
  const [chainingSlug, setChainingSlug] = useState<string | null>(null)
  const [webpSavingsPct, setWebpSavingsPct] = useState<number | null>(null)
  const copy = PANEL_COPY[resolveCopyKey(lang)]
  const actions = useMemo(() => getRecommendedNextActions(toolSlug, lang), [toolSlug, lang])
  const suggestsWebp = actions.some((a) => a.slug === 'convert-to-webp')
  const hasFiles = Boolean(files && files.length > 0)
  const isImageBlob =
    hasFiles ||
    !blob ||
    (!fileName?.endsWith('.zip') && !fileName?.endsWith('.pdf') && blob.type !== 'application/pdf')

  // Compute lightweight WebP size savings estimate when output is PNG or JPEG
  useEffect(() => {
    setWebpSavingsPct(null)
    const candidate = files?.[0] ?? blob
    if (!candidate || candidate.size < 12 * 1024 || candidate.size > 15 * 1024 * 1024) return
    if (candidate.type === 'image/webp' || candidate.type === 'image/gif' || candidate.type === 'application/pdf') return
    if (!suggestsWebp) return

    let cancelled = false
    ;(async () => {
      try {
        const bmp = await createImageBitmap(candidate)
        if (cancelled) {
          bmp.close?.()
          return
        }
        const c = document.createElement('canvas')
        c.width = bmp.width
        c.height = bmp.height
        c.getContext('2d')!.drawImage(bmp, 0, 0)
        bmp.close?.()
        c.toBlob(
          (wb) => {
            if (cancelled || !wb) return
            const saved = Math.round((1 - wb.size / candidate.size) * 100)
            if (saved >= 12 && saved <= 90) setWebpSavingsPct(saved)
          },
          'image/webp',
          0.82,
        )
      } catch {
        // ignore estimation errors
      }
    })()

    return () => {
      cancelled = true
    }
  }, [blob, files, suggestsWebp])

  // Automatically persist image/PDF output into the on-device IndexedDB history vault (max 5 items)
  useEffect(() => {
    const safeName = fileName || files?.[0]?.name || `nanoimage-${toolSlug}.png`
    const primaryBlob = blob ?? files?.[0]
    if (primaryBlob) {
      void saveToLocalHistory({ blob: primaryBlob, name: safeName, toolSlug })
      return
    }
    if (canvas) {
      canvas.toBlob((b) => {
        if (b) void saveToLocalHistory({ blob: b, name: safeName, toolSlug })
      }, 'image/png')
    }
  }, [blob, canvas, fileName, files, toolSlug])

  const handleChain = async (targetSlug: string) => {
    setChainingSlug(targetSlug)
    try {
      let handoffFiles: File[] = []
      if (files && files.length > 0) {
        handoffFiles = files
      } else {
        const safeName = fileName || `nanoimage-${toolSlug}.png`
        if (blob) {
          handoffFiles = [blobToFile(blob, safeName)]
        } else if (canvas) {
          handoffFiles = [await canvasToFile(canvas, safeName, 'image/png')]
        }
      }
      trackToolChainClick(toolSlug, targetSlug)
      if (handoffFiles.length) {
        queueWorkflowFiles(handoffFiles, targetSlug, toolSlug)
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
      {canChainImage && isImageBlob && (hasFiles || blob || canvas) && (
        <div className="workflow-chain-box">
          <div className="workflow-chain-head">
            <strong>{copy.nextTitle}</strong>
            <span>{copy.nextHint}</span>
          </div>
          <div className="workflow-chain-actions">
            {actions.map((act) => {
              const extra =
                act.slug === 'convert-to-webp' && webpSavingsPct
                  ? ` (${copy.estSave(webpSavingsPct)})`
                  : ''
              return (
                <button
                  key={act.slug}
                  type="button"
                  className="workflow-chain-btn"
                  disabled={chainingSlug === act.slug}
                  onClick={() => void handleChain(act.slug)}
                >
                  <span aria-hidden="true">{act.icon}</span>
                  <span>
                    {act.label}
                    {extra}
                  </span>
                </button>
              )
            })}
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
