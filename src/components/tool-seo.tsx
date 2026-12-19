'use client'
import { tools } from '@/src/data'
import { useI18n, useLangPath, type LangCode } from '@/src/i18n'

export function ToolFaqSection({ slug }: { slug: string }) {
  const { t } = useI18n()
  const faqs = t.faqs.items[slug]
  if (!faqs || faqs.length === 0) return null
  return (
    <section className="tool-faq-section">
      <h2 className="tool-faq-title">{t.faqs.title}</h2>
      <dl className="tool-faq-list">
        {faqs.map((item, i) => (
          <div key={i} className="tool-faq-item">
            <dt className="tool-faq-question">{item.q}</dt>
            <dd className="tool-faq-answer"><p>{item.a}</p></dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

const DEFAULT_STEPS_BY_LANG: Partial<Record<LangCode, { title: string; steps: [string, string, string] }>> = {
  en: {
    title: 'How It Works in 3 Private Steps',
    steps: [
      'Drop or select your image — files stay in browser memory and never upload to a server.',
      'Adjust quality, dimensions, or presets with instant on-device preview.',
      'Download your processed file immediately or chain into another NanoImage tool in one click.',
    ],
  },
  'zh-CN': {
    title: '三步本地极速处理指引',
    steps: [
      '拖入或选择图片 —— 文件仅在浏览器内存读取，绝不上传云端服务器。',
      '按需调节参数、预设或画质，实时预览处理前后效果。',
      '一键无水印下载到本地，或零延迟接力至下一款工具继续编辑。',
    ],
  },
  'zh-TW': {
    title: '三步本地極速處理指引',
    steps: [
      '拖入或選擇圖片 —— 檔案僅在瀏覽器記憶體讀取，絕不上傳雲端伺服器。',
      '依需求調整參數、預設或畫質，即時預覽處理前後效果。',
      '一鍵無浮水印下載至本機，或零延遲接力至下一款工具繼續編輯。',
    ],
  },
  ja: {
    title: 'プライバシー重視の3ステップ処理',
    steps: [
      '画像をドロップまたは選択 — ファイルはブラウザのメモリ内にとどまり、サーバーには送信されません。',
      '品質・サイズ・プリセットを調整しながらリアルタイムでプレビューできます。',
      '透かしなしで即座にダウンロード、またはワンクリックで次のツールへ引き継げます。',
    ],
  },
  ko: {
    title: '3단계 로컬 처리 가이드',
    steps: [
      '이미지를 드롭하거나 선택합니다 — 서버 업로드 없이 기기 메모리에서만 읽습니다.',
      '프리셋·화질·크기 옵션을 조정하고 실시간 미리보기로 확인합니다.',
      '워터마크 없이 즉시 저장하거나 다음 편집 도구로 원클릭 연결합니다.',
    ],
  },
  fr: {
    title: 'Comment ça marche en 3 étapes privées',
    steps: [
      'Déposez ou sélectionnez votre image — les fichiers restent dans la mémoire du navigateur sans jamais être envoyés sur un serveur.',
      'Ajustez la qualité, les dimensions ou les préréglages avec un aperçu instantané sur l’appareil.',
      'Téléchargez immédiatement votre fichier traité ou enchaînez vers un autre outil NanoImage en un clic.',
    ],
  },
  es: {
    title: 'Cómo funciona en 3 pasos privados',
    steps: [
      'Suelta o selecciona tu imagen: los archivos permanecen en la memoria del navegador y nunca se suben a un servidor.',
      'Ajusta la calidad, las dimensiones o los preajustes con vista previa instantánea en tu dispositivo.',
      'Descarga tu archivo procesado al instante o continúa con otra herramienta de NanoImage en un clic.',
    ],
  },
  pt: {
    title: 'Como funciona em 3 passos privados',
    steps: [
      'Solte ou selecione sua imagem — os arquivos permanecem na memória do navegador e nunca são enviados a um servidor.',
      'Ajuste a qualidade, dimensões ou predefinições com pré-visualização instantânea no dispositivo.',
      'Baixe o arquivo processado na hora ou siga para outra ferramenta NanoImage em um clique.',
    ],
  },
  ru: {
    title: 'Как это работает за 3 шага',
    steps: [
      'Выберите или перетащите файл — изображение остаётся в памяти браузера без отправки на сервер.',
      'Настройте параметры или выберите готовый пресет с мгновенным предпросмотром.',
      'Скачайте результат без водяных знаков или передайте в следующий инструмент в один клик.',
    ],
  },
  hi: {
    title: '3 निजी चरणों में यह कैसे काम करता है',
    steps: [
      'अपनी इमेज ड्रॉप करें या चुनें — फ़ाइलें ब्राउज़र मेमोरी में रहती हैं और सर्वर पर कभी अपलोड नहीं होतीं।',
      'त्वरित ऑन-डिवाइस प्रीव्यू के साथ क्वालिटी, आयाम या प्रीसेट समायोजित करें।',
      'अपनी प्रोसेस की गई फ़ाइल तुरंत डाउनलोड करें या एक क्लिक में अगले NanoImage टूल में भेजें।',
    ],
  },
  id: {
    title: 'Cara Kerja dalam 3 Langkah Pribadi',
    steps: [
      'Letakkan atau pilih gambar Anda — file tetap berada di memori browser dan tidak pernah diunggah ke server.',
      'Sesuaikan kualitas, dimensi, atau preset dengan pratinjau instan langsung di perangkat.',
      'Unduh hasil Anda segera atau lanjutkan ke alat NanoImage berikutnya dalam satu klik.',
    ],
  },
}

const PASSPORT_SPECS_ROWS = [
  { country: 'United States (Passport & Visa)', physical: '2 × 2 inch (51 × 51 mm)', pixels: '600 × 600 px (300 DPI)', bg: 'Plain White / Off-white', cap: '≤ 240 KB (State Dept)' },
  { country: 'US DV Green Card Lottery', physical: '2 × 2 inch (Square 1:1)', pixels: '600 × 600 px exact', bg: 'Plain White', cap: '≤ 240 KB JPG' },
  { country: 'Schengen Visa (EU Europe)', physical: '35 × 45 mm', pixels: '413 × 531 px (300 DPI)', bg: 'Light Grey / White', cap: '≤ 100–500 KB' },
  { country: 'United Kingdom (HMPO)', physical: '35 × 45 mm', pixels: '600 × 750 px min', bg: 'Plain Cream / Light Grey', cap: '50 KB – 10 MB' },
  { country: 'China Passport / Visa (小二寸)', physical: '33 × 48 mm', pixels: '390 × 567 px (300 DPI)', bg: 'Pure White', cap: '40 KB – 120 KB' },
  { country: 'India Passport / OCI Visa', physical: '2 × 2 inch (51 × 51 mm)', pixels: '600 × 600 px', bg: 'Plain White', cap: '20 KB – 300 KB' },
  { country: 'Canada Passport & Visa', physical: '50 × 70 mm (Visa: 35 × 45 mm)', pixels: '591 × 827 px (300 DPI)', bg: 'Plain White', cap: '≤ 4 MB (Online)' },
  { country: 'Japan / South Korea Passport', physical: '35 × 45 mm', pixels: '413 × 531 px (300 DPI)', bg: 'Plain White', cap: '≤ 100–500 KB' },
]

const REFERENCES_HEADING: Record<string, string> = {
  'zh-CN': '权威参考与技术标准',
  'zh-TW': '權威參考與技術標準',
  es: 'Referencias y estándares técnicos',
  fr: 'Références et spécifications techniques',
  ja: '参考資料と技術仕様',
  ko: '참고 자료 및 기술 표준',
  pt: 'Referências e padrões técnicos',
  ru: 'Справочные материалы и стандарты',
  hi: 'संदर्भ और तकनीकी विनिर्देश',
  id: 'Referensi & Spesifikasi Teknis',
  en: 'References & Technical Standards',
}

function renderBodyWithLinks(text: string, lp: (path: string) => string): React.ReactNode {
  if (!text || (!text.includes('[') || !text.includes(']('))) return text
  const parts: (string | React.ReactNode)[] = []
  const regex = /\[([^\]]+)\]\((\/[^)]+)\)/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }
    const label = match[1]
    const path = match[2]
    parts.push(
      <a href={lp(path)} key={`${match.index}-${path}`}>
        {label}
      </a>
    )
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }
  return parts
}

export function ToolSeoContent({ slug, hideRelated = false }: { slug: string; hideRelated?: boolean }) {
  const { t, lang } = useI18n()
  const lp = useLangPath()
  const tool = tools.find((item) => item.slug === slug)
  const categoryId = tool?.category
  const categoryHub = (t as { categoryHub?: { exploreCategory?: string } }).categoryHub
  const toolSections = (t.faqs as {
    toolSections?: Record<string, {
      introTitle?: string
      desc?: string
      blocks?: { title: string; body: string }[]
      tables?: { title: string; lead?: string; headers: string[]; rows: string[][] }[]
      comparisons?: {
        title: string
        lead?: string
        items: {
          beforeImage: string
          afterImage: string
          beforeLabel?: string
          afterLabel?: string
          alt: string
          caption: string
          settings: string
        }[]
      }
      howToTitle?: string
      howToStepNames?: string[]
      howTo?: string[]
      refs?: { label: string; url: string }[]
    }>
    relatedToolsTitle?: string
    relatedToolsHints?: Record<string, string>
    relatedToolsHintsByPage?: Record<string, Record<string, string>>
  }).toolSections
  const section = toolSections?.[slug]
  const relatedByPage = (t.faqs as {
    relatedToolsHintsByPage?: Record<string, Record<string, string>>
    relatedToolsHints?: Record<string, string>
    relatedToolsTitle?: string
  }).relatedToolsHintsByPage?.[slug]
  const relatedFallback = (t.faqs as {
    relatedToolsHints?: Record<string, string>
  }).relatedToolsHints
  const relatedEntries = relatedByPage ? Object.entries(relatedByPage) : []
  const toolsData = t.toolsData as Record<string, { name?: string; breadcrumbName?: string; description?: string }>
  const defaultSteps = DEFAULT_STEPS_BY_LANG[lang] ?? DEFAULT_STEPS_BY_LANG.en!
  const visualSteps = section?.howTo?.length ? section.howTo : defaultSteps.steps
  const howToHeading = section?.howToTitle ?? defaultSteps.title

  return (
    <section className="tool-seo-content" aria-label={`${toolsData[slug]?.breadcrumbName ?? toolsData[slug]?.name ?? slug} guide`}>
      {section?.introTitle ? <h2>{section.introTitle}</h2> : null}
      {section?.desc ? <p className="tool-seo-lead">{renderBodyWithLinks(section.desc, lp)}</p> : null}

      {/* 3-Step Visual Guide Card Strip (eliminates thin content & boosts scannability) */}
      <article className="tool-seo-block tool-visual-howto">
        <h2>{howToHeading}</h2>
        <div className="tool-howto-cards">
          {visualSteps.map((step, index) => (
            <div className="tool-howto-card" key={`${index}-${step.slice(0, 20)}`}>
              <span className="tool-howto-num">{index + 1}</span>
              <div>
                {section?.howToStepNames?.[index] ? (
                  <strong>{section.howToStepNames[index]}</strong>
                ) : null}
                <p>{renderBodyWithLinks(step, lp)}</p>
              </div>
            </div>
          ))}
        </div>
      </article>

      {section?.blocks?.map((block) => (
        <article className="tool-seo-block" key={block.title}>
          <h2>{block.title}</h2>
          <p>{renderBodyWithLinks(block.body, lp)}</p>
        </article>
      ))}

      {section?.tables?.map((table) => (
        <article className="tool-seo-block" key={table.title}>
          <h2>{table.title}</h2>
          {table.lead ? <p>{table.lead}</p> : null}
          <div className="article-table-wrapper">
            <table className="article-table">
              <thead>
                <tr>
                  {table.headers.map((header) => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>
                        {cellIndex === 0 ? <strong>{cell}</strong> : cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      ))}

      {section?.comparisons ? (
        <article className="tool-seo-block tool-comparisons-block">
          <h2>{section.comparisons.title}</h2>
          {section.comparisons.lead ? <p>{section.comparisons.lead}</p> : null}
          <div className="tool-comparisons-grid">
            {section.comparisons.items.map((item, idx) => (
              <figure className="comparison-card" key={idx}>
                <div className="comparison-images">
                  <div className="comparison-side">
                    <span className="comparison-tag">{item.beforeLabel ?? (lang === 'zh-CN' || lang === 'zh-TW' ? '处理前' : lang === 'es' ? 'Antes' : lang === 'fr' ? 'Avant' : 'Before')}</span>
                    <img src={item.beforeImage} alt={`Before: ${item.alt}`} width={400} height={260} loading="lazy" decoding="async" />
                  </div>
                  <div className="comparison-side">
                    <span className="comparison-tag after">{item.afterLabel ?? (lang === 'zh-CN' || lang === 'zh-TW' ? '处理后' : lang === 'es' ? 'Después' : lang === 'fr' ? 'Après' : 'After')}</span>
                    <img src={item.afterImage} alt={`After: ${item.alt}`} width={400} height={260} loading="lazy" decoding="async" />
                  </div>
                </div>
                <figcaption>
                  <strong>{item.caption}</strong>
                  <small>⚙️ {item.settings}</small>
                </figcaption>
              </figure>
            ))}
          </div>
        </article>
      ) : null}

      {slug === 'passport-photo' && !section?.tables?.length && (
        <article className="tool-seo-block" id="official-passport-dimensions">
          <h2>
            {lang === 'zh-CN'
              ? '2026 各国护照、签证与绿卡抽签标准尺寸速查表'
              : lang === 'hi'
              ? '2026 आधिकारिक पासपोर्ट, वीज़ा और DV लॉटरी फ़ोटो साइज चार्ट'
              : lang === 'id'
              ? 'Tabel Ukuran Resmi Foto Paspor, Visa & Lotere DV 2026'
              : '2026 Official Passport, Visa & DV Lottery Photo Size Chart'}
          </h2>
          <p>
            {lang === 'zh-CN'
              ? '提交电子签证或打印证件照前，请核对目标国家/地区的物理尺寸、像素分辨率（300 DPI）、背景底色与文件大小上限：'
              : lang === 'hi'
              ? 'एक्सपोर्ट करने से पहले प्रिंट आयाम, 300 DPI पिक्सेल रिज़ॉल्यूशन, बैकग्राउंड रंग और ऑनलाइन पोर्टल की KB सीमा जांच लें:'
              : lang === 'id'
              ? 'Periksa dimensi cetak, resolusi piksel 300 DPI, warna latar, dan batas KB portal resmi sebelum mengekspor:'
              : 'Verify physical print dimensions, 300 DPI pixel resolution, background color, and online portal KB limits before exporting:'}
          </p>
          <div className="article-table-wrapper">
            <table className="article-table">
              <thead>
                <tr>
                  <th>Country / Document</th>
                  <th>Physical Size</th>
                  <th>Pixels (300 DPI)</th>
                  <th>Background</th>
                  <th>Portal Size Cap</th>
                </tr>
              </thead>
              <tbody>
                {PASSPORT_SPECS_ROWS.map((row) => (
                  <tr key={row.country}>
                    <td><strong>{row.country}</strong></td>
                    <td>{row.physical}</td>
                    <td>{row.pixels}</td>
                    <td>{row.bg}</td>
                    <td>{row.cap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      )}

      {!hideRelated && relatedEntries.length ? (
        <article className="tool-seo-block">
          <h2>{(t.faqs as { relatedToolsTitle?: string }).relatedToolsTitle ?? 'Related Image Tools'}</h2>
          <div className="tool-related-grid">
            {relatedEntries.map(([relatedSlug, hint]) => (
              <a href={lp(`/${relatedSlug}`)} key={relatedSlug}>
                <strong>{toolsData[relatedSlug]?.breadcrumbName ?? toolsData[relatedSlug]?.name ?? relatedSlug}</strong>
                <span>{hint || relatedFallback?.[relatedSlug] || tools.find((tool) => tool.slug === relatedSlug)?.description}</span>
              </a>
            ))}
          </div>
        </article>
      ) : null}
      {section?.refs?.length ? (
        <article className="tool-seo-block">
          <h2>{REFERENCES_HEADING[lang] ?? 'References & Technical Standards'}</h2>
          <ul className="tool-seo-reference-list">
            {section.refs.map((ref) => <li key={ref.url}><a href={ref.url} rel="noopener noreferrer" target="_blank">{ref.label}</a></li>)}
          </ul>
        </article>
      ) : null}
      {categoryId ? (
        <article className="tool-seo-block tool-seo-category-link">
          <h2>{categoryHub?.exploreCategory ?? 'Explore more tools in this category'}</h2>
          <p>
            <a href={lp(`/tools/${categoryId}`)}>
              {(t.categories as Record<string, { title?: string }>)?.[categoryId]?.title ?? categoryId}
            </a>
            {' · '}
            <a href={lp('/tools')}>
              {lang === 'zh-CN'
                ? '浏览全部工具目录'
                : lang === 'zh-TW'
                ? '瀏覽全部工具目錄'
                : lang === 'ja'
                ? '全ツール一覧を見る'
                : lang === 'ko'
                ? '전체 도구 디렉토리 보기'
                : lang === 'fr'
                ? 'Parcourir tous les outils'
                : lang === 'es'
                ? 'Explorar todas las herramientas'
                : lang === 'pt'
                ? 'Explorar todas as ferramentas'
                : lang === 'ru'
                ? 'Смотреть все инструменты'
                : lang === 'hi'
                ? 'सभी टूल निर्देशिका देखें'
                : lang === 'id'
                ? 'Jelajahi Direktori Semua Alat'
                : 'Browse All Tools Directory'}
            </a>
          </p>
        </article>
      ) : null}
    </section>
  )
}
