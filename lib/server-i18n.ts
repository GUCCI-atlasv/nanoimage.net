/**
 * Server-side i18n helper for generateMetadata and JSON-LD generation.
 * Imports plain translation objects directly (no React, safe for Server Components).
 */
import { gridGuide } from '@/src/i18n/grid-guide'
import type { LangCode } from '@/src/i18n'
import { en } from '@/src/i18n/en'
import { zhCN } from '@/src/i18n/zh-CN'
import { zhTW } from '@/src/i18n/zh-TW'
import { ja } from '@/src/i18n/ja'
import { ko } from '@/src/i18n/ko'
import { fr } from '@/src/i18n/fr'
import { es } from '@/src/i18n/es'
import { pt } from '@/src/i18n/pt'
import { ru } from '@/src/i18n/ru'
import { hi } from '@/src/i18n/hi'
import { id } from '@/src/i18n/id'
import { withCropGuides } from '@/src/i18n/crop-guides'
import { applyLocalePatch } from '@/src/i18n/locale-patches'
import { INDEXED_URL_LANGS, URL_TO_LANG } from './i18n-utils'
import indexing from '@/src/config/indexing.json'
import { getMarketGuide } from '@/src/content/markets'
import { localizedFeatures } from './tool-features'
import { tools } from '@/src/data'
import { directoryTools } from '@/src/shared/home-tools'
import { TOOL_SEO_EXTRAS, buildToolsCategoryUrl, buildToolsIndexUrl, fitTitle, TITLE_MAX_LENGTH, type ToolSeoExtras } from './seo'

type Translations = typeof en

const TRANSLATIONS: Record<string, Translations> = {
  en,
  'zh-CN': applyLocalePatch('zh-CN', zhCN),
  'zh-TW': applyLocalePatch('zh-TW', zhTW),
  ja:      applyLocalePatch('ja', ja),
  ko:      applyLocalePatch('ko', ko),
  fr:      applyLocalePatch('fr', fr),
  es:      applyLocalePatch('es', es),
  pt:      applyLocalePatch('pt', pt),
  ru:      applyLocalePatch('ru', ru),
  hi:      applyLocalePatch('hi', hi),
  id:      applyLocalePatch('id', id),
}
for (const code of Object.keys(TRANSLATIONS) as LangCode[]) {
  TRANSLATIONS[code] = withCropGuides(code, TRANSLATIONS[code])
}

/** Get the full translation object for a URL lang prefix (e.g. 'zh', 'fr'). */
export function getTranslations(urlLang: string): Translations {
  const langCode = URL_TO_LANG[urlLang] ?? 'en'
  return TRANSLATIONS[langCode] ?? en
}

// ─── Tool meta-description suffix per LangCode ──────────────────────────────
// Appended to each tool's short description to create an SEO-friendly,
// keyword-rich meta description (~80–120 chars total in Chinese, 120–160 in Latin).
const META_DESC_SUFFIX: Record<string, string> = {
  'zh-CN': '支持 JPG、PNG、WebP，100% 在浏览器中运行，无需上传，无需账号，永久免费。',
  'zh-TW': '支援 JPG、PNG、WebP，100% 在瀏覽器中運行，無需上傳，無需帳號，永久免費。',
  ja:      'JPG・PNG・WebP対応。ブラウザで完結、アップロード不要、アカウント不要、完全無料。',
  ko:      'JPG, PNG, WebP 지원. 브라우저에서 100% 처리. 업로드·계정 불필요, 영원히 무료.',
  fr:      'Compatible JPG, PNG, WebP. Traitement 100% dans le navigateur. Sans upload, sans compte, gratuitement.',
  es:      'Compatible con JPG, PNG, WebP. Procesamiento 100% en el navegador. Sin subida, sin cuenta, gratis para siempre.',
  pt:      'Suporta JPG, PNG, WebP. Processamento 100% no navegador. Sem upload, sem conta, gratuito para sempre.',
  ru:      'Поддержка JPG, PNG, WebP. 100% в браузере. Без загрузки, без аккаунта, бесплатно навсегда.',
  hi:      'JPG, PNG, WebP समर्थित। 100% ब्राउज़र में प्रोसेसिंग। बिना अपलोड, बिना खाता, हमेशा मुफ़्त।',
  id:      'Mendukung JPG, PNG, WebP. 100% di browser. Tanpa unggah, tanpa akun, gratis selamanya.',
}

const META_DESC_MAX: Record<string, number> = { 'zh-CN': 120, 'zh-TW': 120, ja: 120 }

/**
 * Append the selling-point suffix only when it adds something. Most translated
 * descriptions already list formats / "no signup / private", so the unconditional
 * suffix repeated them ("…JPG、PNG、WebP、GIF。登録不要… JPG・PNG・WebP対応。…アカウント不要…")
 * and pushed descriptions past the snippet budget.
 */
function withMetaDescSuffix(description: string, langCode: string): string {
  const suffix = META_DESC_SUFFIX[langCode]
  if (!suffix || /JPG|WebP/i.test(description)) return description
  const full = `${description} ${suffix}`
  return full.length <= (META_DESC_MAX[langCode] ?? 160) ? full : description
}

// ─── Tool-page suffix per LangCode ──────────────────────────────────────────
// The suffix used to be a fixed string appended to every tool name, which produced
// duplicated keywords in 21/41 zh titles ("在线模糊图片 – 免费局部模糊工具 在线免费 - NanoImage").
// Duplicated tokens waste the ~32-char title budget Bing renders and read as spam.
// We now drop any modifier token the tool name already contains.
const BRAND_SUFFIX = '- NanoImage'

const TOOL_SUFFIX_TOKENS: Record<string, string[]> = {
  'zh-CN': ['在线', '免费'],
  'zh-TW': ['線上', '免費'],
  ja:      ['オンライン', '無料'],
  // ko: keep the natural "무료 온라인" order — Korean is space-separated, not CJK-joined.
  ko:      ['무료', '온라인'],
  fr:      ['en ligne', 'gratuit'],
  es:      ['online', 'gratis'],
  pt:      ['online', 'grátis'],
  ru:      ['онлайн', 'бесплатно'],
  hi:      ['ऑनलाइन', 'मुफ़्त'],
  id:      ['Online', 'Gratis'],
}

/** Languages whose modifier tokens join without a separator. Korean is excluded — it is space-separated. */
const CJK_LANGS = new Set(['zh-CN', 'zh-TW', 'ja'])

/**
 * Build "<name> [missing modifier tokens] - NanoImage".
 * Tokens already present in `name` are omitted so the keyword never repeats.
 */
function buildToolTitle(name: string, langCode: string): string {
  const tokens = TOOL_SUFFIX_TOKENS[langCode]
  if (!tokens) return fitTitle(name, ` Online ${BRAND_SUFFIX}`)

  const haystack = name.toLowerCase()
  // ru: "бесплатно" vs "бесплатный" — compare on a truncated stem.
  const missing = tokens.filter((tok) => {
    const stem = langCode === 'ru' ? tok.slice(0, 7) : tok
    return !haystack.includes(stem.toLowerCase())
  })

  if (missing.length === 0) return fitTitle(name, ` ${BRAND_SUFFIX}`)
  const modifier = CJK_LANGS.has(langCode) ? missing.join('') : missing.join(' ')
  // Budget order: full suffix → brand only → bare name. Keyword modifiers are
  // the first thing dropped because the tool name already carries the keyword.
  const full = `${name} ${modifier} ${BRAND_SUFFIX}`
  if (full.length <= TITLE_MAX_LENGTH) return full
  return fitTitle(name, ` ${BRAND_SUFFIX}`)
}

// ─── Static tools synced from production (2026-10) ─────────────────────────
// Exact production <title>/<meta description> for the vanilla-script tools. Only
// en and zh-CN were authored upstream; other locales use the generic toolsData path.
const STATIC_TOOL_META: Record<string, Record<string, { title: string; description: string }>> = {
  en: {
    'gif-compressor': {
      title: 'GIF Compressor — Compress GIF to 10MB Locally | NanoImage',
      description: 'Compress GIF to 10MB (or Discord 20 MB, 5MB, 512KB, 256KB) in your browser. Quality, frame, and palette controls. Free, no upload, no signup.',
    },
    'compress-gif-for-discord': {
      title: 'Compress GIF for Discord — Free Online | NanoImage',
      description: 'Compress a GIF for Discord in your browser. Choose a file size, adjust dimensions and colors, then preview the animation. No server uploads.',
    },
    'png-to-webp': {
      title: 'PNG to WebP Converter — Free, Local, No Upload | NanoImage',
      description: 'Convert PNG to WebP in your browser. Batch files, quality control, ZIP download. Free, no upload, no signup — private WebP conversion on NanoImage.',
    },
    'jpg-to-webp': {
      title: 'JPG to WebP Converter — Free Local JPEG→WebP | NanoImage',
      description: 'Convert JPG/JPEG to WebP in your browser. Batch convert, quality control, no upload. Free WebP converter for photos on NanoImage.',
    },
    'jpg-to-bmp': {
      title: 'JPG to BMP Converter — Free, Local, No Upload | NanoImage',
      description: 'Convert JPG or JPEG to BMP in your browser. Free, no upload, no signup — private local conversion on NanoImage.',
    },
  },
  'zh-CN': {
    'gif-compressor': {
      title: 'GIF 压缩到 10MB — 本地缩小动图体积，无需上传 | NanoImage',
      description: '把 GIF 压缩到 10MB（或 Discord 20 MB、5MB、512KB、256KB）。浏览器本地处理，可调质量、抽帧与色板。免费、不上传、无需注册。',
    },
    'compress-gif-for-discord': {
      title: 'Discord GIF 压缩工具 | NanoImage',
      description: '在浏览器本地压缩 Discord 动图。按聊天窗口显示的限制选择 20 MB、50 MB 或自定义体积，调整尺寸和颜色，预览后下载。',
    },
    'png-to-webp': {
      title: 'PNG 转 WebP — 本地免费转换，无需上传 | NanoImage',
      description: '在浏览器中将 PNG 转为 WebP，支持批量、质量控制与 ZIP 下载。免费、不上传、无需注册。',
    },
    'jpg-to-webp': {
      title: 'JPG 转 WebP — 本地 JPEG 转 WebP，无需上传 | NanoImage',
      description: '浏览器内将 JPG/JPEG 转为 WebP，支持批量与质量控制。免费、不上传。',
    },
    'jpg-to-bmp': {
      title: 'JPG 转 BMP — 本地免费转换，无需上传 | NanoImage',
      description: '在浏览器中将 JPG 或 JPEG 转为 BMP。免费、无需上传、无需注册 — NanoImage 本地私密转换。',
    },
  },
  hi: {
    'gif-compressor': {
      title: 'GIF कंप्रेसर — ब्राउज़र में 10MB से कम करें, बिना अपलोड | NanoImage',
      description: 'ब्राउज़र में GIF को 10MB (या Discord 20 MB, 5MB, 512KB, 256KB) तक कंप्रेस करें। क्वालिटी, फ़्रेम और रंग पैलेट नियंत्रण — मुफ़्त, बिना अपलोड।',
    },
    'compress-gif-for-discord': {
      title: 'Discord के लिए GIF कंप्रेस करें | NanoImage',
      description: 'अपने ब्राउज़र में GIF का आकार घटाएँ। Discord की सीमा के अनुसार 20 MB, 50 MB या अपना लक्ष्य चुनें और डाउनलोड से पहले ऐनिमेशन देखें।',
    },
    'png-to-webp': {
      title: 'PNG से WebP कन्वर्टर — मुफ़्त, स्थानीय, बिना अपलोड | NanoImage',
      description: 'ब्राउज़र में PNG को WebP में बदलें। बैच फ़ाइलें, क्वालिटी नियंत्रण, ZIP डाउनलोड — मुफ़्त और निजी।',
    },
    'jpg-to-webp': {
      title: 'JPG से WebP कन्वर्टर — मुफ़्त स्थानीय JPEG→WebP | NanoImage',
      description: 'ब्राउज़र में JPG/JPEG को WebP में बदलें। बैच रूपांतरण, क्वालिटी नियंत्रण, बिना अपलोड।',
    },
    'jpg-to-bmp': {
      title: 'JPG से BMP कन्वर्टर — मुफ़्त, स्थानीय, बिना अपलोड | NanoImage',
      description: 'ब्राउज़र में JPG या JPEG को BMP में बदलें। मुफ़्त, बिना अपलोड, बिना साइन-अप — NanoImage पर निजी रूपांतरण।',
    },
  },
  id: {
    'gif-compressor': {
      title: 'Kompresor GIF — Kompres GIF ke 10MB Lokal | NanoImage',
      description: 'Kompres GIF hingga di bawah 10MB (atau Discord 20 MB, 5MB, 512KB, 256KB) di browser Anda. Gratis, tanpa unggah, tanpa daftar.',
    },
    'compress-gif-for-discord': {
      title: 'Kompres GIF untuk Discord | NanoImage',
      description: 'Kompres GIF langsung di browser. Pilih 20 MB, 50 MB atau ukuran khusus sesuai batas Discord, lalu periksa animasi sebelum mengunduh.',
    },
    'png-to-webp': {
      title: 'Konverter PNG ke WebP — Gratis, Lokal, Tanpa Unggah | NanoImage',
      description: 'Konversi PNG ke WebP di browser Anda. Dukung batch, kontrol kualitas, unduh ZIP — gratis dan pribadi di NanoImage.',
    },
    'jpg-to-webp': {
      title: 'Konverter JPG ke WebP — Gratis Lokal JPEG→WebP | NanoImage',
      description: 'Ubah JPG/JPEG ke WebP di browser Anda. Konversi massal, atur kualitas, tanpa unggah server.',
    },
    'jpg-to-bmp': {
      title: 'Konverter JPG ke BMP — Gratis, Lokal, Tanpa Unggah | NanoImage',
      description: 'Ubah JPG atau JPEG ke BMP di browser Anda. Gratis, tanpa unggah, tanpa daftar — konversi lokal pribadi di NanoImage.',
    },
  },
}

/** Build localised title + description for a tool page. */
export function getToolMeta(
  urlLang: string,
  slug: string,
): { title: string; description: string } {
  const langCode = URL_TO_LANG[urlLang] ?? 'en'
  const t = TRANSLATIONS[langCode] ?? en
  const market = getMarketGuide(urlLang, slug)
  if (market) return { title: market.title + ' | NanoImage', description: market.description }

  if (slug === 'image-to-pdf') {
    const titles: Record<string, string> = {
      zh: '图片转PDF｜JPG、PNG 在线合并为一个 PDF（免费）',
      ja: 'JPG・PNG画像をPDFに変換｜オンライン無料・登録不要',
      es: 'Convertir imagen a PDF online — JPG, PNG y WebP gratis',
    }
    if (titles[urlLang]) return { title: titles[urlLang] + ' | NanoImage', description: t.toolsData[slug].description }
  }

  if (slug === 'video-to-gif') {
    const entry = t.toolsData[slug]
    const descriptions: Record<string, string> = {
      zh: '在浏览器中选择视频片段，设置起止时间、宽度和帧率，预览后导出动态 GIF。视频在本机处理，无需上传。',
      'zh-TW': '在瀏覽器選取影片片段，調整起訖時間、寬度與影格率。先預覽再匯出 GIF，影片全程留在裝置上。',
      ja: '動画の開始位置と終了位置を指定し、横幅とフレームレートを調整。プレビューを確認して、ブラウザ内でアニメーション GIF として保存できます。',
      es: 'Elige el inicio y el final del vídeo, ajusta el ancho y los fotogramas por segundo y revisa la vista previa. Guarda el GIF sin subir el vídeo a un servidor.',
      fr: 'Choisissez un extrait de la vidéo, réglez la largeur et le nombre d’images par seconde, puis prévisualisez le GIF. La conversion se fait dans votre navigateur.',
      pt: 'Escolha o trecho do vídeo, ajuste a largura e a taxa de quadros e confira a prévia antes de salvar o GIF. O vídeo fica no seu dispositivo.',
      ru: 'Выберите фрагмент видео, задайте ширину и частоту кадров. Проверьте анимацию перед сохранением GIF. Видео обрабатывается в браузере без отправки на сервер.',
    }
    return { title: buildToolTitle(entry.name, langCode), description: descriptions[urlLang] ?? entry.description }
  }

  if (slug === 'batch-crop-images' || slug === 'circle-crop-image') {
    const entry = t.toolsData[slug]
    return { title: entry.name + ' - NanoImage', description: entry.description }
  }
  if (langCode === 'zh-CN' && slug === 'compress-image-to-100kb') {
    return {
      title: '在线压缩图片至 100 KB｜查看实际大小和尺寸 - NanoImage',
      description: '选择 JPG、PNG 或 WebP 图片，在本机压缩。下载前查看文件大小、格式和像素尺寸。目标为严格小于 100,000 字节。',
    }
  }
  const staticMeta = STATIC_TOOL_META[langCode]?.[slug]
  if (staticMeta) return staticMeta

  if (slug === 'passport-photo' && langCode === 'en') {
    return {
      title: 'Free Passport Photo Maker Online | No Uploads - NanoImage',
      description:
        'Create passport, visa, and ID photos online for free with exact size, background, DPI, and file size settings. No uploads, no signup, no watermark.',
    }
  }

  // Target-size compressor landing pages (English per PRD)
  if (langCode === 'en') {
    if (slug === 'compress-image') {
      // Per compress-image SEO optimization PRD: generic hub positioning, no exact-size terms in title/meta
      return {
        title: 'Compress Image Online – Free, Private Image Compressor | NanoImage',
        description: 'Compress images online for free. Adjust quality, compare file sizes and save JPG, PNG or WebP files in your browser. No uploads or sign-up.',
      }
    }
    if (slug === 'compress-image-to-20kb') {
      return {
        title: 'Compress Image to 20KB Online – Free, Auto-Resize | NanoImage',
        description: 'Compress JPG, PNG, or WebP images and signatures to under 20KB automatically in your browser. Ideal for strict exam & government upload limits — free, no upload.',
      }
    }
    if (slug === 'compress-image-to-50kb') {
      return {
        title: 'Compress Image to 50KB Online – Free, No Upload | NanoImage',
        description: 'Compress JPG, PNG, or WebP photos to under 50KB in your browser. Perfect for government portals, exam application photos, and strict ID limits — free, private.',
      }
    }
    if (slug === 'compress-image-to-100kb') {
      return {
        title: 'Compress Image to 100KB Online – Free, No Upload | NanoImage',
        description: 'Compress JPG, PNG, or WebP images to under 100KB automatically. Your files are processed in your browser — no upload, no signup, free.',
      }
    }
    if (slug === 'compress-image-to-200kb') {
      return {
        title: 'Compress Image to 200KB Online – Free & Private | NanoImage',
        description: 'Compress JPG, PNG, or WebP photos to under 200KB in your browser. Ideal for visa, passport, ID, and document uploads. Free, private, no upload.',
      }
    }
    if (slug === 'compress-image-to-500kb') {
      return {
        title: 'Compress Image to 500KB Online – Free, No Signup | NanoImage',
        description: 'Reduce JPG, PNG, or WebP images to under 500KB in your browser. Perfect for email attachments, blog images, CMS uploads, and product photos.',
      }
    }
    if (slug === 'compress-image-to-1mb') {
      return {
        title: 'Compress Image to 1MB Online – Free, In Browser | NanoImage',
        description: 'Compress JPG, PNG, or WebP photos to under 1MB instantly in your browser. Great for phone photos, email, social sharing, and upload limits.',
      }
    }
    if (slug === 'heic-to-jpg') {
      return {
        title: 'HEIC to JPG Converter Free – Batch & No Upload | NanoImage',
        description: 'Convert iPhone HEIC and HEIF photos to JPG or PNG instantly in your browser. Batch up to 50 files, strip GPS/EXIF metadata automatically — 100% private, no upload.',
      }
    }
    if (slug === 'avif-to-png') {
      return {
        title: 'AVIF to PNG Converter – Lossless Transparency | NanoImage',
        description: 'Convert AVIF images to lossless PNG with full alpha transparency in your browser. Batch up to 30 files for Photoshop, Figma, and Office — free, no upload.',
      }
    }
    if (slug === 'watermark-remover') {
      return {
        title: 'Free Watermark Remover Online – No Upload | NanoImage',
        description: 'Remove camera date stamps, corner logos, and proof marks from your own photos right in your browser. Brush & box selection — free, private, no server upload.',
      }
    }
  }

  const toolEntry = (t.toolsData as Record<string, { name: string; description: string }>)?.[slug]

  if (toolEntry) {
    const description = withMetaDescSuffix(toolEntry.description, langCode)
    return {
      title: buildToolTitle(toolEntry.name, langCode),
      description,
    }
  }

  // Some translated presets have a hub card but no separate landing-page copy.
  // Reuse the card without making a fallback page indexable.
  const card = slug === 'compress-image-to-20kb' ? t.compressImageHub?.to20
    : slug === 'compress-image-to-50kb' ? t.compressImageHub?.to50 : undefined
  if (card) return { title: buildToolTitle(card.title, langCode), description: card.desc }

  // Fallback: English tool data
  const enEntry = (en.toolsData as Record<string, { name: string; description: string }>)?.[slug]
  if (enEntry) {
    return {
      title: `${enEntry.name} Online - NanoImage`,
      description: `${enEntry.description} Supports JPG, PNG, WebP — 100% in your browser. No upload, no account, free forever.`,
    }
  }

  const tool = tools.find((item) => item.slug === slug)
  if (tool) {
    return {
      title: `${tool.title} | NanoImage`,
      description: tool.subtitle,
    }
  }

  return { title: 'NanoImage', description: '' }
}

// ─── Page-level SEO metadata per language ───────────────────────────────────
type PageMeta = { title: string; description: string }

export const HOME_META: Record<string, PageMeta> = {
  en: {
    title: `NanoImage — ${directoryTools.length} Free Image Tools. No Upload. No Account.`,
    description: "Compress, resize, crop, convert, and AI-edit images — 100% in your browser, including on-device AI. Your files never leave your device. Free forever.",
  },
  'zh-CN': {
    title: `NanoImage — ${directoryTools.length} 款免费图片工具，无需上传，无需账号`,
    description: `在线压缩、调整大小、裁剪、转换、AI 编辑图片——${directoryTools.length} 款工具（含端侧 AI），100% 在浏览器中运行，文件从不离开您的设备。永久免费。`,
  },
  'zh-TW': {
    title: `NanoImage — ${directoryTools.length} 款免費圖片工具，無需上傳，無需帳號`,
    description: `線上壓縮、調整大小、裁切、轉換、AI 編輯圖片——${directoryTools.length} 款工具（含裝置端 AI），100% 在瀏覽器中運行，檔案永不離開您的裝置。永久免費。`,
  },
  ja: {
    title: `NanoImage — 無料の画像ツール${directoryTools.length}種。アップロード不要。アカウント不要。`,
    description: "画像の圧縮・リサイズ・トリミング・変換・AI編集をブラウザで完結（オンデバイスAI搭載）。ファイルはデバイスから出ません。完全無料。",
  },
  ko: {
    title: `NanoImage — 무료 이미지 도구 ${directoryTools.length}가지. 업로드 없음. 계정 없음.`,
    description: "브라우저에서 이미지 압축, 크기 조정, 자르기, 변환, AI 편집(온디바이스 AI). 파일이 기기를 벗어나지 않습니다. 영원히 무료.",
  },
  fr: {
    title: `NanoImage — ${directoryTools.length} outils image gratuits. Sans upload. Sans compte.`,
    description: "Compressez, redimensionnez, recadrez, convertissez et retouchez vos images par IA embarquée, dans le navigateur. Vos fichiers restent sur votre appareil. Gratuit à vie.",
  },
  es: {
    title: `NanoImage — ${directoryTools.length} herramientas de imagen gratuitas. Sin subida. Sin cuenta.`,
    description: "Comprime, redimensiona, recorta, convierte y edita con IA en el dispositivo, todo en el navegador. Tus archivos nunca salen de tu dispositivo. Gratis para siempre.",
  },
  pt: {
    title: `NanoImage — ${directoryTools.length} ferramentas de imagem gratuitas. Sem upload. Sem conta.`,
    description: "Comprima, redimensione, corte, converta e edite com IA no dispositivo, tudo no navegador. Seus arquivos nunca saem do seu dispositivo. Gratuito para sempre.",
  },
  ru: {
    title: `NanoImage — бесплатные инструменты для фото (${directoryTools.length}). Без загрузки и регистрации.`,
    description: "Сжимайте, изменяйте размер, обрезайте, конвертируйте и редактируйте изображения с ИИ на устройстве — всё в браузере. Ваши файлы никогда не покидают устройство. Бесплатно навсегда.",
  },
  hi: {
    title: `NanoImage — ${directoryTools.length} मुफ़्त इमेज टूल। कोई अपलोड नहीं। कोई खाता नहीं।`,
    description: "ब्राउज़र में 100% स्थानीय रूप से इमेज कंप्रेस, रीसाइज़, क्रॉप, कन्वर्ट और ऑन-डिवाइस AI एडिट करें। आपकी फ़ाइलें कभी आपके डिवाइस से बाहर नहीं जातीं। हमेशा मुफ़्त।",
  },
  id: {
    title: `NanoImage — ${directoryTools.length} Alat Gambar Gratis. Tanpa Unggah. Tanpa Akun.`,
    description: "Kompres, ubah ukuran, potong, konversi, dan edit gambar dengan AI — 100% di browser Anda. File Anda tidak pernah meninggalkan perangkat. Gratis selamanya.",
  },
}

export const TOOLS_INDEX_META: Record<string, PageMeta> = {
  en: {
    title: 'All Free Online Image Tools Directory – 100% In-Browser | NanoImage',
    description:
      `Browse all ${directoryTools.length} free tools for compressing images to 100KB, making passport photos, removing backgrounds, converting to WebP and stripping EXIF in your browser.`,
  },
  'zh-CN': {
    title: '全部免费在线图片工具目录 — 100% 浏览器本地处理 | NanoImage',
    description:
      `浏览 NanoImage 全部 ${directoryTools.length} 款免上传图片工具，包括压缩至 100KB、Discord 动图压缩、证件照制作、端侧 AI 抠图、PNG 转 WebP 与 EXIF 隐私擦除。`,
  },
  'zh-TW': {
    title: '全部免費線上圖片工具目錄 — 100% 瀏覽器本地處理 | NanoImage',
    description:
      `瀏覽 NanoImage 全部 ${directoryTools.length} 款免上傳圖片工具，包括壓縮至 100KB、證件照製作、裝置端 AI 去背、格式轉換與 EXIF 隱私清除。`,
  },
  ja: {
    title: '無料オンライン画像ツール一覧 — 100%ブラウザ完結 | NanoImage',
    description:
      `NanoImage の無料画像ツール全 ${directoryTools.length} 種を一覧で確認。100KB への圧縮、証明写真作成、AI 背景透過、WebP 変換、EXIF 削除などをブラウザで行えます。`,
  },
  ko: {
    title: '전체 무료 온라인 이미지 도구 모음 — 100% 브라우저 처리 | NanoImage',
    description:
      `NanoImage의 무료 이미지 도구 ${directoryTools.length}개를 살펴보세요. 100KB 압축, 여권 사진 만들기, AI 배경 제거, WebP 변환, EXIF 삭제 등을 브라우저에서 처리합니다.`,
  },
  fr: {
    title: 'Annuaire de tous les outils image gratuits – 100% navigateur | NanoImage',
    description:
      `Découvrez les ${directoryTools.length} outils gratuits de NanoImage pour compresser, recadrer et convertir des images ou supprimer un arrière-plan dans votre navigateur.`,
  },
  es: {
    title: 'Directorio de herramientas de imagen gratis – 100% navegador | NanoImage',
    description:
      `Explora las ${directoryTools.length} herramientas gratuitas de NanoImage para comprimir, recortar y convertir imágenes, quitar fondos y borrar datos EXIF en tu navegador.`,
  },
  pt: {
    title: 'Diretório de ferramentas de imagem grátis – 100% navegador | NanoImage',
    description:
      `Conheça as ${directoryTools.length} ferramentas gratuitas do NanoImage para comprimir, recortar e converter imagens, remover fundos e apagar dados EXIF no navegador.`,
  },
  ru: {
    title: 'Все бесплатные онлайн-инструменты для фото — 100% в браузере | NanoImage',
    description:
      `Бесплатные инструменты NanoImage (${directoryTools.length}) для работы в браузере. Сжимайте изображения до 100 КБ, готовьте фото на паспорт и удаляйте фон или данные EXIF.`,
  },
  hi: {
    title: 'सभी मुफ़्त ऑनलाइन इमेज टूल निर्देशिका — 100% ब्राउज़र में | NanoImage',
    description:
      `NanoImage के सभी ${directoryTools.length} मुफ़्त टूल देखें। ब्राउज़र में तस्वीर को 100KB तक कंप्रेस करें, पासपोर्ट फ़ोटो बनाएँ, बैकग्राउंड हटाएँ या WebP में बदलें।`,
  },
  id: {
    title: 'Direktori Semua Alat Gambar Online Gratis – 100% di Browser | NanoImage',
    description:
      `Jelajahi ${directoryTools.length} alat gratis NanoImage untuk mengompres gambar hingga 100KB, membuat foto paspor, menghapus latar belakang, mengonversi ke WebP dan menghapus EXIF.`,
  },
}

export const SITEMAP_META: Record<string, PageMeta> = {
  en: {
    title: 'HTML Sitemap – All Browser Image Tools & Guides | NanoImage',
    description:
      'Complete HTML sitemap of NanoImage.net: direct links to every client-side image converter, compressor, AI background & watermark remover, category hub, and guide.',
  },
  'zh-CN': {
    title: '全站网站地图 (HTML Sitemap) — 全部工具与教程 | NanoImage',
    description:
      'NanoImage.net 静态 HTML 网站地图：汇总 HEIC 转 JPG、AVIF 转 PNG、端侧 AI 抠图去水印、压缩尺寸等全部本地图片工具与优化教程链接。',
  },
  'zh-TW': {
    title: '全站網站地圖 (HTML Sitemap) — 全部工具與教學 | NanoImage',
    description:
      'NanoImage.net 靜態 HTML 網站地圖：匯總所有瀏覽器本地圖片工具、分類聚合頁、CLI 文件與使用教學連結。',
  },
  ja: {
    title: 'HTMLサイトマップ — 全画像ツール＆ガイド | NanoImage',
    description:
      'NanoImage.netのHTMLサイトマップ：すべてのブラウザ完結型画像変換・圧縮・AI編集ツール、カテゴリハブ、ガイドへの直接リンク一覧。',
  },
  ko: {
    title: '전체 사이트맵 (HTML Sitemap) — 무료 이미지 도구 및 가이드 | NanoImage',
    description:
      'NanoImage.net의 모든 브라우저 로컬 이미지 변환, 압축, AI 배경제거·워터마크 제거 도구 및 튜토리얼 전체 링크 목록입니다.',
  },
  fr: {
    title: 'Plan du site HTML – Tous les outils image & guides | NanoImage',
    description:
      'Plan du site complet de NanoImage.net : liens directs vers chaque outil de compression, conversion, retouche IA, catégorie et guide pratique.',
  },
  es: {
    title: 'Mapa del sitio HTML – Todas las herramientas y guías | NanoImage',
    description:
      'Mapa completo de NanoImage.net: enlaces directos a cada herramienta local de compresión, conversión, edición con IA, categorías y guías.',
  },
  pt: {
    title: 'Mapa do site HTML – Todas as ferramentas e guias | NanoImage',
    description:
      'Mapa completo do site NanoImage.net: links diretos para todas as ferramentas locais de compressão, conversão, edição com IA, categorias e guias.',
  },
  ru: {
    title: 'HTML-карта сайта — все инструменты и руководства | NanoImage',
    description:
      'Полная HTML-карта сайта NanoImage.net: прямые ссылки на конвертеры HEIC в JPG, AVIF в PNG, сжатие, ИИ-удаление фона и водяных знаков.',
  },
  hi: {
    title: 'HTML साइटमैप – सभी ब्राउज़र इमेज टूल और गाइड | NanoImage',
    description:
      'NanoImage.net का संपूर्ण HTML साइटमैप: HEIC से JPG, AVIF से PNG, 100KB कम्प्रेशन, AI बैकग्राउंड व वॉटरमार्क रिमूवर, श्रेणी हब और गाइड के सीधे लिंक।',
  },
  id: {
    title: 'Peta Situs HTML – Semua Alat Gambar & Panduan | NanoImage',
    description:
      'Peta situs HTML lengkap NanoImage.net: tautan langsung ke semua konverter HEIC ke JPG, AVIF ke PNG, kompresor, penghapus latar AI, kategori, dan panduan.',
  },
}

export const BLOG_META: Record<string, PageMeta> = {
  en: {
    title: "NanoImage Blog - Image Tools Guides",
    description: "Tips, guides, and updates about image compression, resizing, conversion, and more from the NanoImage team.",
  },
  'zh-CN': {
    title: "NanoImage 博客 - 图片工具使用指南",
    description: "来自 NanoImage 团队关于图片压缩、调整大小、格式转换等主题的技巧与指南。",
  },
  'zh-TW': {
    title: "NanoImage 部落格 - 圖片工具使用指南",
    description: "來自 NanoImage 團隊關於圖片壓縮、調整大小、格式轉換等主題的技巧與指南。",
  },
  ja: {
    title: "NanoImage ブログ - 画像ツール活用ガイド",
    description: "NanoImageチームによる画像圧縮・リサイズ・変換などのヒントとガイド。",
  },
  ko: {
    title: "NanoImage 블로그 - 이미지 도구 가이드",
    description: "NanoImage 팀의 이미지 압축, 크기 조정, 변환 등에 관한 팁과 가이드.",
  },
  fr: {
    title: "Blog NanoImage - Guides d'outils image",
    description: "Conseils, guides et actualités sur la compression, le redimensionnement et la conversion d'images par l'équipe NanoImage.",
  },
  es: {
    title: "Blog NanoImage - Guías de herramientas de imagen",
    description: "Consejos, guías y novedades sobre compresión, redimensionamiento y conversión de imágenes del equipo NanoImage.",
  },
  pt: {
    title: "Blog NanoImage - Guias de ferramentas de imagem",
    description: "Dicas, guias e atualizações sobre compressão, redimensionamento e conversão de imagens da equipe NanoImage.",
  },
  ru: {
    title: "Блог NanoImage - Руководства по инструментам для изображений",
    description: "Советы, руководства и обновления по сжатию, изменению размера и конвертации изображений от команды NanoImage.",
  },
  hi: {
    title: "NanoImage ब्लॉग - इमेज टूल गाइड और टिप्स",
    description: "NanoImage टीम की ओर से इमेज कम्प्रेशन, रीसाइज़, फ़ॉर्मेट रूपांतरण और गोपनीयता पर उपयोगी टिप्स और गाइड।",
  },
  id: {
    title: "Blog NanoImage - Panduan Alat Gambar & Tips",
    description: "Tips, panduan, dan pembaruan tentang kompresi gambar, ubah ukuran, konversi format, dan privasi dari tim NanoImage.",
  },
}

export const HOW_META: Record<string, PageMeta> = {
  en: {
    title: "How NanoImage Works - Free Browser-Based Image Tools",
    description: "Learn how NanoImage processes your images 100% in the browser using Canvas API. No server uploads, no accounts.",
  },
  'zh-CN': {
    title: "NanoImage 工作原理 - 免费浏览器图片处理工具",
    description: "了解 NanoImage 如何使用 Canvas API 在浏览器中 100% 处理您的图片，无需上传服务器，无需账号。",
  },
  'zh-TW': {
    title: "NanoImage 工作原理 - 免費瀏覽器圖片處理工具",
    description: "了解 NanoImage 如何使用 Canvas API 在瀏覽器中 100% 處理您的圖片，無需上傳伺服器，無需帳號。",
  },
  ja: {
    title: "NanoImageの仕組み - 無料ブラウザ画像処理ツール",
    description: "NanoImageがCanvas APIを使ってブラウザ内で100%処理する仕組みを学びましょう。サーバー送信なし、アカウント不要。",
  },
  ko: {
    title: "NanoImage 작동 방식 - 무료 브라우저 이미지 도구",
    description: "NanoImage가 Canvas API를 사용해 브라우저에서 100% 이미지를 처리하는 방법을 알아보세요. 서버 업로드 없음, 계정 불필요.",
  },
  fr: {
    title: "Comment fonctionne NanoImage - Outils image gratuits dans le navigateur",
    description: "Découvrez comment NanoImage traite vos images à 100% dans le navigateur avec l'API Canvas. Sans upload, sans compte.",
  },
  es: {
    title: "Cómo funciona NanoImage - Herramientas de imagen gratuitas en el navegador",
    description: "Descubra cómo NanoImage procesa sus imágenes 100% en el navegador con la API Canvas. Sin subida, sin cuenta.",
  },
  pt: {
    title: "Como o NanoImage funciona - Ferramentas de imagem gratuitas no navegador",
    description: "Saiba como o NanoImage processa suas imagens 100% no navegador com a API Canvas. Sem upload, sem conta.",
  },
  ru: {
    title: "Как работает NanoImage - Бесплатные инструменты для изображений в браузере",
    description: "Узнайте, как NanoImage обрабатывает изображения на 100% в браузере через Canvas API. Без загрузки на сервер, без аккаунта.",
  },
  hi: {
    title: "NanoImage कैसे काम करता है - मुफ़्त ब्राउज़र इमेज टूल",
    description: "जानें कि NanoImage Canvas API की मदद से 100% आपके ब्राउज़र में इमेज कैसे प्रोसेस करता है — कोई सर्वर अपलोड नहीं, कोई खाता नहीं।",
  },
  id: {
    title: "Cara Kerja NanoImage - Alat Gambar Gratis di Browser",
    description: "Pelajari cara NanoImage memproses gambar Anda 100% di browser menggunakan Canvas API. Tanpa unggah server, tanpa akun.",
  },
}

export const CLI_META: Record<string, PageMeta> = {
  en: {
    title: "NanoImage CLI - Command Line Image Processing Tool",
    description: "Process images from the terminal. Compress, resize, convert, and more with the NanoImage CLI. Install via npm.",
  },
  'zh-CN': {
    title: "NanoImage CLI - 命令行图片处理工具",
    description: "在终端处理图片。使用 NanoImage CLI 进行压缩、调整大小、格式转换等操作，通过 npm 安装。",
  },
  'zh-TW': {
    title: "NanoImage CLI - 命令列圖片處理工具",
    description: "在終端機處理圖片。使用 NanoImage CLI 進行壓縮、調整大小、格式轉換等操作，透過 npm 安裝。",
  },
  ja: {
    title: "NanoImage CLI - コマンドライン画像処理ツール",
    description: "ターミナルから画像を処理。NanoImage CLIで圧縮・リサイズ・変換など。npmでインストール。",
  },
  ko: {
    title: "NanoImage CLI - 명령줄 이미지 처리 도구",
    description: "터미널에서 이미지를 처리하세요. NanoImage CLI로 압축, 크기 조정, 변환 등. npm으로 설치.",
  },
  fr: {
    title: "NanoImage CLI - Outil de traitement d'images en ligne de commande",
    description: "Traitez des images depuis le terminal. Compressez, redimensionnez, convertissez avec le CLI NanoImage. Installation via npm.",
  },
  es: {
    title: "NanoImage CLI - Herramienta de procesamiento de imágenes por línea de comandos",
    description: "Procesa imágenes desde el terminal. Comprime, redimensiona, convierte con NanoImage CLI. Instala via npm.",
  },
  pt: {
    title: "NanoImage CLI - Ferramenta de processamento de imagens por linha de comando",
    description: "Processe imagens pelo terminal. Comprima, redimensione, converta com o NanoImage CLI. Instale via npm.",
  },
  ru: {
    title: "NanoImage CLI - Инструмент обработки изображений командной строки",
    description: "Обрабатывайте изображения из терминала. Сжатие, изменение размера, конвертация с NanoImage CLI. Установка через npm.",
  },
  hi: {
    title: "NanoImage CLI - कमांड लाइन इमेज प्रोसेसिंग टूल",
    description: "टर्मिनल से इमेज प्रोसेस करें। NanoImage CLI से कंप्रेस, रीसाइज़ और कन्वर्ट करें। npm से इंस्टॉल करें।",
  },
  id: {
    title: "NanoImage CLI - Alat Pengolahan Gambar Baris Perintah",
    description: "Proses gambar dari terminal. Kompres, ubah ukuran, konversi, dan lainnya dengan NanoImage CLI. Instal via npm.",
  },
}

export const DOCS_CLI_META: Record<string, PageMeta> = {
  en: {
    title: "NanoImage CLI Documentation - Command Reference",
    description: "Full documentation for the NanoImage CLI. Learn all commands: compress, resize, convert, webp, remove-exif and more.",
  },
  'zh-CN': {
    title: "NanoImage CLI 文档 - 命令参考",
    description: "NanoImage CLI 完整文档。学习所有命令：compress、resize、convert、webp、remove-exif 等。",
  },
  'zh-TW': {
    title: "NanoImage CLI 文件 - 命令參考",
    description: "NanoImage CLI 完整文件。學習所有命令：compress、resize、convert、webp、remove-exif 等。",
  },
  ja: {
    title: "NanoImage CLI ドキュメント - コマンドリファレンス",
    description: "NanoImage CLIの完全なドキュメント。compress、resize、convert、webp、remove-exifなど全コマンドを学びましょう。",
  },
  ko: {
    title: "NanoImage CLI 문서 - 명령어 참조",
    description: "NanoImage CLI 전체 문서. compress, resize, convert, webp, remove-exif 등 모든 명령어를 배우세요.",
  },
  fr: {
    title: "Documentation NanoImage CLI - Référence des commandes",
    description: "Documentation complète du CLI NanoImage. Apprenez toutes les commandes : compress, resize, convert, webp, remove-exif et plus.",
  },
  es: {
    title: "Documentación NanoImage CLI - Referencia de comandos",
    description: "Documentación completa del CLI NanoImage. Aprende todos los comandos: compress, resize, convert, webp, remove-exif y más.",
  },
  pt: {
    title: "Documentação NanoImage CLI - Referência de comandos",
    description: "Documentação completa do NanoImage CLI. Aprenda todos os comandos: compress, resize, convert, webp, remove-exif e mais.",
  },
  ru: {
    title: "Документация NanoImage CLI - Справочник команд",
    description: "Полная документация NanoImage CLI. Изучите все команды: compress, resize, convert, webp, remove-exif и другие.",
  },
  hi: {
    title: "NanoImage CLI दस्तावेज़ - कमांड संदर्भ",
    description: "NanoImage CLI के सभी कमांड (compress, resize, convert, webp, remove-exif आदि) की पूरी संदर्भ मार्गदर्शिका।",
  },
  id: {
    title: "Dokumentasi NanoImage CLI - Referensi Perintah",
    description: "Dokumentasi lengkap NanoImage CLI. Pelajari semua perintah: compress, resize, convert, webp, remove-exif, dan lainnya.",
  },
}

export const PRIVACY_META: Record<string, PageMeta> = {
  en: { title: "Privacy Policy - NanoImage", description: "NanoImage privacy policy. Your images are processed locally and never uploaded to our servers." },
  'zh-CN': { title: "隐私政策 - NanoImage", description: "NanoImage 隐私政策。您的图片在本地处理，从不上传至我们的服务器。" },
  'zh-TW': { title: "隱私政策 - NanoImage", description: "NanoImage 隱私政策。您的圖片在本地處理，從不上傳至我們的伺服器。" },
  ja: { title: "プライバシーポリシー - NanoImage", description: "NanoImageのプライバシーポリシー。画像はローカルで処理され、サーバーにアップロードされることはありません。" },
  ko: { title: "개인정보 처리방침 - NanoImage", description: "NanoImage 개인정보 처리방침. 이미지는 로컬에서 처리되며 서버에 업로드되지 않습니다." },
  fr: { title: "Politique de confidentialité - NanoImage", description: "Politique de confidentialité NanoImage. Vos images sont traitées localement et ne sont jamais téléchargées vers nos serveurs." },
  es: { title: "Política de privacidad - NanoImage", description: "Política de privacidad de NanoImage. Tus imágenes se procesan localmente y nunca se suben a nuestros servidores." },
  pt: { title: "Política de privacidade - NanoImage", description: "Política de privacidade do NanoImage. Suas imagens são processadas localmente e nunca enviadas para nossos servidores." },
  ru: { title: "Политика конфиденциальности - NanoImage", description: "Политика конфиденциальности NanoImage. Ваши изображения обрабатываются локально и никогда не загружаются на наши серверы." },
  hi: { title: "गोपनीयता नीति - NanoImage", description: "NanoImage गोपनीयता नीति। आपकी इमेज स्थानीय रूप से प्रोसेस होती हैं और कभी हमारे सर्वर पर अपलोड नहीं की जातीं।" },
  id: { title: "Kebijakan Privasi - NanoImage", description: "Kebijakan privasi NanoImage. Gambar Anda diproses secara lokal dan tidak pernah diunggah ke server kami." },
}

export const TERMS_META: Record<string, PageMeta> = {
  en: { title: "Terms of Use - NanoImage", description: "Terms of use for NanoImage image processing tools." },
  'zh-CN': { title: "使用条款 - NanoImage", description: "NanoImage 图片处理工具使用条款。" },
  'zh-TW': { title: "使用條款 - NanoImage", description: "NanoImage 圖片處理工具使用條款。" },
  ja: { title: "利用規約 - NanoImage", description: "NanoImage画像処理ツールの利用規約。" },
  ko: { title: "이용 약관 - NanoImage", description: "NanoImage 이미지 처리 도구 이용 약관." },
  fr: { title: "Conditions d'utilisation - NanoImage", description: "Conditions d'utilisation des outils de traitement d'images NanoImage." },
  es: { title: "Términos de uso - NanoImage", description: "Términos de uso de las herramientas de procesamiento de imágenes NanoImage." },
  pt: { title: "Termos de uso - NanoImage", description: "Termos de uso das ferramentas de processamento de imagens NanoImage." },
  ru: { title: "Условия использования - NanoImage", description: "Условия использования инструментов обработки изображений NanoImage." },
  hi: { title: "उपयोग की शर्तें - NanoImage", description: "NanoImage इमेज प्रोसेसिंग टूल की उपयोग की शर्तें।" },
  id: { title: "Ketentuan Penggunaan - NanoImage", description: "Ketentuan penggunaan alat pengolahan gambar NanoImage." },
}

/**
 * Get FAQ items, HowTo section, and breadcrumb home label for a tool page.
 * Used by page.tsx files to build FAQPage + HowTo JSON-LD.
 */
export function getToolSchemaData(
  urlLang: string,
  slug: string,
): {
  faqs: { q: string; a: string }[]
  toolSection?: { howToTitle: string; howTo: string[]; howToStepNames?: string[] }
  /** Long-form copy for SoftwareApplication schema (falls back to meta description). */
  appDescription?: string
  homeLabel: string
  toolsLabel: string
  toolsUrl: string
  breadcrumbName: string
  toolSeo?: ToolSeoExtras
} {
  const t = getTranslations(urlLang)
  const items = (t.faqs.items as Record<string, { q: string; a: string }[]>)[slug] ?? []
  const grid = slug === 'grid-maker' ? gridGuide[(URL_TO_LANG[urlLang] ?? 'en') as LangCode] : undefined
  const market = getMarketGuide(urlLang, slug)
  const baseFaqs = grid ? [grid.printFaq, ...items] : items
  const faqs = market ? [market.faq, ...baseFaqs] : baseFaqs
  const toolSection = t.faqs.toolSections?.[slug]
  const homeLabel = t.breadcrumbs.home ?? 'Home'
  const toolsLabel = t.breadcrumbs.tools ?? 'Tools'
  const extras = TOOL_SEO_EXTRAS[slug]
  const features = localizedFeatures(urlLang, slug, market)
    ?? (market ? [market.h1, market.heading, market.check] : undefined)
  const toolEntry = (t.toolsData as Record<string, { name: string; description: string; breadcrumbName?: string }>)?.[slug]
  const enEntry = (en.toolsData as Record<string, { name: string; description: string; breadcrumbName?: string }>)?.[slug]
  const card = slug === 'compress-image-to-20kb' ? t.compressImageHub?.to20
    : slug === 'compress-image-to-50kb' ? t.compressImageHub?.to50 : undefined
  const breadcrumbName = toolEntry?.breadcrumbName ?? toolEntry?.name ?? card?.title ?? enEntry?.breadcrumbName ?? enEntry?.name ?? slug
  const categoryId = tools.find((t) => t.slug === slug)?.category
  const toolsUrl = categoryId
    ? buildToolsCategoryUrl(urlLang, categoryId)
    : buildToolsIndexUrl(urlLang)

  return {
    faqs,
    toolSection: market && !toolSection?.howTo?.length
      ? { howToTitle: market.heading, howTo: market.steps }
      : toolSection ? {
          howToTitle: toolSection.howToTitle,
          howTo: toolSection.howTo,
          howToStepNames: toolSection.howToStepNames,
        }
      : undefined,
    appDescription: market?.description ?? toolSection?.desc,
    homeLabel,
    toolsLabel,
    toolsUrl,
    breadcrumbName,
    toolSeo: features && extras ? {
      ...extras,
      dateModified: market ? indexing.reviewedOn : extras.dateModified,
      featureList: features,
      howToStepNames: undefined,
    } : grid && urlLang !== 'en' && extras ? {
      ...extras,
      featureList: [
        toolEntry?.description ?? grid.backlink,
        'A4 / Letter / 8 × 10 in · cm / in',
        'A1, B2, C3…',
        'PNG / JPG / PDF',
      ],
    } : extras,
  }
}

// Only reviewed entries participate in search. Unknown pairs stay accessible (tier C).
// Never infer approval from a translated tool name or a fallback percentage.
export function toolTier(lang: string, slug: string): 'S' | 'A' | 'B' | 'C' {
  const table: Record<string, Record<string, string>> = indexing.tools
  const tier = table[slug]?.[lang]
  return tier === 'S' || tier === 'A' || tier === 'B' ? tier : 'C'
}

export function getAvailableToolLangs(slug: string): readonly string[] {
  return INDEXED_URL_LANGS.filter(lang => toolTier(lang, slug) !== 'C')
}

/**
 * Get page-level meta for a given URL lang code.
 * Falls back to English if the lang is not mapped.
 */
export function getPageMeta(
  table: Record<string, PageMeta>,
  urlLang: string,
): PageMeta {
  const langCode = URL_TO_LANG[urlLang] ?? 'en'
  return table[langCode] ?? table['en']
}
