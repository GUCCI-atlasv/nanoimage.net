'use client'
import { useI18n, type LangCode } from '@/src/i18n'
import type { DownloadProgress } from '../lib/runModel'

type Props = {
  progress: DownloadProgress | null
  /** e.g. "~45 MB" */
  modelNote: string
}

const LOADER_COPY: Record<'en' | 'zh' | 'ko' | 'ru' | 'hi' | 'id', { ready: string; downloading: string; cached: string }> = {
  en: { ready: '✓ Model ready', downloading: 'Downloading AI model…', cached: '· Cached for offline reuse after this download.' },
  zh: { ready: '✓ 模型已就绪', downloading: '正在下载 AI 模型…', cached: '· 下载后将缓存在本地，支持离线复用。' },
  ko: { ready: '✓ 모델 준비 완료', downloading: 'AI 모델 다운로드 중…', cached: '· 다운로드 후 오프라인에서도 재사용할 수 있도록 캐시됩니다.' },
  ru: { ready: '✓ Модель готова', downloading: 'Загрузка ИИ-модели…', cached: '· Кэшируется в браузере для офлайн-работы.' },
  hi: { ready: '✓ मॉडल तैयार है', downloading: 'AI मॉडल डाउनलोड हो रहा है…', cached: '· डाउनलोड के बाद ऑफ़लाइन उपयोग के लिए कैश हो जाएगा।' },
  id: { ready: '✓ Model siap', downloading: 'Mengunduh model AI…', cached: '· Disimpan di cache untuk penggunaan offline berikutnya.' },
}

function resolveLang(lang: LangCode): keyof typeof LOADER_COPY {
  if (lang === 'zh-CN' || lang === 'zh-TW') return 'zh'
  if (lang === 'ko' || lang === 'ru' || lang === 'hi' || lang === 'id') return lang
  return 'en'
}

export function ModelLoader({ progress, modelNote }: Props) {
  const { lang } = useI18n()
  const copy = LOADER_COPY[resolveLang(lang)]
  if (!progress) return null

  const pct = progress.percent
  const done = pct >= 100

  return (
    <div className="model-loader" role="status" aria-live="polite">
      <p className="loader-label">
        {done ? copy.ready : `${copy.downloading} ${pct}%`}
      </p>
      {!done && (
        <>
          <progress max={100} value={pct} aria-label={`Model download ${pct}%`} />
          <p className="loader-sub">
            {progress.loadedMb != null && progress.totalMb != null
              ? `${progress.loadedMb} / ${progress.totalMb} MB`
              : modelNote}
            {' '}{copy.cached}
          </p>
        </>
      )}
    </div>
  )
}
