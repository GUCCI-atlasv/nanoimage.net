'use client'
import { useState, useRef } from 'react'
import { categories, tools } from '@/src/data'
import {
  CATEGORY_HUB_BANNERS,
  getCategoryHub,
  getCategoryHubBlogGuides,
  TOOL_MENU_EXCLUDED_SLUGS,
} from '@/lib/category-hub'
import { useI18n, useLangPath, type LangCode } from '@/src/i18n'
import { LANG_TO_URL } from '@/lib/i18n-utils'
import { isBlogLangAvailable } from '@/lib/blog-langs'
import { Breadcrumbs } from '@/src/shared/breadcrumbs'
import { HomeIcon, toolIconMap, categoryIconMap } from '@/src/shared/tool-icons'
import { trackToolPresetClick } from '@/src/lib/analytics'

const AI_QUICK_SCENARIOS: Partial<Record<LangCode, {
  heading: string
  beforeLabel: string
  afterLabel: string
  items: { label: string; badge: string; slug: string }[]
}>> = {
  en: {
    heading: 'Quick Scenario Selector — Pick Your Task:',
    beforeLabel: 'Before',
    afterLabel: 'After',
    items: [
      { label: 'Remove Portrait / Product White Background', badge: 'AI Cutout', slug: 'background-remover' },
      { label: 'Erase Date Stamp or Corner Watermark', badge: 'Brush + Box', slug: 'watermark-remover' },
      { label: 'Remove Passersby, Wires or Blemishes', badge: 'Inpainting', slug: 'object-remover' },
      { label: 'Restore & Colorize Faded Old Photo', badge: 'Restore + Color', slug: 'photo-restore' },
    ],
  },
  'zh-CN': {
    heading: '快速场景选择器 — 按需求直达对应 AI 工具：',
    beforeLabel: '处理前',
    afterLabel: '处理后',
    items: [
      { label: '去人像背景 / 商品白底抠图', badge: '端侧抠图', slug: 'background-remover' },
      { label: '去相机日期水印 / 角标清理', badge: '框选 + 画笔', slug: 'watermark-remover' },
      { label: '擦除路人、杂物与电线瑕疵', badge: '局部擦除', slug: 'object-remover' },
      { label: '修复模糊老照片与黑白上色', badge: '修复 + 上色', slug: 'photo-restore' },
    ],
  },
  'zh-TW': {
    heading: '快速場景選擇器 — 依需求直達對應 AI 工具：',
    beforeLabel: '處理前',
    afterLabel: '處理後',
    items: [
      { label: '去人像背景 / 商品白底去背', badge: '裝置端去背', slug: 'background-remover' },
      { label: '去相機日期浮水印 / 角標清理', badge: '框選 + 畫筆', slug: 'watermark-remover' },
      { label: '擦除路人、雜物與電線瑕疵', badge: '局部擦除', slug: 'object-remover' },
      { label: '修復模糊老照片與黑白上色', badge: '修復 + 上色', slug: 'photo-restore' },
    ],
  },
  ja: {
    heading: 'クイックシナリオ選択 — 目的に合わせて AI ツールを選ぶ：',
    beforeLabel: '処理前',
    afterLabel: '処理後',
    items: [
      { label: '人物・商品の背景透過 / 白背景化', badge: 'AI 切り抜き', slug: 'background-remover' },
      { label: '日付スタンプ・角の透かしを消す', badge: 'ブラシ+枠', slug: 'watermark-remover' },
      { label: '通行人・電線・不要な写り込みを消去', badge: '修復消去', slug: 'object-remover' },
      { label: '古い写真の修復＆モノクロカラー化', badge: '修復+着色', slug: 'photo-restore' },
    ],
  },
  fr: {
    heading: 'Sélecteur rapide — Choisissez votre tâche IA :',
    beforeLabel: 'Avant',
    afterLabel: 'Après',
    items: [
      { label: 'Supprimer le fond d’un portrait ou produit', badge: 'Détourage IA', slug: 'background-remover' },
      { label: 'Effacer une date ou un filigrane d’angle', badge: 'Pinceau+Zone', slug: 'watermark-remover' },
      { label: 'Retirer passants, câbles ou défauts', badge: 'Retouche', slug: 'object-remover' },
      { label: 'Restaurer et coloriser une photo ancienne', badge: 'Restauration', slug: 'photo-restore' },
    ],
  },
  es: {
    heading: 'Selector rápido — Elige tu tarea de IA:',
    beforeLabel: 'Antes',
    afterLabel: 'Después',
    items: [
      { label: 'Quitar fondo de retrato o producto', badge: 'Recorte IA', slug: 'background-remover' },
      { label: 'Borrar fecha de cámara o marca de agua', badge: 'Pincel+Caja', slug: 'watermark-remover' },
      { label: 'Eliminar personas, cables o imperfecciones', badge: 'Relleno IA', slug: 'object-remover' },
      { label: 'Restaurar y colorear foto antigua', badge: 'Restaurar', slug: 'photo-restore' },
    ],
  },
  pt: {
    heading: 'Seletor rápido — Escolha sua tarefa de IA:',
    beforeLabel: 'Antes',
    afterLabel: 'Depois',
    items: [
      { label: 'Remover fundo de retrato ou produto', badge: 'Recorte IA', slug: 'background-remover' },
      { label: 'Apagar data de câmera ou marca d’água', badge: 'Pincel+Caixa', slug: 'watermark-remover' },
      { label: 'Remover pessoas, fios ou imperfeições', badge: 'Preenchimento', slug: 'object-remover' },
      { label: 'Restaurar e colorir foto antiga', badge: 'Restaurar', slug: 'photo-restore' },
    ],
  },
  ko: {
    heading: '빠른 작업 선택 — 원하는 AI 작업을 선택하세요:',
    beforeLabel: '전',
    afterLabel: '후',
    items: [
      { label: '인물·상품 누끼 및 흰 배경 제거', badge: 'AI 누끼', slug: 'background-remover' },
      { label: '날짜 스탬프·워터마크 지우기', badge: '브러시+박스', slug: 'watermark-remover' },
      { label: '행인·전선·불필요한 사물 제거', badge: '인페인팅', slug: 'object-remover' },
      { label: '오래된 사진 복원 및 흑백 컬러화', badge: '복원+컬러', slug: 'photo-restore' },
    ],
  },
  ru: {
    heading: 'Быстрый выбор сценария:',
    beforeLabel: 'До',
    afterLabel: 'После',
    items: [
      { label: 'Удалить фон портрета или товара', badge: 'ИИ-вырез', slug: 'background-remover' },
      { label: 'Убрать штамп даты и водяной знак', badge: 'Кисть+Рамка', slug: 'watermark-remover' },
      { label: 'Стереть прохожих и лишние объекты', badge: 'Ретушь', slug: 'object-remover' },
      { label: 'Восстановить и раскрасить старое фото', badge: 'Реставрация', slug: 'photo-restore' },
    ],
  },
  hi: {
    heading: 'त्वरित कार्य चुनें — सही AI टूल पर सीधे जाएं:',
    beforeLabel: 'पहले',
    afterLabel: 'बाद में',
    items: [
      { label: 'पोर्ट्रेट / उत्पाद का बैकग्राउंड हटाएं', badge: 'AI कटआउट', slug: 'background-remover' },
      { label: 'दिनांक स्टैम्प या कॉर्नर वॉटरमार्क हटाएं', badge: 'ब्रश + बॉक्स', slug: 'watermark-remover' },
      { label: 'राहगीर, तार या दाग-धब्बे मिटाएं', badge: 'इनपेंटिंग', slug: 'object-remover' },
      { label: 'पुरानी धुंधली फ़ोटो सुधारें व रंग भरें', badge: 'रीस्टोर+रंग', slug: 'photo-restore' },
    ],
  },
  id: {
    heading: 'Pemilih Skenario Cepat — Pilih Tugas Anda:',
    beforeLabel: 'Sebelum',
    afterLabel: 'Sesudah',
    items: [
      { label: 'Hapus Latar Belakang Potret / Produk', badge: 'AI Cutout', slug: 'background-remover' },
      { label: 'Hapus Stempel Tanggal & Watermark', badge: 'Kuas + Kotak', slug: 'watermark-remover' },
      { label: 'Hapus Orang Lewat, Kabel, atau Noda', badge: 'Inpainting', slug: 'object-remover' },
      { label: 'Pulihkan & Warnai Foto Lama Pudar', badge: 'Pulih+Warna', slug: 'photo-restore' },
    ],
  },
}

const AI_CARD_PREVIEWS: Record<string, { beforeSvg: string; afterSvg: string }> = {
  'background-remover': {
    beforeSvg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#34d399"/></linearGradient></defs><rect width="320" height="180" fill="url(#bg)"/><circle cx="65" cy="45" r="22" fill="#fde047" opacity=".85"/><path d="M0 140 Q90 105 180 135 T320 120 L320 180 L0 180 Z" fill="#059669" opacity=".5"/><circle cx="160" cy="70" r="28" fill="#fed7aa"/><path d="M110 165 C110 120 210 120 210 165 Z" fill="#1e293b"/><rect x="135" y="102" width="50" height="22" rx="10" fill="#fed7aa"/></svg>`)}`,
    afterSvg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><pattern id="chk" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#f1f5f9"/><rect x="8" width="8" height="8" fill="#e2e8f0"/><rect y="8" width="8" height="8" fill="#e2e8f0"/><rect x="8" y="8" width="8" height="8" fill="#f1f5f9"/></pattern></defs><rect width="320" height="180" fill="url(#chk)"/><circle cx="160" cy="70" r="28" fill="#fed7aa"/><path d="M110 165 C110 120 210 120 210 165 Z" fill="#1e293b"/><rect x="135" y="102" width="50" height="22" rx="10" fill="#fed7aa"/></svg>`)}`,
  },
  'object-remover': {
    beforeSvg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#bae6fd"/><path d="M0 115 L320 115 L320 180 L0 180 Z" fill="#fde68a"/><path d="M0 100 L120 40 L230 100 L320 55 L320 115 L0 115 Z" fill="#0ea5e9" opacity=".35"/><circle cx="105" cy="122" r="14" fill="#ef4444"/><rect x="93" y="136" width="24" height="32" rx="6" fill="#dc2626"/><circle cx="105" cy="122" r="24" fill="none" stroke="#f97316" stroke-width="3" stroke-dasharray="5 4"/><circle cx="220" cy="118" r="16" fill="#0f172a"/><rect x="206" y="134" width="28" height="34" rx="6" fill="#334155"/></svg>`)}`,
    afterSvg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#bae6fd"/><path d="M0 115 L320 115 L320 180 L0 180 Z" fill="#fde68a"/><path d="M0 100 L120 40 L230 100 L320 55 L320 115 L0 115 Z" fill="#0ea5e9" opacity=".35"/><circle cx="220" cy="118" r="16" fill="#0f172a"/><rect x="206" y="134" width="28" height="34" rx="6" fill="#334155"/></svg>`)}`,
  },
  'watermark-remover': {
    beforeSvg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs><rect width="320" height="180" fill="url(#sky)"/><path d="M0 135 L95 75 L185 130 L255 85 L320 135 L320 180 L0 180 Z" fill="#312e81"/><rect x="196" y="142" width="114" height="28" rx="4" fill="rgba(0,0,0,0.28)" stroke="#f97316" stroke-width="2" stroke-dasharray="4 3"/><text x="204" y="161" fill="#fb923c" font-family="monospace" font-size="13" font-weight="bold">2008/07/14</text></svg>`)}`,
    afterSvg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs><rect width="320" height="180" fill="url(#sky)"/><path d="M0 135 L95 75 L185 130 L255 85 L320 135 L320 180 L0 180 Z" fill="#312e81"/></svg>`)}`,
  },
  'photo-restore': {
    beforeSvg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#d6cfc2"/><circle cx="160" cy="72" r="28" fill="#a8a29e"/><path d="M108 165 C108 122 212 122 212 165 Z" fill="#78716c"/><path d="M40 20 L85 140 M250 15 L220 90" stroke="#f5f5f4" stroke-width="2" opacity=".6"/><rect width="320" height="180" fill="#78716c" opacity=".18"/></svg>`)}`,
    afterSvg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#dbeafe"/><circle cx="160" cy="72" r="28" fill="#fdba74"/><path d="M108 165 C108 122 212 122 212 165 Z" fill="#1d4ed8"/></svg>`)}`,
  },
}

function AiCardBeforeAfter({
  slug,
  beforeLabel,
  afterLabel,
}: {
  slug: string
  beforeLabel: string
  afterLabel: string
}) {
  const preview = AI_CARD_PREVIEWS[slug]
  const [pos, setPos] = useState(50)
  const boxRef = useRef<HTMLDivElement | null>(null)
  if (!preview) return null

  const updatePos = (clientX: number) => {
    const rect = boxRef.current?.getBoundingClientRect()
    if (!rect) return
    const pct = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100))
    setPos(pct)
  }

  return (
    <div
      ref={boxRef}
      className="ai-card-ba"
      role="slider"
      aria-label={`${beforeLabel} / ${afterLabel}`}
      aria-valuemin={5}
      aria-valuemax={95}
      aria-valuenow={Math.round(pos)}
      tabIndex={0}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        updatePos(e.clientX)
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1 || e.pointerType === 'touch') {
          e.preventDefault()
          updatePos(e.clientX)
        }
      }}
    >
      <img src={preview.afterSvg} alt={afterLabel} className="ai-card-ba-img" draggable={false} />
      <div className="ai-card-ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={preview.beforeSvg} alt={beforeLabel} className="ai-card-ba-img" draggable={false} />
      </div>
      <span className="ai-card-ba-tag left">{beforeLabel}</span>
      <span className="ai-card-ba-tag right">{afterLabel}</span>
      <div className="ai-card-ba-divider" style={{ left: `${pos}%` }}>
        <span className="ai-card-ba-handle">↔</span>
      </div>
    </div>
  )
}

function renderHubMarkdown(text: string, lp: (path: string) => string) {
  const blocks = text.split(/\n(?=## )/).filter(Boolean)
  return blocks.map((block, blockIndex) => {
    const lines = block.trim().split('\n')
    const heading = lines[0]?.startsWith('## ') ? lines[0].replace(/^## /, '') : null
    const body = heading ? lines.slice(1).join('\n').trim() : block.trim()
    const paragraphs = body.split(/\n\n+/).filter(Boolean)
    return (
      <article className="category-hub-section" key={`${heading ?? 'intro'}-${blockIndex}`}>
        {heading ? <h2>{heading}</h2> : null}
        {paragraphs.map((paragraph, i) => (
          <p key={i}>{renderInlineLinks(paragraph, lp)}</p>
        ))}
      </article>
    )
  })
}

function renderInlineLinks(text: string, lp: (path: string) => string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!match) return part
    const [, label, href] = match
    const dest = href.startsWith('http') ? href : lp(href)
    return (
      <a href={dest} key={`${href}-${index}`}>
        {label}
      </a>
    )
  })
}

export function CategoryHubPage({ categoryId }: { categoryId: string }) {
  const { t, lang } = useI18n()
  const lp = useLangPath()
  const cat = categories.find((c) => c.id === categoryId)
  const hub = getCategoryHub(lang, categoryId)
  const catTools = tools.filter(
    (tool) => tool.category === categoryId && !TOOL_MENU_EXCLUDED_SLUGS.has(tool.slug) && !tool.deprecated,
  )
  if (!cat || !hub) return null

  const hubUi = (t as { categoryHub?: Record<string, string> }).categoryHub ?? {}
  const blogGuides = getCategoryHubBlogGuides(hub.blogGuideSlugs, lang)
  const bannerSrc = CATEGORY_HUB_BANNERS[categoryId as keyof typeof CATEGORY_HUB_BANNERS]
  const aiQuick = categoryId === 'ai-tools' ? (AI_QUICK_SCENARIOS[lang] ?? AI_QUICK_SCENARIOS.en!) : null

  return (
    <section className="category-hub">
      <Breadcrumbs current={hub.seo.h1} navigate={() => {}} />

      {bannerSrc ? (
        <div className="category-hub-banner">
          <img
            src={bannerSrc}
            alt=""
            loading="eager"
            decoding="async"
          />
        </div>
      ) : null}

      <div className="category-hub-hero">
        <h1>{hub.seo.h1}</h1>
        <p className="category-hub-lead">{hub.seo.hero}</p>
        <ul className="category-hub-trust" aria-label="Trust highlights">
          <li><HomeIcon name="bolt" /> {hubUi.trustFree ?? t.trust.bar100Free}</li>
          <li><HomeIcon name="lock" /> {hubUi.trustPrivate ?? t.trust.barPrivateDesc}</li>
          <li><HomeIcon name="sparkle" /> {hubUi.trustNoSignup ?? 'No signup required'}</li>
          <li><HomeIcon name="device" /> {hubUi.trustBrowser ?? t.trust.tagBrowser}</li>
        </ul>
      </div>

      {aiQuick ? (
        <div className="ai-quick-selector" role="region" aria-label={aiQuick.heading}>
          <strong>{aiQuick.heading}</strong>
          <div className="ai-quick-pills">
            {aiQuick.items.map((item) => (
              <a
                key={item.slug}
                href={lp(`/${item.slug}`)}
                className="ai-quick-pill"
                onClick={() => trackToolPresetClick('ai-tools-hub', item.slug)}
              >
                <span>{item.label}</span>
                <em>{item.badge} →</em>
              </a>
            ))}
          </div>
        </div>
      ) : null}

      <div className="category-hub-tools">
        <h2>{hubUi.toolsTitle ?? 'Free tools in this category'}</h2>
        <ul className="category-landing-list">
          {catTools.map((tool) => {
            const hasPreview = categoryId === 'ai-tools' && Boolean(AI_CARD_PREVIEWS[tool.slug])
            return (
              <li key={tool.slug} className={hasPreview ? 'ai-hub-card-item' : undefined}>
                {hasPreview && aiQuick ? (
                  <AiCardBeforeAfter
                    slug={tool.slug}
                    beforeLabel={aiQuick.beforeLabel}
                    afterLabel={aiQuick.afterLabel}
                  />
                ) : null}
                <a href={lp(`/${tool.slug}`)} className="category-landing-card">
                  <span className={`mini-icon ${cat.tone}`}>
                    <HomeIcon name={toolIconMap[tool.slug] ?? categoryIconMap[cat.id]} />
                  </span>
                  <div>
                    <strong>{t.toolsData[tool.slug]?.name ?? tool.name}</strong>
                    <p>{t.toolsData[tool.slug]?.description ?? tool.description}</p>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="category-hub-intro">
        {renderHubMarkdown(hub.introMarkdown, lp)}
      </div>

      <section className="category-hub-scenarios">
        <h2>{hubUi.scenariosTitle ?? 'Which tool should I use?'}</h2>
        <ul>
          {hub.scenarios.map((item) => {
            const tool = tools.find((entry) => entry.slug === item.toolSlug)
            const toolName = t.toolsData[item.toolSlug]?.name ?? tool?.name ?? item.toolSlug
            return (
              <li key={item.toolSlug}>
                <span>{item.question}</span>
                <a href={lp(`/${item.toolSlug}`)}>{toolName}</a>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="category-hub-how">
        <h2>{hubUi.howTitle ?? 'How NanoImage works'}</h2>
        <ol>
          {hub.howItWorks.map((step, index) => (
            <li key={index}>
              <span className="category-hub-step-num">{index + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {hub.relatedCategoryIds.length ? (
        <section className="category-hub-related">
          <h2>{hubUi.relatedTitle ?? 'Related categories'}</h2>
          <div className="category-hub-related-grid">
            {hub.relatedCategoryIds.map((id) => {
              const related = categories.find((c) => c.id === id)
              if (!related) return null
              const relatedT = t.categories[id]
              return (
                <a key={id} href={lp(`/tools/${id}`)} className="category-hub-related-card">
                  <span className={`mini-icon ${related.tone}`}>
                    <HomeIcon name={categoryIconMap[id] ?? 'sparkle'} />
                  </span>
                  <strong>{relatedT?.title ?? related.title}</strong>
                  <p>{relatedT?.description ?? related.description}</p>
                </a>
              )
            })}
          </div>
        </section>
      ) : null}

      {blogGuides.length ? (
        <section className="category-hub-guides">
          <h2>{hubUi.guidesTitle ?? 'Guides from the NanoImage blog'}</h2>
          <ul>
            {blogGuides.map((post) => {
              const urlLang = LANG_TO_URL[lang]
              const href = urlLang && isBlogLangAvailable(urlLang, post.slug) ? `/${urlLang}/blog/${post.slug}` : `/blog/${post.slug}`
              return (
                <li key={post.slug}>
                  <a href={href}>
                    <strong>{post.title}</strong>
                    <span>{post.excerpt}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </section>
      ) : null}

      <section className="category-hub-faq">
        <h2>{t.faqs.title}</h2>
        <dl>
          {hub.faqs.map((item, i) => (
            <div key={i} className="tool-faq-item">
              <dt>{item.q}</dt>
              <dd><p>{item.a}</p></dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="category-hub-all-tools">
        <a href={lp('/#tools')}>{hubUi.allToolsLink ?? 'Browse all free image tools on NanoImage →'}</a>
      </p>
    </section>
  )
}
