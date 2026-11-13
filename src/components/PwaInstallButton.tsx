'use client'
import { useEffect, useState } from 'react'
import { useI18n, type LangCode } from '@/src/i18n'
import { trackPwaInstallPrompt } from '@/src/lib/analytics'

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const COPY: Record<'en' | 'zh' | 'ko' | 'ru', { install: string; installed: string; tip: string }> = {
  en: { install: 'Install App (Offline Ready)', installed: 'Installed', tip: 'Works offline on flights & air-gapped PCs' },
  zh: { install: '安装桌面应用（离线可用）', installed: '已安装', tip: '断网/保密电脑也能直接打开即用' },
  ko: { install: '앱 설치 (오프라인 가능)', installed: '설치됨', tip: '비행기·오프라인 PC에서도 바로 사용' },
  ru: { install: 'Установить приложение', installed: 'Установлено', tip: 'Работает офлайн без интернета' },
}

function copyKey(lang: LangCode): 'en' | 'zh' | 'ko' | 'ru' {
  if (lang === 'zh-CN' || lang === 'zh-TW') return 'zh'
  if (lang === 'ko') return 'ko'
  if (lang === 'ru') return 'ru'
  return 'en'
}

export function PwaInstallButton() {
  const { lang } = useI18n()
  const labels = COPY[copyKey(lang)]
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const media = window.matchMedia('(display-mode: standalone)')
    if (media.matches || (window.navigator as Navigator & { standalone?: boolean }).standalone) {
      setInstalled(true)
    }
    const onBip = (event: Event) => {
      event.preventDefault()
      setDeferred(event as BeforeInstallPromptEvent)
      trackPwaInstallPrompt('available')
    }
    const onInstalled = () => {
      setInstalled(true)
      setDeferred(null)
      trackPwaInstallPrompt('installed')
    }
    window.addEventListener('beforeinstallprompt', onBip)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBip)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (installed) {
    return (
      <span className="pwa-install-btn installed" title={labels.tip}>
        ✓ {labels.installed}
      </span>
    )
  }

  if (!deferred) return null

  return (
    <button
      type="button"
      className="pwa-install-btn"
      title={labels.tip}
      onClick={async () => {
        trackPwaInstallPrompt('clicked')
        await deferred.prompt()
        const choice = await deferred.userChoice
        trackPwaInstallPrompt(choice.outcome)
        if (choice.outcome === 'accepted') setInstalled(true)
        setDeferred(null)
      }}
    >
      ⚡ {labels.install}
    </button>
  )
}
