'use client'
import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useI18n, useLangPath, type LangCode } from '@/src/i18n'
import {
  HISTORY_UPDATED_EVENT,
  listLocalHistory,
  shredLocalHistory,
  type LocalHistoryItem,
} from '@/src/lib/local-history'
import { blobToFile, queueWorkflowFiles } from '@/src/lib/workflow-chain'
import { trackLocalHistoryAction } from '@/src/lib/analytics'

const COPY: Record<'en' | 'zh' | 'zh-TW' | 'ja' | 'ko' | 'fr' | 'es' | 'pt' | 'ru' | 'hi' | 'id', {
  open: string
  title: string
  empty: string
  privacy: string
  shred: string
  shredConfirm: string
  download: string
  reopen: string
  close: string
}> = {
  en: {
    open: 'Local History',
    title: 'Recent Local History (Browser Only)',
    empty: 'No recent exports yet. Process an image and it will appear here privately.',
    privacy: 'Stored only in this browser via IndexedDB. NanoImage never sees these files.',
    shred: 'Shred All Forever',
    shredConfirm: 'Permanently delete all local history from this browser?',
    download: 'Download',
    reopen: 'Continue Editing',
    close: 'Close',
  },
  zh: {
    open: '本地历史',
    title: '最近导出（仅存本机浏览器）',
    empty: '暂无导出记录。处理完图片后，最多保留最近 5 张在本地 IndexedDB。',
    privacy: '数据仅保存在当前浏览器 IndexedDB，NanoImage 服务器永远看不到。',
    shred: '一键彻底粉碎/清空',
    shredConfirm: '确认永久删除本机全部本地历史？此操作不可恢复。',
    download: '重新下载',
    reopen: '继续编辑',
    close: '关闭',
  },
  'zh-TW': {
    open: '本機歷史',
    title: '最近匯出（僅存本機瀏覽器）',
    empty: '尚無匯出紀錄。處理完成後，最多保留最近 5 張於本機 IndexedDB。',
    privacy: '資料僅儲存在目前瀏覽器 IndexedDB，伺服器永遠看不到。',
    shred: '全部永久清除',
    shredConfirm: '確認永久刪除本機全部歷史紀錄？',
    download: '重新下載',
    reopen: '繼續編輯',
    close: '關閉',
  },
  ja: {
    open: 'ローカル履歴',
    title: '最近の書き出し（ブラウザ内のみ）',
    empty: '履歴はまだありません。画像を処理すると最大5件がローカルに保存されます。',
    privacy: 'このブラウザの IndexedDB のみに保存され、サーバーには一切送信されません。',
    shred: 'すべて完全削除',
    shredConfirm: 'このブラウザのローカル履歴をすべて完全に削除しますか？',
    download: 'ダウンロード',
    reopen: '編集を続ける',
    close: '閉じる',
  },
  fr: {
    open: 'Historique local',
    title: 'Exports récents (navigateur uniquement)',
    empty: 'Aucun export récent. Vos 5 derniers fichiers apparaissent ici en privé.',
    privacy: 'Stocké uniquement dans l’IndexedDB locale. NanoImage ne voit jamais vos fichiers.',
    shred: 'Tout effacer',
    shredConfirm: 'Supprimer définitivement tout l’historique local ?',
    download: 'Télécharger',
    reopen: 'Continuer l’édition',
    close: 'Fermer',
  },
  es: {
    open: 'Historial local',
    title: 'Exportaciones recientes (solo navegador)',
    empty: 'Aún no hay exportaciones. Procesa una imagen y aparecerá aquí de forma privada.',
    privacy: 'Guardado solo en el IndexedDB de este navegador. Nunca en nuestros servidores.',
    shred: 'Borrar todo',
    shredConfirm: '¿Eliminar permanentemente todo el historial local de este navegador?',
    download: 'Descargar',
    reopen: 'Seguir editando',
    close: 'Cerrar',
  },
  pt: {
    open: 'Histórico local',
    title: 'Exportações recentes (apenas navegador)',
    empty: 'Nenhuma exportação recente ainda. Seus arquivos ficam salvos apenas aqui.',
    privacy: 'Salvo somente no IndexedDB deste navegador. Nunca enviado a servidores.',
    shred: 'Apagar tudo',
    shredConfirm: 'Excluir permanentemente todo o histórico local deste navegador?',
    download: 'Baixar',
    reopen: 'Continuar editando',
    close: 'Fechar',
  },
  ko: {
    open: '로컬 기록',
    title: '최근 로컬 내보내기 (브라우저만)',
    empty: '아직 기록이 없습니다. 이미지를 처리하면 이 기기에만 최대 5개 저장됩니다.',
    privacy: 'IndexedDB에만 저장되며 NanoImage 서버는 파일을 절대 보지 않습니다.',
    shred: '전부 영구 삭제',
    shredConfirm: '이 브라우저의 로컬 기록을 모두 영구 삭제할까요?',
    download: '다시 받기',
    reopen: '이어서 편집',
    close: '닫기',
  },
  ru: {
    open: 'Локальная история',
    title: 'Недавние экспорты (только в браузере)',
    empty: 'Пока пусто. После обработки сюда попадут до 5 последних файлов.',
    privacy: 'Хранится только в IndexedDB этого браузера. Сервер NanoImage файлы не видит.',
    shred: 'Уничтожить всё',
    shredConfirm: 'Удалить всю локальную историю навсегда?',
    download: 'Скачать',
    reopen: 'Продолжить правку',
    close: 'Закрыть',
  },
  hi: {
    open: 'स्थानीय इतिहास',
    title: 'हाल के निर्यात (केवल ब्राउज़र में)',
    empty: 'अभी कोई हालिया फ़ाइल नहीं है। कोई इमेज प्रोसेस करने पर वह यहाँ निजी रूप से दिखेगी।',
    privacy: 'केवल इस ब्राउज़र के IndexedDB में सहेजा गया। NanoImage सर्वर इन्हें कभी नहीं देखता।',
    shred: 'सब हमेशा के लिए मिटाएं',
    shredConfirm: 'इस ब्राउज़र से सारा स्थानीय इतिहास स्थायी रूप से हटाएं?',
    download: 'डाउनलोड करें',
    reopen: 'एडिट जारी रखें',
    close: 'बंद करें',
  },
  id: {
    open: 'Riwayat Lokal',
    title: 'Riwayat Ekspor Terbaru (Hanya di Browser)',
    empty: 'Belum ada hasil ekspor. Proses gambar dan hasilnya akan tampil di sini secara pribadi.',
    privacy: 'Hanya disimpan di IndexedDB browser ini. Server NanoImage tidak pernah melihat file Anda.',
    shred: 'Hapus Permanen Semua',
    shredConfirm: 'Hapus semua riwayat lokal dari browser ini secara permanen?',
    download: 'Unduh',
    reopen: 'Lanjut Edit',
    close: 'Tutup',
  },
}

function copyKey(lang: LangCode): keyof typeof COPY {
  if (lang === 'zh-CN') return 'zh'
  if (lang === 'zh-TW' || lang === 'ja' || lang === 'ko' || lang === 'fr' || lang === 'es' || lang === 'pt' || lang === 'ru' || lang === 'hi' || lang === 'id') return lang
  return 'en'
}

function formatBytes(size: number) {
  if (size < 1024 * 1024) return `${Math.max(1, Math.round(size / 1024))} KB`
  return `${(size / 1024 / 1024).toFixed(2)} MB`
}

export function LocalHistoryDrawer({ navigate }: { navigate: (to: string) => void }) {
  const { lang } = useI18n()
  const lp = useLangPath()
  const labels = COPY[copyKey(lang)]
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<LocalHistoryItem[]>([])
  const [mounted, setMounted] = useState(false)

  const refresh = useCallback(async () => {
    setItems(await listLocalHistory())
  }, [])

  useEffect(() => {
    setMounted(true)
    void refresh()
    const onUpdate = () => void refresh()
    window.addEventListener(HISTORY_UPDATED_EVENT, onUpdate)
    return () => window.removeEventListener(HISTORY_UPDATED_EVENT, onUpdate)
  }, [refresh])

  useEffect(() => {
    if (open) {
      trackLocalHistoryAction('open')
      void refresh()
    }
  }, [open, refresh])

  const drawer = open && mounted ? createPortal(
    <div className="local-history-overlay" role="dialog" aria-modal="true" aria-label={labels.title}>
      <button type="button" className="local-history-backdrop" aria-label={labels.close} onClick={() => setOpen(false)} />
      <aside className="local-history-drawer">
        <header className="local-history-head">
          <div>
            <h2>{labels.title}</h2>
            <p>{labels.privacy}</p>
          </div>
          <button type="button" className="local-history-close" onClick={() => setOpen(false)}>{labels.close}</button>
        </header>

        {items.length === 0 ? (
          <p className="local-history-empty">{labels.empty}</p>
        ) : (
          <ul className="local-history-list">
            {items.map((item) => {
              const previewUrl = item.mimeType.startsWith('image/') ? URL.createObjectURL(item.blob) : ''
              return (
                <li key={item.id} className="local-history-item">
                  <div className="local-history-thumb">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt=""
                        onLoad={() => URL.revokeObjectURL(previewUrl)}
                      />
                    ) : (
                      <span>{item.name.split('.').pop()?.toUpperCase()}</span>
                    )}
                  </div>
                  <div className="local-history-meta">
                    <strong title={item.name}>{item.name}</strong>
                    <small>
                      {formatBytes(item.size)} · {item.toolSlug} · {new Date(item.createdAt).toLocaleString()}
                    </small>
                    <div className="local-history-actions">
                      <a
                        href={URL.createObjectURL(item.blob)}
                        download={item.name}
                        onClick={() => trackLocalHistoryAction('redownload')}
                      >
                        {labels.download}
                      </a>
                      {item.mimeType.startsWith('image/') && (
                        <button
                          type="button"
                          onClick={() => {
                            const file = blobToFile(item.blob, item.name)
                            queueWorkflowFiles([file], item.toolSlug, 'local-history')
                            trackLocalHistoryAction('chain')
                            setOpen(false)
                            navigate(`/${item.toolSlug}`)
                          }}
                        >
                          {labels.reopen}
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}

        <footer className="local-history-foot">
          <button
            type="button"
            className="local-history-shred"
            disabled={!items.length}
            onClick={async () => {
              if (!window.confirm(labels.shredConfirm)) return
              await shredLocalHistory()
              trackLocalHistoryAction('shred')
              setItems([])
            }}
          >
            🧨 {labels.shred}
          </button>
          <a href={lp('/privacy-policy')}>Privacy</a>
        </footer>
      </aside>
    </div>,
    document.body,
  ) : null

  return (
    <>
      <button
        type="button"
        className="local-history-trigger"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        📁 {labels.open}{items.length ? ` (${items.length})` : ''}
      </button>
      {drawer}
    </>
  )
}
