'use client'
import { categories, tools, blogPosts } from '@/src/data'
import { useI18n, useLangPath, type LangCode } from '@/src/i18n'
import { LANG_TO_URL } from '@/lib/i18n-utils'
import { isBlogLangAvailable } from '@/lib/blog-langs'
import { HomeIcon, HOME_TOOL_ICON_MAP, toolIconMap, categoryIconMap } from '@/src/shared/tool-icons'
import { Breadcrumbs } from '@/src/shared/breadcrumbs'

const DIRECTORY_COPY: Partial<Record<LangCode, {
  title: string
  subtitle: string
  highIntentTitle: string
  highIntentDesc: string
  allCategoriesTitle: string
  guidesTitle: string
  languagesTitle: string
}>> = {
  en: {
    title: 'All Free Browser Image Tools Directory',
    subtitle: 'Every NanoImage tool runs 100% locally in your browser via Canvas, WebAssembly, and WebGPU — zero server uploads, no account required, free forever.',
    highIntentTitle: 'Popular High-Intent Preset Workflows',
    highIntentDesc: 'Jump straight into pre-configured tools built for strict upload size limits, Discord caps, and official photo compliance.',
    allCategoriesTitle: 'Browse Tools by Category',
    guidesTitle: 'Featured Image Optimization & Privacy Guides',
    languagesTitle: 'Core Supported Languages',
  },
  'zh-CN': {
    title: '全部免费本地图片工具目录（HTML 导航地图）',
    subtitle: 'NanoImage 全系工具 100% 基于浏览器 Canvas、WebAssembly 与端侧 WebGPU 本地运行 —— 无需上传服务器、无需注册账号、永久免费。',
    highIntentTitle: '高频刚需参数与合规预设入口',
    highIntentDesc: '针对报名系统 KB 限制、Discord 8MB 动图上限、标准证件照与无损 WebP 转码的一键直达工具。',
    allCategoriesTitle: '按功能分类浏览全部工具',
    guidesTitle: '精选图片优化与隐私保护指南',
    languagesTitle: '核心多语言版本',
  },
  'zh-TW': {
    title: '全部免費本地圖片工具目錄（HTML 導覽地圖）',
    subtitle: 'NanoImage 全系列工具 100% 基於瀏覽器 Canvas、WebAssembly 與裝置端 WebGPU 本地執行 —— 無需上傳伺服器、無需註冊帳號、永久免費。',
    highIntentTitle: '高頻參數與合規預設入口',
    highIntentDesc: '針對報名系統 KB 限制、證件照規範與無損 WebP 轉檔的一鍵直達工具。',
    allCategoriesTitle: '依功能分類瀏覽全部工具',
    guidesTitle: '精選圖片優化與隱私保護指南',
    languagesTitle: '支援語言版本',
  },
  ja: {
    title: '無料ブラウザ画像ツール全一覧（ディレクトリ）',
    subtitle: 'NanoImageのすべてのツールはブラウザ内の Canvas / WebAssembly / WebGPU で100%ローカル動作します。アップロード不要・登録不要・完全無料。',
    highIntentTitle: '人気の目的別プリセット・ツール',
    highIntentDesc: '厳格なファイルサイズ制限、証明写真規格、高速WebP変換などに即座にアクセスできます。',
    allCategoriesTitle: 'カテゴリ別にすべてのツールを見る',
    guidesTitle: '画像最適化・プライバシーガイド',
    languagesTitle: '対応言語一覧',
  },
  fr: {
    title: 'Annuaire complet des outils image gratuits (100 % navigateur)',
    subtitle: 'Chaque outil NanoImage fonctionne 100 % localement via Canvas, WebAssembly et WebGPU — sans téléversement serveur, sans inscription, gratuit à vie.',
    highIntentTitle: 'Outils populaires à haute intention',
    highIntentDesc: 'Accédez directement aux flux préconfigurés pour limites de poids, photos d’identité et conversion WebP.',
    allCategoriesTitle: 'Parcourir les outils par catégorie',
    guidesTitle: 'Guides d’optimisation et de confidentialité',
    languagesTitle: 'Langues disponibles',
  },
  es: {
    title: 'Directorio completo de herramientas de imagen gratis',
    subtitle: 'Cada herramienta NanoImage funciona 100 % en local en tu navegador mediante Canvas, WebAssembly y WebGPU — sin subidas ni cuentas.',
    highIntentTitle: 'Flujos populares y preajustes clave',
    highIntentDesc: 'Accede al instante a herramientas listas para límites estrictos de KB, foto de pasaporte y WebP.',
    allCategoriesTitle: 'Explorar herramientas por categoría',
    guidesTitle: 'Guías destacadas de optimización y privacidad',
    languagesTitle: 'Idiomas disponibles',
  },
  pt: {
    title: 'Diretório completo de ferramentas de imagem gratuitas',
    subtitle: 'Cada ferramenta NanoImage roda 100% localmente no seu navegador via Canvas, WebAssembly e WebGPU — sem upload, sem conta e grátis.',
    highIntentTitle: 'Fluxos populares e predefinições',
    highIntentDesc: 'Acesse direto ferramentas prontas para limites rígidos de KB, foto de passaporte e conversão WebP.',
    allCategoriesTitle: 'Explorar ferramentas por categoria',
    guidesTitle: 'Guias em destaque de otimização e privacidade',
    languagesTitle: 'Idiomas disponíveis',
  },
  ko: {
    title: '전체 무료 브라우저 이미지 도구 디렉토리',
    subtitle: '모든 NanoImage 도구는 브라우저 내에서 100% 로컬로 작동합니다 — 서버 업로드 없음, 회원가입 불필요, 평생 무료.',
    highIntentTitle: '인기 맞춤 용량 및 규격 프리셋 도구',
    highIntentDesc: '엄격한 파일 용량 제한, Discord GIF 제한, 여권 사진 규격을 위한 원클릭 도구 모음.',
    allCategoriesTitle: '카테고리별 전체 도구 보기',
    guidesTitle: '추천 이미지 최적화 및 개인정보 보호 가이드',
    languagesTitle: '지원 언어 바로가기',
  },
  ru: {
    title: 'Каталог всех бесплатных браузерных инструментов NanoImage',
    subtitle: 'Все инструменты NanoImage работают на 100% локально в вашем браузере — без загрузки на сервер, без аккаунта и водяных знаков.',
    highIntentTitle: 'Популярные пресеты под строгие лимиты',
    highIntentDesc: 'Быстрые инструменты для сжатия до 100 КБ, GIF для Discord до 8 МБ, фото на паспорт и конвертации в WebP.',
    allCategoriesTitle: 'Все инструменты по категориям',
    guidesTitle: 'Полезные руководства по оптимизации и приватности',
    languagesTitle: 'Основные языковые версии',
  },
  hi: {
    title: 'सभी मुफ़्त ब्राउज़र इमेज टूल निर्देशिका',
    subtitle: 'हर NanoImage टूल Canvas, WebAssembly और WebGPU के ज़रिए 100% आपके ब्राउज़र में स्थानीय रूप से चलता है — शून्य सर्वर अपलोड, बिना खाता, हमेशा मुफ़्त।',
    highIntentTitle: 'लोकप्रिय हाई-इंटेंट प्रीसेट वर्कफ़्लो',
    highIntentDesc: 'सरकारी पोर्टल KB सीमाओं, Discord GIF सीमा और आधिकारिक पासपोर्ट फ़ोटो मानकों के लिए पहले से तैयार टूल।',
    allCategoriesTitle: 'श्रेणी के अनुसार सभी टूल देखें',
    guidesTitle: 'प्रमुख इमेज ऑप्टिमाइज़ेशन और गोपनीयता गाइड',
    languagesTitle: 'प्रमुख समर्थित भाषाएँ',
  },
  id: {
    title: 'Direktori Semua Alat Gambar Browser Gratis',
    subtitle: 'Setiap alat NanoImage berjalan 100% lokal di browser Anda via Canvas, WebAssembly, dan WebGPU — tanpa unggah server, tanpa akun, gratis selamanya.',
    highIntentTitle: 'Alur Kerja Preset Populer & Kepatuhan',
    highIntentDesc: 'Langsung gunakan alat siap pakai untuk batas ukuran unggahan ketat, batas Discord, dan ukuran pasfoto resmi.',
    allCategoriesTitle: 'Jelajahi Alat per Kategori',
    guidesTitle: 'Panduan Unggulan Optimasi & Privasi Gambar',
    languagesTitle: 'Bahasa Utama yang Didukung',
  },
}

const HIGH_INTENT_LINKS: Array<{
  slug: string
  badge: string
  fallbackTitle: string
  fallbackDesc: string
}> = [
  {
    slug: 'heic-to-jpg',
    badge: 'Batch 50 · No Upload',
    fallbackTitle: 'HEIC to JPG Converter',
    fallbackDesc: 'Batch convert up to 50 iPhone .heic/.heif photos to JPG or PNG locally while stripping GPS metadata.',
  },
  {
    slug: 'background-remover',
    badge: 'On-Device AI',
    fallbackTitle: 'AI Background Remover',
    fallbackDesc: 'Remove portrait and product backgrounds locally via WebGPU/WASM RMBG-1.4.',
  },
  {
    slug: 'avif-to-png',
    badge: 'Lossless Alpha',
    fallbackTitle: 'AVIF to PNG Converter',
    fallbackDesc: 'Convert Chrome/web AVIF files to lossless transparent PNG for Figma, Photoshop, and Office.',
  },
  {
    slug: 'watermark-remover',
    badge: 'Brush + Box',
    fallbackTitle: 'Free Watermark & Stamp Remover',
    fallbackDesc: 'Erase camera timestamps, corner logos, and proof marks locally with brush or rectangle selection.',
  },
  {
    slug: 'compress-gif-for-discord',
    badge: 'Discord 8MB / 25MB',
    fallbackTitle: 'Compress GIF for Discord',
    fallbackDesc: 'Shrink animated GIFs under Discord 8MB free, 25MB Nitro Basic, or 256KB emoji caps locally.',
  },
  {
    slug: 'compress-image-to-100kb',
    badge: '100KB Cap',
    fallbackTitle: 'Compress Image to 100KB',
    fallbackDesc: 'Auto-fit government portals, exam forms, and job application photo limits.',
  },
  {
    slug: 'passport-photo',
    badge: '2×2" / 35×45mm',
    fallbackTitle: 'Passport & Visa Photo Maker',
    fallbackDesc: 'US 2×2 inch, Schengen 35×45mm, DV Lottery 600×600px, and white background presets.',
  },
  {
    slug: 'png-to-webp',
    badge: 'Web Speed',
    fallbackTitle: 'PNG to WebP Converter',
    fallbackDesc: 'Preserve transparency while cutting web asset file sizes by 60–80%.',
  },
  {
    slug: 'remove-exif',
    badge: 'Zero Upload',
    fallbackTitle: 'Remove EXIF & GPS Metadata',
    fallbackDesc: 'Wipe hidden camera serials and GPS coordinates before sharing photos online.',
  },
]

export function ToolsDirectoryPage({ navigate }: { navigate: (to: string) => void }) {
  const { t, lang } = useI18n()
  const lp = useLangPath()
  const copy = DIRECTORY_COPY[lang] ?? DIRECTORY_COPY.en!
  const toolsData = t.toolsData as Record<string, { name?: string; description?: string }>
  const catI18n = t.categories as Record<string, { title?: string; description?: string }>
  const activeTools = tools.filter((tool) => !tool.deprecated)
  const urlLang = LANG_TO_URL[lang]
  const topGuides = [...blogPosts]
    .filter((post) => !urlLang || isBlogLangAvailable(urlLang, post.slug))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6)

  return (
    <section className="page tools-directory-page">
      <Breadcrumbs current={t.nav?.tools ?? 'Tools'} navigate={navigate} />

      <header className="tools-directory-hero">
        <h1>{copy.title}</h1>
        <p>{copy.subtitle}</p>
      </header>

      <section className="tools-directory-section" aria-labelledby="high-intent-heading">
        <h2 id="high-intent-heading">{copy.highIntentTitle}</h2>
        <p className="tools-directory-lead">{copy.highIntentDesc}</p>
        <div className="tools-directory-grid high-intent-grid">
          {HIGH_INTENT_LINKS.map((item) => {
            const toolObj = activeTools.find((x) => x.slug === item.slug)
            const name = toolsData[item.slug]?.name ?? toolObj?.name ?? item.fallbackTitle
            const desc = toolsData[item.slug]?.description ?? toolObj?.description ?? item.fallbackDesc
            return (
              <a key={item.slug} href={lp(`/${item.slug}`)} className="tools-directory-card featured">
                <div className="tools-directory-card-top">
                  <strong>{name}</strong>
                  <span className="tools-directory-badge">{item.badge}</span>
                </div>
                <p>{desc}</p>
              </a>
            )
          })}
        </div>
      </section>

      <section className="tools-directory-section" aria-labelledby="categories-heading">
        <h2 id="categories-heading">{copy.allCategoriesTitle} ({activeTools.length})</h2>
        {categories.map((cat) => {
          const catTools = activeTools.filter((tool) => tool.category === cat.id)
          if (!catTools.length) return null
          const catTitle = catI18n?.[cat.id]?.title ?? cat.title
          const catDesc = catI18n?.[cat.id]?.description ?? cat.description
          return (
            <div key={cat.id} className="tools-directory-cat-block" id={`cat-${cat.id}`}>
              <div className="tools-directory-cat-head">
                <div>
                  <h3>
                    <a href={lp(`/tools/${cat.id}`)}>{catTitle}</a>
                  </h3>
                  <p>{catDesc}</p>
                </div>
                <a className="tools-directory-cat-link" href={lp(`/tools/${cat.id}`)}>
                  {t.nav?.viewAllInCategory ?? 'Category Hub'} →
                </a>
              </div>
              <div className="tools-directory-grid">
                {catTools.map((tool) => {
                  const iconSrc = HOME_TOOL_ICON_MAP[tool.slug]
                  const name = toolsData[tool.slug]?.name ?? tool.name
                  const desc = toolsData[tool.slug]?.description ?? tool.description
                  return (
                    <a key={tool.slug} href={lp(`/${tool.slug}`)} className="tools-directory-card">
                      <span className="tools-directory-icon">
                        {iconSrc ? (
                          <img src={iconSrc} alt="" width={36} height={36} loading="lazy" decoding="async" />
                        ) : (
                          <HomeIcon name={toolIconMap[tool.slug] ?? categoryIconMap[tool.category] ?? 'file'} />
                        )}
                      </span>
                      <div>
                        <strong>
                          {name}
                          {tool.badge ? <em>{tool.badge}</em> : null}
                        </strong>
                        <p>{desc}</p>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          )
        })}
      </section>

      <section className="tools-directory-section" aria-labelledby="guides-heading">
        <h2 id="guides-heading">{copy.guidesTitle}</h2>
        <div className="tools-directory-grid">
          {topGuides.map((post) => {
            const loc = post.localizations?.[lang]
            const urlLang = LANG_TO_URL[lang]
            const href = urlLang && isBlogLangAvailable(urlLang, post.slug) ? `/${urlLang}/blog/${post.slug}` : `/blog/${post.slug}`
            return (
              <a key={post.slug} href={href} className="tools-directory-card">
                <div>
                  <strong>{loc?.title ?? post.title}</strong>
                  <p>{loc?.excerpt ?? post.excerpt}</p>
                </div>
              </a>
            )
          })}
        </div>
      </section>

      <nav className="tools-directory-langs" aria-label={copy.languagesTitle}>
        <strong>{copy.languagesTitle}:</strong>
        <a href="/tools">English</a>
        <a href="/zh/tools">简体中文</a>
        <a href="/zh-TW/tools">繁體中文</a>
        <a href="/ja/tools">日本語</a>
        <a href="/ko/tools">한국어</a>
        <a href="/es/tools">Español</a>
        <a href="/fr/tools">Français</a>
        <a href="/pt/tools">Português</a>
        <a href="/ru/tools">Русский</a>
        <a href="/hi/tools">हिन्दी</a>
        <a href="/id/tools">Bahasa Indonesia</a>
      </nav>
    </section>
  )
}
