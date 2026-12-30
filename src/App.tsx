'use client'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { ReactNode } from 'react'



import { blogPosts, categories, tools, type BlogPost, type Tool } from './data'
import { useI18n, useLangPath, LANGS, stripLangPrefix, type LangCode } from './i18n'
import { langPath, LANG_TO_URL } from '@/lib/i18n-utils'
import { isBlogLangAvailable } from '@/lib/blog-langs'
import { Breadcrumbs } from '@/src/shared/breadcrumbs'
import { CategoryHubPage } from '@/src/components/CategoryHubPage'
import { LocalHistoryDrawer } from '@/src/components/LocalHistoryDrawer'
import { PwaInstallButton } from '@/src/components/PwaInstallButton'
import { HomeIcon, HOME_TOOL_ICON_MAP, toolIconMap, categoryIconMap } from '@/src/shared/tool-icons'
import { directoryTools, homeTools, menuTools } from '@/src/shared/home-tools'



/**
 * Localized names for the exact-size compressor landing pages.
 * These slugs have no per-language `toolsData` / `nav.toolMenu` entries, so
 * without this fallback they render in English on localized pages (flagged in
 * the 2026-07 SEO audit). Reuses the already-translated compressImageHub keys.
 */
function compressVariantName(t: unknown, slug: string): string | undefined {
  const hub = (t as { compressImageHub?: Record<string, { title?: string }> }).compressImageHub
  if (!hub) return undefined
  const key = {
    'compress-image-to-20kb': 'to20',
    'compress-image-to-50kb': 'to50',
    'compress-image-to-100kb': 'to100',
    'compress-image-to-200kb': 'to200',
    'compress-image-to-500kb': 'to500',
    'compress-image-to-1mb': 'to1m',
  }[slug]
  return key ? hub[key]?.title : undefined
}

/**
 * Localized tool name for nav/menu rendering.
 *
 * The nav used to fall back straight from `nav.toolMenu` to the English
 * `tool.name` in data.ts, skipping `toolsData` — which is fully translated.
 * That rendered "AI Background Remover" / "Object Remover" / "Photo Restore"
 * in English inside the Chinese nav even though zh-CN translations existed.
 * Order: nav.toolMenu → toolsData → compress-hub fallback → English name.
 */
function toolsDataName(t: unknown, slug: string): string | undefined {
  const data = (t as { toolsData?: Record<string, { name?: string }> }).toolsData
  return data?.[slug]?.name
}

function localizeBlogPost(post: BlogPost, lang: LangCode): BlogPost {
  const localized = post.localizations?.[lang] ?? (lang !== 'zh-CN' ? post.localizations?.en : undefined)
  return localized ? { ...post, ...localized } : post
}

function blogPathForLang(lang: LangCode, slug: string): string {
  const urlLang = LANG_TO_URL[lang]
  if (!urlLang) return `/blog/${slug}`
  return isBlogLangAvailable(urlLang, slug) ? `/${urlLang}/blog/${slug}` : `/blog/${slug}`
}

function sortBlogPostsByDateDesc(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date))
}

const HOME_FAQ_ENTRIES: Record<LangCode, { latestFromBlog: string; faqTitle: string; items: { q: string; a: string }[] }> = {
  en: {
    latestFromBlog: 'Latest from the blog',
    faqTitle: 'Frequently Asked Questions',
    items: [
      { q: 'Do my images get uploaded to a server?', a: 'No. NanoImage tools run in your browser. Files stay on your device during processing.' },
      { q: 'Is NanoImage free to use?', a: 'Yes. Core tools are free to use with no account required.' },
      { q: 'Which formats are supported?', a: 'Most tools support common formats like JPG, PNG, WebP, and GIF. Some tools support additional formats based on browser support.' },
      { q: 'Can I compress images to exact size limits like 50KB or 100KB?', a: 'Yes. Use the compression tools and target size controls to meet upload limits for forms and portals.' },
      { q: 'Does NanoImage work on mobile?', a: 'Yes. NanoImage is browser-based and works on desktop, tablet, and mobile devices.' },
      { q: 'Do I need to install anything?', a: 'No installation is required. Open the tool in your browser and start processing.' },
      { q: 'Can I process multiple images at once?', a: 'Yes. Batch tools are available for common workflows like compression and format conversion.' },
      { q: 'Does NanoImage include passport photo presets?', a: 'Yes. The Passport Photo Maker includes country-focused presets and print sheet export options.' },
    ],
  },
  'zh-CN': {
    latestFromBlog: '最新博客文章',
    faqTitle: '常见问题',
    items: [
      { q: '图片会被上传到服务器吗？', a: '不会。NanoImage 在浏览器本地处理，文件不会离开您的设备。' },
      { q: 'NanoImage 是免费的吗？', a: '是的，核心工具可免费使用，无需注册。' },
      { q: '支持哪些图片格式？', a: '常见工具支持 JPG、PNG、WebP、GIF 等格式，具体取决于浏览器能力。' },
      { q: '可以压缩到 50KB 或 100KB 这类精确大小吗？', a: '可以，使用目标体积设置即可满足表单上传限制。' },
      { q: '手机上可以用吗？', a: '可以，NanoImage 支持桌面端、平板和手机浏览器。' },
      { q: '需要安装软件吗？', a: '不需要，打开网页即可开始使用。' },
      { q: '支持批量处理吗？', a: '支持，批量压缩与批量转换等常见流程都可以。' },
      { q: '有证件照预设吗？', a: '有，Passport Photo Maker 提供多国家预设和打印版导出。' },
    ],
  },
  'zh-TW': {
    latestFromBlog: '最新部落格文章',
    faqTitle: '常見問題',
    items: [
      { q: '圖片會上傳到伺服器嗎？', a: '不會。NanoImage 在瀏覽器本地處理，檔案不會離開你的裝置。' },
      { q: 'NanoImage 免費嗎？', a: '是的，核心工具可免費使用，無需註冊。' },
      { q: '支援哪些格式？', a: '常見工具支援 JPG、PNG、WebP、GIF 等格式，依瀏覽器能力而定。' },
      { q: '可以壓縮到 50KB、100KB 這種精確大小嗎？', a: '可以，透過目標大小設定即可符合上傳限制。' },
      { q: '手機可以使用嗎？', a: '可以，桌機、平板、手機都能用。' },
      { q: '需要安裝軟體嗎？', a: '不需要，開啟網頁即可使用。' },
      { q: '支援批次處理嗎？', a: '支援，像批次壓縮與批次轉檔都可使用。' },
      { q: '有證件照預設嗎？', a: '有，Passport Photo Maker 提供多國預設與列印版輸出。' },
    ],
  },
  ja: {
    latestFromBlog: '最新ブログ記事',
    faqTitle: 'よくある質問',
    items: [
      { q: '画像はサーバーにアップロードされますか？', a: 'いいえ。NanoImage はブラウザ内で処理し、ファイルは端末外に出ません。' },
      { q: 'NanoImage は無料ですか？', a: 'はい。主要ツールは無料で、アカウント登録も不要です。' },
      { q: '対応フォーマットは？', a: 'JPG、PNG、WebP、GIF などに対応し、詳細はブラウザ仕様に依存します。' },
      { q: '50KB / 100KB などの指定サイズに圧縮できますか？', a: 'できます。目標サイズ設定でフォーム要件に合わせられます。' },
      { q: 'スマホでも使えますか？', a: 'はい。デスクトップ、タブレット、スマホで利用できます。' },
      { q: 'インストールは必要ですか？', a: '不要です。ブラウザで開いてすぐ使えます。' },
      { q: '一括処理はできますか？', a: 'はい。一括圧縮や一括変換に対応しています。' },
      { q: '証明写真プリセットはありますか？', a: 'あります。Passport Photo Maker に国別プリセットと印刷シート機能があります。' },
    ],
  },
  ko: {
    latestFromBlog: '최신 블로그 글',
    faqTitle: '자주 묻는 질문',
    items: [
      { q: '이미지가 서버로 업로드되나요?', a: '아니요. NanoImage는 브라우저에서 처리하며 파일은 기기를 벗어나지 않습니다.' },
      { q: 'NanoImage는 무료인가요?', a: '네. 핵심 도구는 무료이며 회원가입이 필요 없습니다.' },
      { q: '어떤 포맷을 지원하나요?', a: 'JPG, PNG, WebP, GIF 등 일반 포맷을 지원하며 일부는 브라우저에 따라 달라집니다.' },
      { q: '50KB, 100KB처럼 정확한 크기로 압축할 수 있나요?', a: '가능합니다. 목표 용량 설정으로 업로드 제한에 맞출 수 있습니다.' },
      { q: '모바일에서도 되나요?', a: '네. 데스크톱, 태블릿, 모바일 브라우저에서 모두 사용할 수 있습니다.' },
      { q: '설치가 필요한가요?', a: '아니요. 웹에서 바로 실행됩니다.' },
      { q: '일괄 처리도 가능한가요?', a: '네. 일괄 압축, 일괄 변환 등의 작업을 지원합니다.' },
      { q: '여권사진 프리셋이 있나요?', a: '네. Passport Photo Maker에 국가별 프리셋과 인쇄 시트 내보내기가 있습니다.' },
    ],
  },
  fr: {
    latestFromBlog: 'Derniers articles du blog',
    faqTitle: 'Questions fréquentes',
    items: [
      { q: 'Mes images sont-elles envoyées sur un serveur ?', a: 'Non. NanoImage traite vos fichiers dans le navigateur, sans upload.' },
      { q: 'NanoImage est-il gratuit ?', a: 'Oui. Les outils principaux sont gratuits, sans compte.' },
      { q: 'Quels formats sont pris en charge ?', a: 'JPG, PNG, WebP, GIF et autres formats courants selon le navigateur.' },
      { q: 'Puis-je compresser à 50KB ou 100KB exacts ?', a: 'Oui, via les réglages de taille cible pour respecter les limites de formulaires.' },
      { q: 'Fonctionne-t-il sur mobile ?', a: 'Oui, sur desktop, tablette et mobile.' },
      { q: 'Faut-il installer un logiciel ?', a: 'Non, tout fonctionne directement dans le navigateur.' },
      { q: 'Le traitement en lot est-il disponible ?', a: 'Oui, notamment pour la compression et la conversion.' },
      { q: 'Y a-t-il des presets photo passeport ?', a: 'Oui, avec des presets par pays et export planche d’impression.' },
    ],
  },
  es: {
    latestFromBlog: 'Últimos artículos del blog',
    faqTitle: 'Preguntas frecuentes',
    items: [
      { q: '¿Las imágenes se suben al servidor?', a: 'No. NanoImage procesa en el navegador y los archivos no salen del dispositivo.' },
      { q: '¿NanoImage es gratis?', a: 'Sí. Las herramientas principales son gratuitas y sin registro.' },
      { q: '¿Qué formatos soporta?', a: 'JPG, PNG, WebP, GIF y otros formatos comunes según el navegador.' },
      { q: '¿Puedo comprimir a 50KB o 100KB exactos?', a: 'Sí, con el objetivo de tamaño para cumplir límites de formularios.' },
      { q: '¿Funciona en móvil?', a: 'Sí, en escritorio, tablet y móvil.' },
      { q: '¿Necesito instalar algo?', a: 'No, se usa directamente en el navegador.' },
      { q: '¿Tiene procesamiento por lotes?', a: 'Sí, por ejemplo para compresión y conversión.' },
      { q: '¿Incluye presets para foto de pasaporte?', a: 'Sí, Passport Photo Maker incluye presets por país y hoja de impresión.' },
    ],
  },
  pt: {
    latestFromBlog: 'Últimos artigos do blog',
    faqTitle: 'Perguntas frequentes',
    items: [
      { q: 'As imagens são enviadas para um servidor?', a: 'Não. O NanoImage processa no navegador e os arquivos ficam no dispositivo.' },
      { q: 'O NanoImage é gratuito?', a: 'Sim. As ferramentas principais são grátis e sem cadastro.' },
      { q: 'Quais formatos são suportados?', a: 'JPG, PNG, WebP, GIF e outros formatos comuns conforme o navegador.' },
      { q: 'Posso comprimir para 50KB ou 100KB exatos?', a: 'Sim, usando o alvo de tamanho para atender limites de formulários.' },
      { q: 'Funciona no celular?', a: 'Sim, funciona em desktop, tablet e celular.' },
      { q: 'Preciso instalar algo?', a: 'Não, funciona direto no navegador.' },
      { q: 'Tem processamento em lote?', a: 'Sim, incluindo compressão e conversão em lote.' },
      { q: 'Há presets para foto de passaporte?', a: 'Sim, o Passport Photo Maker inclui presets por país e folha para impressão.' },
    ],
  },
  ru: {
    latestFromBlog: 'Последние статьи блога',
    faqTitle: 'Часто задаваемые вопросы',
    items: [
      { q: 'Изображения загружаются на сервер?', a: 'Нет. NanoImage обрабатывает файлы в браузере, они не покидают устройство.' },
      { q: 'NanoImage бесплатный?', a: 'Да. Основные инструменты бесплатны и без регистрации.' },
      { q: 'Какие форматы поддерживаются?', a: 'Поддерживаются JPG, PNG, WebP, GIF и другие форматы в зависимости от браузера.' },
      { q: 'Можно сжать точно до 50KB или 100KB?', a: 'Да, через настройку целевого размера для требований форм.' },
      { q: 'Работает на телефоне?', a: 'Да, работает на desktop, планшете и телефоне.' },
      { q: 'Нужно что-то устанавливать?', a: 'Нет, все работает прямо в браузере.' },
      { q: 'Есть пакетная обработка?', a: 'Да, доступны пакетное сжатие и конвертация.' },
      { q: 'Есть пресеты для фото на паспорт?', a: 'Да, Passport Photo Maker включает пресеты по странам и лист для печати.' },
    ],
  },
  hi: {
    latestFromBlog: 'ब्लॉग से ताज़ा लेख',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    items: [
      { q: 'क्या मेरी इमेज सर्वर पर अपलोड होती हैं?', a: 'नहीं। NanoImage टूल आपके ब्राउज़र में चलते हैं। प्रोसेसिंग के दौरान फ़ाइलें आपके डिवाइस पर ही रहती हैं।' },
      { q: 'क्या NanoImage मुफ़्त है?', a: 'हाँ। सभी मुख्य टूल बिना किसी खाते के मुफ़्त में उपयोग किए जा सकते हैं।' },
      { q: 'कौन-कौन से फ़ॉर्मेट समर्थित हैं?', a: 'अधिकांश टूल JPG, PNG, WebP और GIF जैसे सामान्य फ़ॉर्मेट सपोर्ट करते हैं।' },
      { q: 'क्या मैं 50KB या 100KB जैसे सटीक आकार तक इमेज कंप्रेस कर सकता हूँ?', a: 'हाँ। सरकारी फ़ॉर्म और परीक्षा पोर्टल की सीमा पूरी करने के लिए लक्ष्य-आकार कम्प्रेशन टूल का उपयोग करें।' },
      { q: 'क्या NanoImage मोबाइल पर काम करता है?', a: 'हाँ। NanoImage ब्राउज़र-आधारित है और डेस्कटॉप, टैबलेट व मोबाइल सभी पर काम करता है।' },
      { q: 'क्या मुझे कुछ इंस्टॉल करना होगा?', a: 'किसी इंस्टॉलेशन की ज़रूरत नहीं है। बस अपने ब्राउज़र में टूल खोलें और शुरू करें।' },
      { q: 'क्या मैं एक साथ कई इमेज प्रोसेस कर सकता हूँ?', a: 'हाँ। बैच कम्प्रेशन और बैच कन्वर्ज़न जैसे सामान्य कामों के लिए बैच टूल उपलब्ध हैं।' },
      { q: 'क्या NanoImage में भारत और अंतरराष्ट्रीय पासपोर्ट फ़ोटो प्रीसेट हैं?', a: 'हाँ। पासपोर्ट फ़ोटो मेकर में भारत और अन्य देशों के प्रीसेट तथा 4×6 प्रिंट शीट एक्सपोर्ट विकल्प हैं।' },
    ],
  },
  id: {
    latestFromBlog: 'Terbaru dari blog',
    faqTitle: 'Pertanyaan yang Sering Diajukan',
    items: [
      { q: 'Apakah gambar saya diunggah ke server?', a: 'Tidak. Alat NanoImage berjalan di browser Anda. File tetap berada di perangkat Anda selama pemrosesan.' },
      { q: 'Apakah NanoImage gratis digunakan?', a: 'Ya. Semua alat inti gratis digunakan tanpa perlu membuat akun.' },
      { q: 'Format apa saja yang didukung?', a: 'Sebagian besar alat mendukung format umum seperti JPG, PNG, WebP, dan GIF sesuai dukungan browser.' },
      { q: 'Bisakah saya mengompres gambar ke batas ukuran tepat seperti 50KB atau 100KB?', a: 'Ya. Gunakan alat kompresi ukuran target untuk memenuhi batas unggahan formulir dan portal resmi.' },
      { q: 'Apakah NanoImage berfungsi di ponsel?', a: 'Ya. NanoImage berbasis browser dan berjalan lancar di desktop, tablet, maupun ponsel.' },
      { q: 'Apakah saya perlu menginstal sesuatu?', a: 'Tidak perlu instalasi apa pun. Buka alat di browser Anda dan langsung gunakan.' },
      { q: 'Bisakah saya memproses banyak gambar sekaligus?', a: 'Ya. Alat batch tersedia untuk kompresi massal dan konversi format.' },
      { q: 'Apakah NanoImage menyediakan preset pasfoto & foto paspor?', a: 'Ya. Pembuat Foto Paspor menyediakan preset berbagai negara serta opsi lembar cetak 4×6.' },
    ],
  },
}


/** GEO: answer-first definition + citable quotations (AITDK Citations / Answer-First checks). */
type HomeGeoCopy = {
  definitionTitle: string
  definitionLead: string
  definitionBody: string
  bylinePrefix: string
  authorName: string
  publishedLabel: string
  updatedLabel: string
  citationsTitle: string
  citations: { quote: string; citeLabel: string; href: string }[]
}

const HOME_DATE_PUBLISHED = '2025-06-01'
const HOME_DATE_MODIFIED = '2026-12-29'

const HOME_GEO_COPY: Partial<Record<LangCode, HomeGeoCopy>> = {
  en: {
    definitionTitle: 'What is NanoImage?',
    definitionLead:
      'NanoImage is a free suite of privacy-first image tools that run 100% in your browser — compress, resize, crop, convert, edit, and on-device AI — with no upload, no account, and no server-side processing of your files.',
    definitionBody:
      'Anyone who needs everyday image tasks can open a tool, process the file locally with JavaScript and the Canvas API, then download the result. You can verify privacy in DevTools → Network: no outbound image upload occurs during processing. NanoImage is built for people who want TinyPNG-style convenience without sending photos to a cloud.',
    bylinePrefix: 'By',
    authorName: 'NanoImage Team',
    publishedLabel: 'Published June 1, 2025',
    updatedLabel: 'Updated December 29, 2026',
    citationsTitle: 'Sources & further reading',
    citations: [
      {
        quote:
          'Images remain the predominant resource type on homepages (excluding video): the median desktop page requests about 1,054 KB of images, and the median mobile page about 900 KB.',
        citeLabel: 'HTTP Archive Web Almanac 2024 — Page Weight',
        href: 'https://almanac.httparchive.org/en/2024/page-weight',
      },
      {
        quote:
          'EXIF metadata can include GPS coordinates, device identifiers, and capture timestamps — information many people do not intend to publish when they share a photo online.',
        citeLabel: 'NanoImage — What is EXIF data?',
        href: '/blog/what-is-exif-data',
      },
      {
        quote:
          'Browser-local image tooling keeps originals on-device: processing with the Canvas API never requires uploading the file to a remote editor.',
        citeLabel: 'NanoImage — How it works',
        href: '/how-it-works',
      },
    ],
  },
  'zh-CN': {
    definitionTitle: '什么是 NanoImage？',
    definitionLead:
      'NanoImage 是一套完全在浏览器中运行的免费隐私优先图片工具 — 压缩、缩放、裁剪、转换、编辑与端侧 AI — 无需上传、无需账号，文件不会发到服务器处理。',
    definitionBody:
      '打开工具即可在本地用 JavaScript 与 Canvas API 处理图片并下载结果。可在开发者工具 → Network 中验证：处理过程中没有图片外传请求。NanoImage 面向需要便捷在线修图、又不想把照片交给云端的人。',
    bylinePrefix: '作者',
    authorName: 'NanoImage 团队',
    publishedLabel: '发布于 2025年6月1日',
    updatedLabel: '更新于 2026年12月29日',
    citationsTitle: '参考来源与延伸阅读',
    citations: [
      {
        quote:
          '图片仍是首页（不含视频）的主要资源类型：桌面端首页图片请求量中位数约 1,054 KB，移动端约 900 KB。',
        citeLabel: 'HTTP Archive Web Almanac 2024 — Page Weight',
        href: 'https://almanac.httparchive.org/en/2024/page-weight',
      },
      {
        quote:
          'EXIF 元数据可能包含 GPS、设备标识与拍摄时间 — 许多人在分享照片时并不打算公开这些信息。',
        citeLabel: 'NanoImage — 什么是 EXIF 数据？',
        href: '/blog/what-is-exif-data',
      },
      {
        quote:
          '浏览器本地图片工具把原图留在设备上：用 Canvas API 处理时，无需把文件上传到远程编辑器。',
        citeLabel: 'NanoImage — 工作原理',
        href: '/how-it-works',
      },
    ],
  },
  hi: {
    definitionTitle: 'NanoImage क्या है?',
    definitionLead:
      'NanoImage 100% ब्राउज़र में चलने वाले मुफ़्त, गोपनीयता-प्रथम इमेज टूल का एक संग्रह है — कंप्रेस, रीसाइज़, क्रॉप, कन्वर्ट, एडिट और ऑन-डिवाइस AI — बिना किसी अपलोड, बिना खाता और बिना सर्वर-साइड प्रोसेसिंग के।',
    definitionBody:
      'कोई भी व्यक्ति तुरंत टूल खोलकर JavaScript और Canvas API की मदद से अपने डिवाइस पर स्थानीय रूप से इमेज प्रोसेस और डाउनलोड कर सकता है। आप DevTools → Network में पुष्टि कर सकते हैं कि प्रोसेसिंग के दौरान कोई फ़ाइल बाहर नहीं भेजी जाती।',
    bylinePrefix: 'द्वारा',
    authorName: 'NanoImage टीम',
    publishedLabel: 'प्रकाशित: 1 जून 2025',
    updatedLabel: 'अपडेट: 29 दिसंबर 2026',
    citationsTitle: 'स्रोत और आगे पढ़ें',
    citations: [
      {
        quote:
          'होमपेज पर इमेज अभी भी प्रमुख संसाधन प्रकार हैं (वीडियो को छोड़कर): औसत डेस्कटॉप पेज लगभग 1,054 KB और मोबाइल पेज लगभग 900 KB इमेज अनुरोध करता है।',
        citeLabel: 'HTTP Archive Web Almanac 2024 — Page Weight',
        href: 'https://almanac.httparchive.org/en/2024/page-weight',
      },
      {
        quote:
          'EXIF मेटाडेटा में GPS कोऑर्डिनेट्स, डिवाइस पहचान और फ़ोटो लेने का समय शामिल हो सकता है — जिसे कई लोग ऑनलाइन साझा करते समय छिपाना चाहते हैं।',
        citeLabel: 'NanoImage — EXIF डेटा क्या है?',
        href: '/blog/what-is-exif-data',
      },
      {
        quote:
          'ब्राउज़र-स्थानीय इमेज टूल मूल फ़ोटो को डिवाइस पर ही रखते हैं: Canvas API से प्रोसेसिंग करते समय रिमोट एडिटर पर अपलोड की आवश्यकता नहीं होती।',
        citeLabel: 'NanoImage — यह कैसे काम करता है',
        href: '/how-it-works',
      },
    ],
  },
  id: {
    definitionTitle: 'Apa itu NanoImage?',
    definitionLead:
      'NanoImage adalah rangkaian alat gambar gratis yang mengutamakan privasi dan berjalan 100% di browser Anda — kompres, ubah ukuran, potong, konversi, edit, dan AI di perangkat — tanpa unggah, tanpa akun, dan tanpa pemrosesan di server.',
    definitionBody:
      'Siapa pun dapat membuka alat, memproses file secara lokal menggunakan JavaScript dan Canvas API, lalu langsung mengunduh hasilnya. Anda dapat memverifikasinya di DevTools → Network bahwa tidak ada unggahan gambar keluar selama pemrosesan.',
    bylinePrefix: 'Oleh',
    authorName: 'Tim NanoImage',
    publishedLabel: 'Diterbitkan 1 Juni 2025',
    updatedLabel: 'Diperbarui 29 Desember 2026',
    citationsTitle: 'Sumber & bacaan lanjutan',
    citations: [
      {
        quote:
          'Gambar tetap menjadi jenis sumber daya dominan di halaman beranda (di luar video): median halaman desktop memuat sekitar 1.054 KB gambar, dan halaman seluler sekitar 900 KB.',
        citeLabel: 'HTTP Archive Web Almanac 2024 — Page Weight',
        href: 'https://almanac.httparchive.org/en/2024/page-weight',
      },
      {
        quote:
          'Metadata EXIF dapat menyimpan koordinat GPS, informasi perangkat, dan waktu pengambilan — detail yang sering kali tidak ingin dibagikan saat mengunggah foto online.',
        citeLabel: 'NanoImage — Apa itu data EXIF?',
        href: '/blog/what-is-exif-data',
      },
      {
        quote:
          'Alat gambar lokal di browser menjaga file asli tetap di perangkat: pemrosesan dengan Canvas API tidak pernah memerlukan unggahan ke editor jarak jauh.',
        citeLabel: 'NanoImage — Cara kerja',
        href: '/how-it-works',
      },
    ],
  },
}


// Routing is handled by Next.js; see components/AppShell.tsx
export default function App() { return null }

function useMobileNav() {
  const [isMobileNav, setIsMobileNav] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(max-width: 720px)').matches
  })

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 720px)')
    const sync = () => setIsMobileNav(mq.matches)
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return isMobileNav
}

export function Header({ navigate }: { navigate: (to: string) => void }) {
  const [open, setOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const isMobileNav = useMobileNav()
  const { t, lang, setLang } = useI18n()
  const currentLanguage = LANGS.find(l => l.code === lang)
  const lp = useLangPath()

  const closeToolsMenu = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open || !isMobileNav || typeof window === 'undefined') return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open, isMobileNav])

  // Language switcher: navigate to the same logical page in the chosen language
  const handleSwitchLang = useCallback((code: LangCode) => {
    setLang(code)
    setLangOpen(false)
    if (typeof window !== 'undefined') {
      const clean = stripLangPrefix(window.location.pathname)
      const dest = langPath(code, clean || '/')
      window.location.href = dest
    }
  }, [setLang])

  const menuLabels = t.nav.toolMenu as Record<string, string>

  const toolsDropdown = (
    <>
      {categories.map((category) => (
        <div className="dropdown-group" key={category.id}>
          <p className="dropdown-group-label">{t.categories[category.id]?.title ?? category.title}</p>
          {menuTools
            .filter(tool => tool.category === category.id)
            .map((tool) => (
              <a
                className="dropdown-tool"
                key={tool.slug}
                href={lp(`/${tool.slug}`)}
                tabIndex={open ? 0 : -1}
                onClick={closeToolsMenu}
              >
                <span className={`mini-icon ${category.tone}`}>
                  <HomeIcon name={toolIconMap[tool.slug] ?? categoryIconMap[category.id]} />
                </span>
                <strong>
                  {menuLabels[tool.slug] ?? toolsDataName(t, tool.slug) ?? compressVariantName(t, tool.slug) ?? tool.name}
                  {tool.badge ? <span className="dropdown-tool-badge">{tool.badge}</span> : null}
                </strong>
              </a>
            ))}
          <a
            className="dropdown-view-all"
            href={lp(`/tools/${category.id}`)}
            tabIndex={open ? 0 : -1}
            onClick={closeToolsMenu}
          >
            {t.nav.viewAllInCategory} →
          </a>
        </div>
      ))}
    </>
  )

  const mobileToolsPortal = isMobileNav && open && typeof document !== 'undefined'
    ? createPortal(
        <>
          <button
            type="button"
            className="tools-menu-backdrop"
            aria-label="Close tools menu"
            tabIndex={-1}
            onClick={closeToolsMenu}
          />
          <div
            className="dropdown tools-mobile-sheet"
            role="navigation"
            aria-label={t.nav.tools}
          >
            {toolsDropdown}
          </div>
        </>,
        document.body,
      )
    : null

  return (
    <>
      {mobileToolsPortal}
      <header className={`header${open ? ' header-tools-open' : ''}`}>
      <a className="logo" href={lp('/')} aria-label="NanoImage Home">
        <img src="/assets/brand/logo/nanoimage-logo.svg" alt="NanoImage – Free Online Image Tools" width="170" height="32" />
        <span className="sr-only">NanoImage Home</span>
      </a>
      <nav className={`nav${open ? ' nav-tools-open' : ''}`} aria-label="Primary navigation">
        <div
          className={`tools-menu${open ? ' tools-menu-open' : ''}`}
          onPointerEnter={(event) => {
            if (!isMobileNav && event.pointerType === 'mouse') setOpen(true)
          }}
          onPointerLeave={(event) => {
            if (!isMobileNav && event.pointerType === 'mouse') setOpen(false)
          }}
        >
          <button
            className="nav-link"
            type="button"
            aria-expanded={open}
            aria-haspopup="true"
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              setOpen((value) => !value)
            }}
          >
            {t.nav.tools} <span aria-hidden="true">⌄</span>
          </button>
          {/* Always in DOM for SEO; on mobile the open state renders via portal */}
          <div
            className={`dropdown${open ? '' : ' dropdown-hidden'}${isMobileNav && open ? ' dropdown-portal-active' : ''}`}
            aria-hidden={!open || (isMobileNav && open)}
          >
            {toolsDropdown}
          </div>
        </div>
        <a className="nav-link" href={lp('/how-it-works')}>
          {t.nav.howItWorks}
        </a>
        <a className="nav-link" href={lp('/blog')}>
          {t.nav.blog}
        </a>
      </nav>
      <div className="header-actions">
        <span className="free-tools">{t.nav.freeTools}</span>
        <PwaInstallButton />
        <LocalHistoryDrawer navigate={navigate} />
        <div
          className="lang-menu"
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') setLangOpen(true) }}
          onPointerLeave={(e) => { if (e.pointerType === 'mouse') setLangOpen(false) }}
        >
          <button
            className="language"
            type="button"
            aria-label="Language selector"
            aria-expanded={langOpen}
            onClick={() => setLangOpen((v) => !v)}
          >
            {currentLanguage?.flag ?? '🌐'} {currentLanguage?.label ?? t.lang} ⌄
          </button>
          {langOpen && (
            <div className="lang-dropdown">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  className={lang === l.code ? 'active' : ''}
                  onClick={() => handleSwitchLang(l.code as LangCode)}
                >
                  <span>{l.flag}</span> {l.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
    </>
  )
}

export function TrustPoints({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n()
  return (
    <div className={compact ? 'trust-points compact' : 'trust-points'}>
      <span>{t.tool.worksBrowser}</span>
      <span>{t.tool.staysPrivate}</span>
      <span>{t.tool.free100}</span>
    </div>
  )
}

export function HomePage({
  navigate: _navigate,
  onCompressUpload,
}: {
  navigate: (to: string) => void
  onCompressUpload: (files: File[]) => void
}) {
  const { t, lang } = useI18n()
  const lp = useLangPath()
  const uploadInput = useRef<HTMLInputElement>(null)
  const toolCount = directoryTools.length
  const toolsData = t.toolsData as Record<string, { name?: string; description?: string }>
  const latestPosts = useMemo(() => {
    const urlLang = LANG_TO_URL[lang]
    const pool = urlLang
      ? blogPosts.filter((post) => isBlogLangAvailable(urlLang, post.slug))
      : blogPosts
    return sortBlogPostsByDateDesc(pool.map((post) => localizeBlogPost(post, lang))).slice(0, 3)
  }, [lang])
  const homeSeoCopy = HOME_FAQ_ENTRIES[lang] ?? HOME_FAQ_ENTRIES.en
  const homeGeo = HOME_GEO_COPY[lang] ?? HOME_GEO_COPY.en!
  const homeFaqJsonLd = useMemo(() => {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: homeSeoCopy.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    })
  }, [homeSeoCopy])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: homeFaqJsonLd }}
      />
      <section className="hero-section">
        <div className="hero-copy">
          <h1 className="hero-h1-twoline">
            <span>{t.hero.headline1}</span>
            <span>{t.hero.headline2}</span>
          </h1>
          <p className="hero-desc">{t.hero.subtext.replace('{count}', String(toolCount))}</p>
          <div className="hero-actions">
            <a className="hero-cta-primary" href={lp('/compress-image')}>{t.hero.ctaPrimary}</a>
            <a className="hero-cta-secondary" href={lp('/tools')}>{(t.hero.ctaSecondary ?? 'Browse all {count} tools').replace('{count}', String(toolCount))}</a>
          </div>
        </div>
        <input ref={uploadInput} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden
          onChange={(event) => {
            const file = event.currentTarget.files?.[0]
            if (file) onCompressUpload([file])
            event.currentTarget.value = ''
          }} />
        <button type="button" className="hero-dropzone"
          onClick={() => uploadInput.current?.click()}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault()
            const file = event.dataTransfer.files[0]
            if (file) onCompressUpload([file])
          }}>
          <span className="floating-tool crop"><HomeIcon name="crop" /></span>
          <span className="floating-tool image"><HomeIcon name="image" /></span>
          <span className="floating-tool text"><HomeIcon name="text" /></span>
          <span className="upload-mark"><HomeIcon name="upload" /></span>
          <strong>{t.hero.dropHere}</strong>
          <em>{t.hero.orClick}</em>
          <small>{t.hero.fileTypes}</small>
          <span className="sample-photo" aria-hidden="true">
            <span></span>
          </span>
        </button>
        <TrustPoints compact />
        <div className="home-featured-pills" aria-label="Essential Client-Side Tools">
          <span className="featured-pills-label">
            {lang === 'zh-CN' ? '🔥 热门刚需工具：' : '🔥 Essential Core Tools:'}
          </span>
          <a href={lp('/image-to-pdf')} className="featured-pill-link">
            <strong>{lang === 'zh-CN' ? '多图合并为 PDF' : 'Combine Images into a PDF'}</strong>
          </a>
          <a href={lp('/passport-photo')} className="featured-pill-link">
            <strong>{lang === 'zh-CN' ? '证件照裁剪与打印' : 'Passport Photo Maker'}</strong>
          </a>
          <a href={lp('/compress-image-to-100kb')} className="featured-pill-link">
            <strong>{lang === 'zh-CN' ? '图片压缩至 100 KB 以下' : 'Compress Images Below 100 KB'}</strong>
          </a>
        </div>
      </section>

      <section className="home-answer-first" aria-labelledby="what-is-nanoimage">
        <h2 id="what-is-nanoimage">{homeGeo.definitionTitle}</h2>
        <p className="home-answer-lead">
          <strong>{homeGeo.definitionLead}</strong>
        </p>
        <p>{homeGeo.definitionBody}</p>
        <p className="home-byline">
          <span>
            {homeGeo.bylinePrefix}{' '}
            <a href={lp('/how-it-works')}>{homeGeo.authorName}</a>
          </span>
          <span aria-hidden="true"> · </span>
          <time dateTime={HOME_DATE_PUBLISHED}>{homeGeo.publishedLabel}</time>
          <span aria-hidden="true"> · </span>
          <time dateTime={HOME_DATE_MODIFIED}>{homeGeo.updatedLabel}</time>
        </p>
      </section>

      <section className="why-nanoimage" id="why">
        <div className="why-header">
          <h2>{t.why.title}</h2>
          <p className="why-subtitle">{t.why.subtitle}</p>
        </div>
        <div className="why-table-wrap">
          <table className="why-table">
            <thead>
              <tr>
                <th></th>
                <th className="why-col-nano">NanoImage</th>
                <th>TinyPNG</th>
                <th>Cloud AI Sites</th>
                <th>Desktop Software</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t.why.uploadRequired}</td>
                <td className="why-col-nano why-no">✗</td>
                <td className="why-yes">✓</td>
                <td className="why-yes">✓</td>
                <td className="why-no">✗</td>
              </tr>
              <tr>
                <td>{t.why.accountRequired}</td>
                <td className="why-col-nano why-no">✗</td>
                <td>{t.why.freeTierLimited}</td>
                <td className="why-yes">✓</td>
                <td className="why-no">✗</td>
              </tr>
              <tr>
                <td>{t.why.worksOffline}</td>
                <td className="why-col-nano why-yes">✓</td>
                <td className="why-no">✗</td>
                <td className="why-no">✗</td>
                <td className="why-yes">✓</td>
              </tr>
              <tr>
                <td>{t.why.numTools}</td>
                <td className="why-col-nano why-highlight"><strong>{toolCount}</strong></td>
                <td>1</td>
                <td>3–5</td>
                <td>50+</td>
              </tr>
              <tr>
                <td>{t.why.cost}</td>
                <td className="why-col-nano why-highlight"><strong>$0</strong></td>
                <td>{t.why.freemium}</td>
                <td>$5–20/mo</td>
                <td>$20–50/mo</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="why-cta">
          <p>{t.why.trustedBy}</p>
          <a href={lp('/tools')} className="why-cta-link">{t.why.seeAll.replace('{count}', String(toolCount))}</a>
        </div>
      </section>

      <section className="home-tool-grid" id="tools">
        {[...homeTools]
          // PRD Batch 1 T-5: 首页首屏下方优先推荐第一批改图类 5 个重点工具
          .sort((a, b) => {
            const pinned = [
              'change-color', 'add-text', 'enhance-image', 'change-background', 'black-and-white-image',
              'image-to-pdf', 'passport-photo', 'compress-image-to-100kb',
            ]
            const indexA = pinned.indexOf(a.slug)
            const indexB = pinned.indexOf(b.slug)
            if (indexA !== -1 && indexB !== -1) return indexA - indexB
            if (indexA !== -1) return -1
            if (indexB !== -1) return 1
            return 0
          })
          .map((tool) => {
            const iconSrc = HOME_TOOL_ICON_MAP[tool.slug]
            return (
              <article className="home-tool-card" key={tool.slug}>
                <a href={lp(`/${tool.slug}`)}>
                  <span className="home-tool-icon">
                    {iconSrc ? (
                      <img src={iconSrc} alt="" width={83} height={83} loading="lazy" decoding="async" />
                    ) : (
                      <HomeIcon name={toolIconMap[tool.slug] ?? categoryIconMap[tool.category] ?? 'file'} />
                    )}
                  </span>
                  <div className="home-tool-content">
                    <h3>
                      {toolsData[tool.slug]?.name ?? compressVariantName(t, tool.slug) ?? tool.name}
                      {tool.badge ? <em>{tool.badge}</em> : null}
                    </h3>
                    <p>{toolsData[tool.slug]?.description ?? tool.description}</p>
                  </div>
                </a>
                {tool.slug === 'compress-image' && (
                  <div className="home-tool-quick-targets">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    <span>{(t.home as any)?.quickTargetsLabel ?? 'Quick targets'}:</span>
                    <a href={lp('/compress-image-to-20kb')}>20KB</a>
                    <a href={lp('/compress-image-to-50kb')}>50KB</a>
                    <a href={lp('/compress-image-to-100kb')}>100KB</a>
                    <a href={lp('/compress-image-to-200kb')}>200KB</a>
                    <a href={lp('/compress-image-to-500kb')}>500KB</a>
                    <a href={lp('/compress-image-to-1mb')}>1MB</a>
                  </div>
                )}
              </article>
            )
          })}
      </section>

      {/* Popular compression targets module (per homepage SEO PRD) */}
      <section className="home-popular-targets">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <h2>{(t.home as any)?.popularCompressionTargetsTitle ?? 'Popular image compression targets'}</h2>
        <p className="home-popular-lead">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {(t.home as any)?.popularCompressionTargetsLead ?? 'Need to meet an upload limit? Compress images to a fixed file size directly in your browser.'}
        </p>
        <div className="home-popular-links">
          <a href={lp('/compress-image-to-20kb')}>{compressVariantName(t, 'compress-image-to-20kb') ?? 'Compress Image to 20KB'}</a>
          <a href={lp('/compress-image-to-50kb')}>{compressVariantName(t, 'compress-image-to-50kb') ?? 'Compress Image to 50KB'}</a>
          <a href={lp('/compress-image-to-100kb')}>{compressVariantName(t, 'compress-image-to-100kb') ?? 'Compress Image to 100KB'}</a>
          <a href={lp('/compress-image-to-200kb')}>{compressVariantName(t, 'compress-image-to-200kb') ?? 'Compress Image to 200KB'}</a>
          <a href={lp('/compress-image-to-500kb')}>{compressVariantName(t, 'compress-image-to-500kb') ?? 'Compress Image to 500KB'}</a>
          <a href={lp('/compress-image-to-1mb')}>{compressVariantName(t, 'compress-image-to-1mb') ?? 'Compress Image to 1MB'}</a>
        </div>
      </section>

      <section className="home-latest-blog">
        <div className="home-latest-blog-head">
          <h2>{homeSeoCopy.latestFromBlog}</h2>
          <a href={lp('/blog')}>{t.blog.readMore}</a>
        </div>
        <div className="home-latest-blog-grid">
          {latestPosts.map((post, index) => (
            <a key={post.slug} className="home-latest-blog-card" href={blogPathForLang(lang, post.slug)}>
              <div className="home-latest-blog-cover-wrap">
                {post.coverImage ? (
                  <img
                    className="home-latest-blog-cover"
                    src={`/thumbs${post.coverImage.replace(/\.[a-z]+$/i, '.webp')}`}
                    alt={post.title}
                    width={112}
                    height={76}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <BlogThumb imageSrc={post.coverImage} index={index} small alt={post.title} />
                )}
              </div>
              <div>
                <strong>{post.title}</strong>
                <small>{post.date}</small>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="home-citations" aria-labelledby="sources-heading">
        <h2 id="sources-heading">{homeGeo.citationsTitle}</h2>
        <div className="home-citations-list">
          {homeGeo.citations.map((item) => (
            <blockquote key={item.href} cite={item.href.startsWith('http') ? item.href : undefined}>
              <p>{item.quote}</p>
              <footer>
                <cite>
                  <a
                    href={item.href.startsWith('http') ? item.href : lp(item.href)}
                    {...(item.href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {item.citeLabel}
                  </a>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="home-faq">
        <h2>{homeSeoCopy.faqTitle}</h2>
        <div className="home-faq-grid">
          {homeSeoCopy.items.map((item) => (
            <article key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>
      <TrustBar />
    </>
  )
}


export function CliPage({ navigate }: { navigate: (to: string) => void }) {
  const lp = useLangPath()
  return (
    <section className="page cli-doc-page">
      <Breadcrumbs current="NanoImage CLI" navigate={navigate} />
      <header className="cli-hero-card">
        <span className="cli-pill">Developer Tool · Node.js 18+ · 100% Local</span>
        <h1>NanoImage CLI — Fast Local Image Optimization from Your Terminal</h1>
        <p>
          Run the same privacy-first image workflows you use on NanoImage.net across entire folders, Git hooks, and CI/CD pipelines. Powered locally by libvips/sharp with zero cloud uploads, zero API keys, and deterministic target-KB binary search.
        </p>
        <pre className="article-code-block"><code>{`# Run instantly with npx or install globally
npx nanoimage-cli compress ./public/images --quality 80
npm install -g nanoimage-cli`}</code></pre>
        <div className="hero-actions">
          <a className="hero-cta-primary" href={lp('/docs/cli')}>Read Full Command Reference →</a>
          <a className="hero-cta-secondary" href={lp('/batch-compress')}>Use Browser Batch Compressor</a>
        </div>
      </header>

      <section className="cli-section">
        <h2>Why Developers Choose NanoImage CLI</h2>
        <div className="cli-feature-grid">
          <article className="cli-feature-card">
            <h3>Exact Target-KB Compression</h3>
            <p>Pass <code>--target-kb 100</code> and NanoImage CLI performs binary search over MozJPEG, WebP, or AVIF quality to guarantee every output file stays strictly under your portal or bundle budget.</p>
          </article>
          <article className="cli-feature-card">
            <h3>Folder &amp; Glob Batch Pipelines</h3>
            <p>Point any command at a single image, a directory like <code>./assets</code>, or a glob like <code>&quot;src/**/*.png&quot;</code>. Output directories are created automatically.</p>
          </article>
          <article className="cli-feature-card">
            <h3>Zero Telemetry, Air-Gapped Ready</h3>
            <p>No cloud tokens, rate limits, or third-party uploads. Safe for NDA client assets, medical imagery, internal docs, and offline build runners.</p>
          </article>
          <article className="cli-feature-card">
            <h3>Web Vitals &amp; EXIF Hygiene</h3>
            <p>Bulk-convert legacy PNG/JPG directories to WebP or AVIF for faster Largest Contentful Paint (LCP), and strip GPS/camera EXIF metadata before publishing.</p>
          </article>
        </div>
      </section>

      <section className="cli-section">
        <h2>Core Commands Overview</h2>
        <div className="article-table-wrapper">
          <table className="article-table">
            <thead>
              <tr>
                <th>Command</th>
                <th>Primary Purpose</th>
                <th>Example Usage</th>
                <th>Browser Equivalent</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>nanoimage compress</code></td>
                <td>MozJPEG / PNG palette / WebP / AVIF compression with optional KB cap</td>
                <td><code>nanoimage compress ./photos --target-kb 100 -o ./out</code></td>
                <td><a href={lp('/compress-image')}>Compress Image</a> · <a href={lp('/compress-image-to-100kb')}>100KB Tool</a></td>
              </tr>
              <tr>
                <td><code>nanoimage resize</code></td>
                <td>Resize by width, height, and fit mode without accidental upscaling</td>
                <td><code>nanoimage resize ./hero --width 1600 --fit inside -o ./dist</code></td>
                <td><a href={lp('/resize-image')}>Resize Image</a></td>
              </tr>
              <tr>
                <td><code>nanoimage convert</code></td>
                <td>Cross-format batch conversion across JPG, PNG, WebP, and AVIF</td>
                <td><code>nanoimage convert ./raw-pngs --to webp --quality 85 -o ./webp</code></td>
                <td><a href={lp('/convert-image')}>Convert Image</a></td>
              </tr>
              <tr>
                <td><code>nanoimage webp</code></td>
                <td>Dedicated high-speed WebP asset pipeline with metadata cleanup</td>
                <td><code>nanoimage webp &quot;public/**/*.png&quot; --quality 82 --remove-exif</code></td>
                <td><a href={lp('/png-to-webp')}>PNG to WebP</a> · <a href={lp('/convert-to-webp')}>Convert to WebP</a></td>
              </tr>
              <tr>
                <td><code>nanoimage remove-exif</code></td>
                <td>Strip embedded GPS coordinates, camera serials, and timestamps in place</td>
                <td><code>nanoimage remove-exif ./uploads</code></td>
                <td><a href={lp('/remove-exif')}>Remove EXIF</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="cli-section">
        <h2>Quick Recipes for Everyday Engineering</h2>
        <h3>1. Enforce a 100KB Avatar &amp; Thumbnail Budget</h3>
        <pre className="article-code-block"><code>{`nanoimage compress "./avatars/*.{jpg,png}" --target-kb 100 --output ./avatars-optimized`}</code></pre>
        <h3>2. Convert Marketing Blog PNGs to WebP Before Deploy</h3>
        <pre className="article-code-block"><code>{`nanoimage webp ./public/blog --quality 82 --remove-exif --output ./public/blog-webp`}</code></pre>
        <h3>3. Strip GPS Metadata in a Pre-Commit Hook</h3>
        <pre className="article-code-block"><code>{`nanoimage remove-exif "./content/photos/**/*.{jpg,jpeg,webp}"`}</code></pre>
        <p>
          Need every flag, exit code, and GitHub Actions workflow snippet? Check the <a href={lp('/docs/cli')}>NanoImage CLI Documentation</a>, or use our instant browser tools in the <a href={lp('/tools')}>All Tools Directory</a> when you only have a handful of files.
        </p>
      </section>
    </section>
  )
}

export function DocsCliPage({ navigate }: { navigate: (to: string) => void }) {
  const lp = useLangPath()
  return (
    <section className="page cli-doc-page">
      <Breadcrumbs current="CLI Documentation" navigate={navigate} />
      <header className="cli-hero-card">
        <span className="cli-pill">Reference Manual · v1.x</span>
        <h1>NanoImage CLI Documentation &amp; Command Reference</h1>
        <p>
          Complete syntax, flags, input patterns, and automation examples for <code>nanoimage-cli</code>. Every operation executes locally on your machine using Node.js and sharp — no network upload ever occurs.
        </p>
      </header>

      <section className="cli-section">
        <h2>1. Requirements &amp; Installation</h2>
        <p>NanoImage CLI supports macOS (Apple Silicon &amp; Intel), Linux (x64 &amp; ARM64), and Windows with <strong>Node.js 18.17 or newer</strong>.</p>
        <pre className="article-code-block"><code>{`# Global installation
npm install -g nanoimage-cli

# Project devDependency for CI/CD & prebuild scripts
npm install --save-dev nanoimage-cli

# Verify version and help output
nanoimage --help`}</code></pre>
      </section>

      <section className="cli-section">
        <h2>2. Input Resolution Rules</h2>
        <p>Every subcommand accepts an <code>&lt;input&gt;</code> argument in three interchangeable forms:</p>
        <ul>
          <li><strong>Single file:</strong> <code>nanoimage compress ./hero.png --quality 82</code></li>
          <li><strong>Directory (recursive):</strong> <code>nanoimage compress ./public/images -o ./dist/images</code> — automatically scans <code>.jpg</code>, <code>.jpeg</code>, <code>.png</code>, <code>.webp</code>, <code>.tiff</code>, and <code>.avif</code>.</li>
          <li><strong>Quoted glob pattern:</strong> <code>{`nanoimage webp "content/**/cover.{png,jpg}" --quality 80`}</code></li>
        </ul>
      </section>

      <section className="cli-section">
        <h2>3. Subcommand Reference</h2>

        <h3><code>nanoimage compress &lt;input&gt; [options]</code></h3>
        <p>Compresses JPG (MozJPEG), PNG (palette quantization, level 9), WebP, or AVIF images. Overwrites in place unless <code>--output</code> is provided.</p>
        <div className="article-table-wrapper">
          <table className="article-table">
            <thead>
              <tr><th>Flag</th><th>Default</th><th>Description</th></tr>
            </thead>
            <tbody>
              <tr><td><code>-q, --quality &lt;1-100&gt;</code></td><td><code>80</code></td><td>Maximum encoder quality ceiling.</td></tr>
              <tr><td><code>--target-kb &lt;number&gt;</code></td><td>—</td><td>Binary-searches quality between 1 and <code>--quality</code> so output stays ≤ target KB (the <a href={lp('/compress-image-to-100kb')}>100 KB web tool</a> uses a strict decimal limit).</td></tr>
              <tr><td><code>-o, --output &lt;path&gt;</code></td><td>In-place</td><td>Destination file path (single file) or output directory (batch).</td></tr>
            </tbody>
          </table>
        </div>

        <h3><code>nanoimage resize &lt;input&gt; [options]</code></h3>
        <p>Resizes single images or folders while preserving aspect ratio by default.</p>
        <div className="article-table-wrapper">
          <table className="article-table">
            <thead>
              <tr><th>Flag</th><th>Default</th><th>Description</th></tr>
            </thead>
            <tbody>
              <tr><td><code>-w, --width &lt;px&gt;</code></td><td>—</td><td>Target pixel width (at least one of width or height required).</td></tr>
              <tr><td><code>-h, --height &lt;px&gt;</code></td><td>—</td><td>Target pixel height.</td></tr>
              <tr><td><code>--fit &lt;mode&gt;</code></td><td><code>inside</code></td><td>Resize strategy: <code>inside</code>, <code>cover</code>, <code>contain</code>, <code>fill</code>, or <code>outside</code>.</td></tr>
              <tr><td><code>--enlarge</code></td><td><code>false</code></td><td>Allow upscaling images smaller than target dimensions.</td></tr>
              <tr><td><code>-o, --output &lt;path&gt;</code></td><td>Required</td><td>Output file or directory path.</td></tr>
            </tbody>
          </table>
        </div>

        <h3><code>nanoimage convert &lt;input&gt; [options]</code></h3>
        <p>Converts across <code>jpg</code>, <code>png</code>, <code>webp</code>, and <code>avif</code>. When converting transparent PNGs to JPG, pass <code>--background &quot;#ffffff&quot;</code> to flatten cleanly.</p>
        <pre className="article-code-block"><code>{`nanoimage convert ./screenshots --to jpg --quality 88 --background "#ffffff" -o ./screenshots-jpg`}</code></pre>

        <h3><code>nanoimage webp &lt;input&gt; [options]</code></h3>
        <p>Dedicated WebP batch converter with optional metadata stripping (<code>--remove-exif</code>) and quality control (default <code>82</code>).</p>
        <pre className="article-code-block"><code>{`nanoimage webp ./public/assets --quality 82 --remove-exif -o ./public/assets-webp`}</code></pre>

        <h3><code>nanoimage remove-exif &lt;input&gt; [options]</code></h3>
        <p>Atomically strips EXIF, GPS location coordinates, camera serial numbers, and color profile bloat via safe temporary file swap.</p>
        <pre className="article-code-block"><code>{`nanoimage remove-exif ./public/team-photos`}</code></pre>
      </section>

      <section className="cli-section">
        <h2>4. GitHub Actions CI Example</h2>
        <pre className="article-code-block"><code>{`name: Optimize Repo Images
on: [pull_request]
jobs:
  images:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npx nanoimage-cli compress ./public/images --quality 82
      - run: npx nanoimage-cli remove-exif ./public/images`}</code></pre>
        <p>
          Prefer a visual drag-and-drop interface? Explore <a href={lp('/cli')}>NanoImage CLI Overview</a> or jump straight into browser tools like <a href={lp('/batch-compress')}>Batch Compress</a>, <a href={lp('/png-to-webp')}>PNG to WebP</a>, and <a href={lp('/remove-exif')}>Remove EXIF</a>.
        </p>
      </section>
    </section>
  )
}

export function HowItWorksPage({ navigate }: { navigate: (to: string) => void }) {
  const { t } = useI18n()
  const lp = useLangPath()
  const steps = t.how?.steps ?? []
  const benefits = t.how?.benefits ?? []
  const toolsData = t.toolsData as Record<string, { name?: string; description?: string }>
  const flowSlugs = [
    'compress-image',
    'resize-image',
    'crop-image',
    'convert-image',
    'convert-to-webp',
    'image-to-pdf',
    'change-background',
    'add-text',
  ]
  const flowTools = flowSlugs
    .map((slug) => tools.find((tool) => tool.slug === slug))
    .filter((tool): tool is Tool => Boolean(tool))
  const benefitIcons = ['bolt', 'lock', 'sparkle', 'smile']

  return (
    <section className="how-page">
      <Breadcrumbs current={t.how?.breadcrumb ?? 'How it works'} navigate={navigate} />

      <div className="how-hero">
        <div className="how-hero-copy">
          <h1>
            {t.how?.title ?? 'How NanoImage'}
            <br />
            <mark>{t.how?.titleMark ?? 'works'}</mark>
          </h1>
          <p>{t.how?.subtitle ?? 'Simple image tools that run in your browser.'}</p>
          <div className="how-actions">
            <a className="primary" href={lp('/tools')}>{t.how?.exploreAll ?? 'Explore All Tools'}</a>
            <a className="secondary" href={lp('/compress-image')}>{t.how?.tryCompress ?? 'Try Compress Image'}</a>
          </div>
        </div>

        <div className="how-hero-art" aria-hidden="true">
          <span className="tape"></span>
          <div className="how-art-flow" style={{ padding: '4.3rem 1.25rem 4.9rem' }}>
            <span><HomeIcon name="image" /></span>
            <b>→</b>
            <div>
              <i><HomeIcon name="image" /></i>
              <i><HomeIcon name="crop" /></i>
              <i><HomeIcon name="file" /></i>
              <i><HomeIcon name="magic" /></i>
            </div>
            <b>→</b>
            <span><HomeIcon name="download" /></span>
          </div>
          <strong><HomeIcon name="sparkle" /></strong>
          <em>{t.tool?.alwaysFree ?? 'Fast, simple, and always free!'}</em>
        </div>
      </div>

      <h2 className="how-section-title">
        {t.how?.stepsTitle ?? 'Edit images in four easy steps'}
        <HomeIcon name="sparkle" />
      </h2>
      <div className="how-steps-grid">
        {steps.map(([title, desc], index) => (
          <article key={`${title}-${index}`}>
            <span className="step-number">{index + 1}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
            {index === 0 && (
              <div className="step-visual">
                <i><HomeIcon name="crop" /></i>
                <i><HomeIcon name="image" /></i>
                <i><HomeIcon name="file" /></i>
                <i><HomeIcon name="dots" /></i>
              </div>
            )}
            {index === 1 && (
              <div className="step-visual step-2">
                <HomeIcon name="upload" />
                <b>{t.how?.uploadDrop ?? 'Upload or drop here'}</b>
              </div>
            )}
            {index === 2 && (
              <div className="step-visual step-3">
                <small>Quality <em></em> 90%</small>
                <small>Format <strong>WebP</strong></small>
                <label><input type="checkbox" defaultChecked readOnly /> {t.how?.keepTransparency ?? 'Keep transparency'}</label>
              </div>
            )}
            {index === 3 && (
              <div className="step-visual step-4">
                <strong><HomeIcon name="check" /></strong>
                <p>{t.how?.ready ?? 'Your image is ready!'}</p>
                <button type="button">{t.how?.download ?? 'Download'}</button>
              </div>
            )}
          </article>
        ))}
      </div>

      <h2 className="how-section-title">{t.how?.whyTitle ?? 'Why people love NanoImage'}</h2>
      <div className="how-benefits-grid">
        {benefits.map(([title, desc], index) => (
          <article key={`${title}-${index}`}>
            <span><HomeIcon name={benefitIcons[index]} /></span>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>

      <h2 className="how-section-title">{t.how?.flowTitle ?? 'All tools follow the same simple flow'}</h2>
      <div className="how-tool-flow">
        {flowTools.map((tool) => (
          <a key={tool.slug} href={lp(`/${tool.slug}`)}>
            <span><HomeIcon name={toolIconMap[tool.slug] ?? categoryIconMap[tool.category] ?? 'file'} /></span>
            <small>{toolsData[tool.slug]?.name ?? compressVariantName(t, tool.slug) ?? tool.name}</small>
          </a>
        ))}
        <a href={lp('/tools')}>
          <span><HomeIcon name="dots" /></span>
          <small>{t.how?.exploreAll ?? 'Explore All Tools'}</small>
        </a>
      </div>

      <div className="how-cta">
        <span><HomeIcon name="image" /></span>
        <div>
          <h2>{t.how?.ctaTitle ?? 'Ready to fix an image?'}</h2>
          <p>{t.how?.ctaDesc ?? 'Pick a tool and get started in seconds.'}</p>
        </div>
        <a className="primary" href={lp('/tools')}>{t.how?.exploreAll ?? 'Explore All Tools'}</a>
        <a className="secondary" href={lp('/compress-image')}>{t.how?.tryCompress ?? 'Try Compress Image'}</a>
      </div>

      <div className="how-mini-trust">
        <span><HomeIcon name="bolt" /> {t.tool?.worksBrowser ?? 'Runs in your browser'}</span>
        <span><HomeIcon name="lock" /> {t.tool?.staysPrivate ?? 'Your files stay private'}</span>
        <span><HomeIcon name="sparkle" /> {t.tool?.free100 ?? 'Free to use, forever'}</span>
      </div>
    </section>
  )
}

export function BlogPage({ navigate: _navigate }: { navigate: (to: string) => void }) {
  const { t, lang } = useI18n()
  const lp = useLangPath()
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState(t.blog?.filters?.[0] ?? 'All')
  const urlLang = LANG_TO_URL[lang]
  const availablePosts = urlLang
    ? blogPosts.filter((p) => isBlogLangAvailable(urlLang, p.slug))
    : blogPosts
  const posts = sortBlogPostsByDateDesc(availablePosts.map((p) => localizeBlogPost(p, lang)))
  const filters = t.blog?.filters ?? ['All']
  const effectiveFilter = filters.includes(activeFilter) ? activeFilter : filters[0]
  const normalizedSearch = search.trim().toLowerCase()
  const visiblePosts = posts.filter((post) => {
    const matchesSearch = !normalizedSearch || [post.title, post.excerpt, post.category]
      .some((value) => value.toLowerCase().includes(normalizedSearch))
    const matchesFilter = effectiveFilter === filters[0] || post.category.toLowerCase().includes(effectiveFilter.toLowerCase())
    return matchesSearch && matchesFilter
  })
  const latestPosts = posts.slice(0, 4)
  const featuredPost = posts[0]

  return (
    <section className="blog-page">
      <div className="blog-hero">
        <div>
          <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
            <a href={lp('/')}>{t.breadcrumbs?.home ?? 'Home'}</a>
            <span>/</span>
            <span>{t.blog?.breadcrumb ?? 'Blog'}</span>
          </nav>
          <h1>{t.blog?.title ?? 'NanoImage Blog'}</h1>
          <p>{t.blog?.subtitle ?? 'Tips, guides, and updates for everyday image tasks.'}</p>
        </div>
        {featuredPost && (
          <a className="blog-thumb-button" href={blogPathForLang(lang, featuredPost.slug)} aria-label={featuredPost.title}>
            <BlogThumb index={0} imageSrc={featuredPost.coverImage} large alt={featuredPost.title} />
          </a>
        )}
      </div>

      <div className="blog-shell">
        <main className="blog-main-card">
          <div className="blog-filter-row">
            <div>
              {filters.map((filter) => (
                <button
                  className={filter === effectiveFilter ? 'active' : ''}
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <label>
              <HomeIcon name="search" />
              <input
                type="search"
                value={search}
                placeholder={t.blog?.search ?? 'Search articles...'}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </div>

          {visiblePosts.length ? (
            visiblePosts.map((post, index) => (
              <article className="blog-list-item" key={post.slug}>
                <a className="blog-thumb-button" href={blogPathForLang(lang, post.slug)} aria-label={post.title}>
                  <BlogThumb index={index} imageSrc={post.coverImage} alt={post.title} />
                </a>
                <div>
                  <span className="blog-new-badge">{post.category}</span>
                  <h2>
                    <a className="blog-title-button" href={blogPathForLang(lang, post.slug)}>{post.title}</a>
                  </h2>
                  <small>{post.date} · {post.readTime}</small>
                  <p>{post.excerpt}</p>
                  <a href={blogPathForLang(lang, post.slug)}>{t.blog?.readMore ?? 'Read more →'}</a>
                </div>
              </article>
            ))
          ) : (
            <div className="blog-empty">
              <strong>{t.blog?.noResults ?? 'No articles found.'}</strong>
              <p>{t.blog?.search ?? 'Search articles...'}</p>
            </div>
          )}
        </main>

        <aside className="blog-sidebar">
          <section className="blog-side-card popular">
            <h2><HomeIcon name="sparkle" /> {t.blog?.sidebarLatest ?? 'Latest Posts'}</h2>
            {latestPosts.map((post, index) => (
              <button key={post.slug} type="button" onClick={() => { window.location.href = blogPathForLang(lang, post.slug) }}>
                <BlogThumb index={index} imageSrc={post.coverImage} small alt={post.title} />
                <span>
                  <strong>{post.title}</strong>
                  <small>{post.date}</small>
                </span>
              </button>
            ))}
          </section>

          <section className="blog-side-card subscribe">
            <span><HomeIcon name="lock" /></span>
            <h2>{t.blog?.sidebarStayInLoop ?? 'Stay in the loop'}</h2>
            <p>{t.blog?.sidebarStayDesc ?? 'Get tips and updates from NanoImage.'}</p>
            <input type="email" placeholder={t.blog?.sidebarEmail ?? 'Your email address'} />
            <button type="button">{t.blog?.sidebarSubscribe ?? 'Subscribe'}</button>
            <small>{t.blog?.sidebarPrivacy ?? 'We respect your privacy.'}</small>
          </section>
        </aside>
      </div>
    </section>
  )
}

function renderInlineMarkdown(text: string, resolveHref?: (href: string) => string): ReactNode[] {
  const nodes: ReactNode[] = []
  const tokenPattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g
  let lastIndex = 0
  let tokenIndex = 0

  for (const match of text.matchAll(tokenPattern)) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index))
    const token = match[0]
    if (token.startsWith('**')) {
      nodes.push(<strong key={`strong-${tokenIndex}`}>{token.slice(2, -2)}</strong>)
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (linkMatch) {
        const [, label, href] = linkMatch
        const dest = resolveHref ? resolveHref(href) : href
        nodes.push(<a href={dest} key={`link-${tokenIndex}`}>{label}</a>)
      }
    }
    lastIndex = match.index + token.length
    tokenIndex += 1
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))
  return nodes.length ? nodes : [text]
}

function renderBlogMarkdown(markdown: string, resolveHref?: (href: string) => string): ReactNode[] {
  const lines = markdown.split('\n')
  const nodes: ReactNode[] = []
  let index = 0

  while (index < lines.length) {
    const rawLine = lines[index]
    const line = rawLine.trim()

    if (!line) {
      index += 1
      continue
    }

    if (line.startsWith('```')) {
      const language = line.slice(3).trim()
      const codeLines: string[] = []
      index += 1
      while (index < lines.length && !lines[index].trim().startsWith('```')) {
        codeLines.push(lines[index])
        index += 1
      }
      nodes.push(
        <pre className="article-code-block" key={`code-${index}`}>
          <code>{language ? `${language}\n${codeLines.join('\n')}` : codeLines.join('\n')}</code>
        </pre>,
      )
      index += 1
      continue
    }

    if (/^\|.+\|$/.test(line) && index + 1 < lines.length && /^\|?[\s:|-]+\|[\s:|-|]*$/.test(lines[index + 1].trim())) {
      const tableLines: string[] = [line]
      index += 2
      while (index < lines.length && /^\|.+\|$/.test(lines[index].trim())) {
        tableLines.push(lines[index].trim())
        index += 1
      }
      const rows = tableLines.map((tableLine) => tableLine.replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim()))
      const [head, ...body] = rows
      nodes.push(
        <div className="article-table-wrapper" key={`table-${index}`}>
          <table className="article-table">
            <thead>
              <tr>{head.map((cell, cellIndex) => <th key={cellIndex}>{renderInlineMarkdown(cell, resolveHref)}</th>)}</tr>
            </thead>
            <tbody>
              {body.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => <td key={cellIndex}>{renderInlineMarkdown(cell, resolveHref)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
      continue
    }

    const imageMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/)
    if (imageMatch) {
      nodes.push(<img alt={imageMatch[1]} className="article-inline-image" key={`img-${index}`} src={imageMatch[2]} />)
      index += 1
      continue
    }

    if (line.startsWith('### ')) {
      nodes.push(<h3 key={`h3-${index}`}>{renderInlineMarkdown(line.slice(4), resolveHref)}</h3>)
      index += 1
      continue
    }

    if (line.startsWith('## ')) {
      nodes.push(<h2 key={`h2-${index}`}>{renderInlineMarkdown(line.slice(3), resolveHref)}</h2>)
      index += 1
      continue
    }

    if (line.startsWith('> ')) {
      nodes.push(<blockquote key={`quote-${index}`}>{renderInlineMarkdown(line.slice(2), resolveHref)}</blockquote>)
      index += 1
      continue
    }

    const bulletMatch = line.match(/^[-*]\s+(.+)$/)
    if (bulletMatch) {
      nodes.push(<p className="article-bullet" key={`bullet-${index}`}>{renderInlineMarkdown(bulletMatch[1], resolveHref)}</p>)
      index += 1
      continue
    }

    const numberedMatch = line.match(/^\d+\.\s+(.+)$/)
    if (numberedMatch) {
      nodes.push(<p className="article-bullet numbered" key={`numbered-${index}`}>{renderInlineMarkdown(numberedMatch[1], resolveHref)}</p>)
      index += 1
      continue
    }

    nodes.push(<p key={`p-${index}`}>{renderInlineMarkdown(line, resolveHref)}</p>)
    index += 1
  }

  return nodes
}

// Place a reproducible task after the article introduction. The normal Markdown
// renderer resolves unprefixed tool paths to the reader's current language.
const ARTICLE_EXAMPLES: Record<string, Partial<Record<LangCode, string>>> = {
  'what-is-grid-maker': {
    en: 'Try this with a 1600 × 1200 reference photo. In the [drawing grid maker](/grid-maker), set 16 columns and 12 rows. Each square covers 100 × 100 pixels. Draw the same grid with 1 cm squares on paper for a 16 × 12 cm sketch.',
    'zh-CN': '拿一张 1600 × 1200 像素的参考图，在[绘画网格工具](/grid-maker)里设为 16 列、12 行，每格就是 100 × 100 像素。纸上每格画 1 厘米，成稿就是 16 × 12 厘米。',
    'zh-TW': '用一張 1600 × 1200 像素的參考圖，在[繪畫網格工具](/grid-maker)裡設定橫向 16 格、縱向 12 格，每格就是 100 × 100 像素。紙上每格畫 1 公分，成稿就是 16 × 12 公分。',
  },
  'quick-image-edits-online': {
    en: 'A cable against a plain wall is a good first test for the [object eraser](/object-remover). Paint over just the cable and check that the edge of the wall stays straight. For a photographed note, compare [grayscale and pure black and white](/black-and-white-image) before printing. Look for faint pencil marks that disappear.',
    'zh-CN': '白墙上多了一根电线，可以用[在线消除笔](/object-remover)沿着线涂，放大检查墙角有没有断。打印手写笔记前，先对比[灰度和纯黑白](/black-and-white-image)，看看浅色铅笔字有没有消失。',
    'zh-TW': '白牆上多了一條電線，可以用[物件消除筆](/object-remover)沿線塗抹，放大檢查牆角有沒有中斷。列印手寫筆記前，先比較[灰階和純黑白](/black-and-white-image)，確認淺色鉛筆字仍然清楚。',
    ja: '白い壁のコードは[消しゴムツール](/object-remover)でなぞり、壁の角が途切れていないか拡大して確認します。手書きのメモは印刷前に[グレースケールと白黒二値](/black-and-white-image)を比べ、薄い鉛筆の線が残る設定を選びましょう。',
    ko: '흰 벽의 전선을 [개체 지우개](/object-remover)로 따라 칠하고 모서리가 끊기지 않았는지 확대해서 확인하세요. 필기를 인쇄하기 전에는 [회색조와 순수 흑백](/black-and-white-image)을 비교해 연한 연필 자국이 남는 설정을 고르세요.',
    fr: 'Sur un mur uni, suivez le câble avec la [gomme](/object-remover) puis vérifiez le bord du mur en zoomant. Avant d’imprimer des notes, comparez [niveaux de gris et noir et blanc pur](/black-and-white-image) pour préserver les traits de crayon pâles.',
    es: 'Repasa el cable de una pared lisa con el [borrador de objetos](/object-remover) y amplía la imagen para revisar la esquina. Antes de imprimir apuntes, compara [escala de grises y blanco y negro puro](/black-and-white-image) para conservar los trazos suaves de lápiz.',
    pt: 'Passe a [borracha de objetos](/object-remover) sobre o fio na parede lisa e confira a quina com zoom. Antes de imprimir anotações, compare [tons de cinza e preto e branco puro](/black-and-white-image) para preservar os traços leves de lápis.',
    ru: 'Проведите [ластиком](/object-remover) вдоль провода на однотонной стене и проверьте угол стены при увеличении. Перед печатью записей сравните [оттенки серого и чёрно-белый режим](/black-and-white-image), чтобы не потерять тонкие карандашные линии.',
  },
  'how-to-make-passport-photo-online-for-free': {
    en: 'Check the issuing authority’s editing rules first. If it permits a digital background change, [try a solid background](/change-background) and inspect the edges of the hair and shoulders at full size. Otherwise, retake the photo against the required backdrop.',
    'zh-CN': '先查看受理机构对照片编辑的规定。如果允许后期换底，可以试试[证件照换底色](/change-background)，再放大检查发丝和双肩的边缘。若不允许，请在规定的背景前重新拍摄。',
    'zh-TW': '先查看受理機關的修圖規定。若允許[變更照片背景](/change-background)，請放大檢查髮絲與肩膀邊緣，再[裁切證件照](/passport-photo)。若不允許，請在指定背景前重拍。',
    ja: '提出先の加工規定を確認し、許可されている場合だけ[背景色を変更](/change-background)してください。髪と肩の輪郭を確認してから[証明写真を切り抜きます](/passport-photo)。加工できない場合は指定の背景で撮り直しましょう。',
    ko: '제출 기관이 허용하는 경우에만 [배경색을 변경](/change-background)하세요. 머리카락과 어깨 윤곽을 확인한 뒤 [증명사진 크기로 자르세요](/passport-photo). 편집이 금지된 경우 지정된 배경에서 다시 촬영하세요.',
    fr: 'Si l’autorité accepte les retouches, [changez le fond](/change-background) et vérifiez les contours des cheveux et des épaules avant de [recadrer la photo](/passport-photo). Sinon, reprenez la photo devant le fond exigé.',
    es: 'Solo si la autoridad permite la edición, [cambia el fondo](/change-background) y revisa el pelo y los hombros antes de [recortar la foto](/passport-photo). Si no, repite la toma con el fondo exigido.',
    pt: 'Se o órgão emissor permitir a edição, [altere o fundo](/change-background) e confira o contorno do cabelo e dos ombros antes de [recortar a foto](/passport-photo). Caso contrário, fotografe novamente com o fundo exigido.',
    ru: 'Если ведомство разрешает обработку, [замените фон](/change-background) и проверьте контуры волос и плеч, затем [обрежьте фото](/passport-photo). Если обработка запрещена, переснимите на требуемом фоне.',
  },
  'how-to-convert-image-to-pdf-online': {
    en: 'Before merging a stack of handwritten pages, try [grayscale and black and white](/black-and-white-image) on the faintest page. Check pencil strokes at full size. Keep the original in color if a stamp or annotation needs its color.',
    'zh-CN': '合并一叠手写材料前，挑字迹最浅的那页，试一下[灰度和纯黑白](/black-and-white-image)，放大核对铅笔字。印章、批注需要保留颜色时，请用彩色原图。',
  },
  'how-to-crop-image-online': {
    en: 'If cropping out a cable would also cut off the subject’s shoulder, keep the frame and [erase the cable](/object-remover) in short strokes. Check the shoulder at full size before saving.',
  },
}

function articleBody(post: BlogPost, lang: LangCode) {
  const body = post.body ?? post.excerpt
  const tip = ARTICLE_EXAMPLES[post.slug]?.[lang]
  if (!tip) return body
  const firstHeading = body.search(/^## /m)
  const split = firstHeading < 0 ? body.length : firstHeading
  return body.slice(0, split) + '\n\n' + tip + '\n\n' + body.slice(split)
}

export function BlogPostPage({ navigate: _navigate, slug }: { navigate: (to: string) => void; slug: string }) {
  const { t, lang } = useI18n()
  const lp = useLangPath()
  const resolveBlogHref = useCallback((href: string) => {
    if (href === 'https://nanoimage.net/passport-photo') return lp('/passport-photo')
    if (!href.startsWith('/') || href.startsWith('/assets/')) return href
    if (href.startsWith('/blog/')) {
      return blogPathForLang(lang, href.slice('/blog/'.length))
    }
    return lp(href)
  }, [lang, lp])
  const urlLang = LANG_TO_URL[lang]
  const availablePosts = urlLang
    ? blogPosts.filter((p) => isBlogLangAvailable(urlLang, p.slug) || p.slug === slug)
    : blogPosts
  const posts = sortBlogPostsByDateDesc(availablePosts.map((p) => localizeBlogPost(p, lang)))
  const postIndex = posts.findIndex((p) => p.slug === slug)
  const post = posts[postIndex] ?? posts[0]
  const previousPost = postIndex > 0 ? posts[postIndex - 1] : null
  const nextPost = postIndex >= 0 && postIndex < posts.length - 1 ? posts[postIndex + 1] : null
  const latestPosts = posts.filter((item) => item.slug !== post.slug).slice(0, 4)
  const tocItems = (post.body ?? '')
    .split('\n')
    .filter((line) => line.startsWith('## '))
    .map((line) => line.slice(3))
    .slice(0, 8)

  if (!post) return null
  return (
    <section className="article-page">
      <div className="article-shell">
        <article className="article-card">
          <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
            <a href={lp('/')}>{t.breadcrumbs?.home ?? 'Home'}</a>
            <span>/</span>
            <a href={lp('/blog')}>{t.blog?.breadcrumb ?? 'Blog'}</a>
            <span>/</span>
            <span>{post.title}</span>
          </nav>

          <span className="article-category">{post.category}</span>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <span><HomeIcon name="file" /> {post.date}</span>
            <span><HomeIcon name="sparkle" /> {post.readTime}</span>
            <span className="share-actions">
              <button type="button" aria-label={t.blog?.share ?? 'Share'}>↗</button>
            </span>
          </div>
          {post.coverImage && <BlogThumb index={postIndex >= 0 ? postIndex : 0} imageSrc={post.coverImage} large alt={post.title} />}
          <p className="article-excerpt">{post.excerpt}</p>
          <div className="article-body">
            {renderBlogMarkdown(articleBody(post, lang), resolveBlogHref)}
          </div>

          <nav className="article-nav" aria-label="Article navigation">
            {previousPost ? (
              <a href={blogPathForLang(lang, previousPost.slug)}>
                {t.blog?.prevPage ?? '← Previous'}
                <small>{previousPost.title}</small>
              </a>
            ) : <span></span>}
            {nextPost ? (
              <a href={blogPathForLang(lang, nextPost.slug)}>
                {t.blog?.nextPage ?? 'Next →'}
                <small>{nextPost.title}</small>
              </a>
            ) : <span></span>}
          </nav>
        </article>

        <aside className="blog-sidebar">
          {tocItems.length > 0 && (
            <section className="blog-side-card about">
              <h2><HomeIcon name="file" /> {t.blog?.toc ?? 'Table of Contents'}</h2>
              {tocItems.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </section>
          )}

          <section className="blog-side-card popular">
            <h2><HomeIcon name="sparkle" /> {t.blog?.sidebarLatest ?? 'Latest Posts'}</h2>
            {latestPosts.map((item, index) => (
              <button key={item.slug} type="button" onClick={() => { window.location.href = blogPathForLang(lang, item.slug) }}>
                <BlogThumb index={index} imageSrc={item.coverImage} small alt={item.title} />
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.date}</small>
                </span>
              </button>
            ))}
          </section>

          <section className="blog-side-card subscribe">
            <span><HomeIcon name="lock" /></span>
            <h2>{t.blog?.sidebarStayInLoop ?? 'Stay in the loop'}</h2>
            <p>{t.blog?.sidebarStayDesc ?? 'Get tips and updates from NanoImage.'}</p>
            <input type="email" placeholder={t.blog?.sidebarEmail ?? 'Your email address'} />
            <button type="button">{t.blog?.sidebarSubscribe ?? 'Subscribe'}</button>
            <small>{t.blog?.sidebarPrivacy ?? 'We respect your privacy.'}</small>
          </section>
        </aside>
      </div>
    </section>
  )
}

export function LegalPage({ markdown }: { markdown: string }) {
  const lines = markdown.split('\n').filter((line) => line.trim().length > 0)
  return (
    <article className="page legal-page">
      {lines.map((line, i) => {
        if (line.startsWith('### ')) return <h3 key={i}>{line.slice(4)}</h3>
        if (line.startsWith('## ')) return <h2 key={i}>{line.slice(3)}</h2>
        if (line.startsWith('# ')) return <h1 key={i}>{line.slice(2)}</h1>
        return <p key={i}>{line}</p>
      })}
    </article>
  )
}

const localizedFooter = {
  ja: {
    resize: '圧縮・サイズ変更',
    privacy: 'AI・証明写真・プライバシー',
    convert: '形式変換・GIF・画像作成',
    resources: 'ツール一覧・ガイド',
    all: 'すべてのツール',
    sitemap: 'サイトマップ',
    optimize: '画像の最適化',
    edit: '画像の編集',
    ai: '端末で使えるAIツール',
    tagline: '画像はお使いの端末のブラウザで処理されます。写真をサーバーに送る必要はありません。',
    siteNav: 'サイトマップ',
    languages: '言語',
    legal: 'サイト情報',
    limit: '申請用の画像を100 KB未満に圧縮',
    passport: '証明写真の切り抜きと印刷',
    pdf: '画像を1つのPDFにまとめる',
    labels: {
      'watermark-remover': '透かしを消す',
      'compress-gif-for-discord': 'Discord用GIF圧縮',
      'batch-compress': '一括圧縮',
      'heic-to-jpg': 'HEIC → JPG',
      'avif-to-png': 'AVIF → PNG',
    } as Record<string, string>,
  },
  es: {
    resize: 'Compresión y tamaño',
    privacy: 'IA, fotos de carné y privacidad',
    convert: 'Conversión, GIF y diseño',
    resources: 'Directorio y recursos',
    all: 'Todas las herramientas',
    sitemap: 'Mapa del sitio',
    optimize: 'Optimizar imágenes',
    edit: 'Editar imágenes',
    ai: 'Herramientas de IA en el dispositivo',
    tagline: 'Edita tus fotos en el navegador. Las imágenes se quedan en tu dispositivo.',
    siteNav: 'Mapa del sitio',
    languages: 'Idiomas',
    legal: 'Información del sitio',
    limit: 'Comprimir una imagen a menos de 100 KB para un formulario',
    passport: 'Recortar e imprimir fotos de carné',
    pdf: 'Unir imágenes en un PDF',
    labels: {
      'watermark-remover': 'Quitar marca de agua',
      'compress-gif-for-discord': 'Comprimir GIF para Discord',
      'batch-compress': 'Comprimir por lotes',
      'heic-to-jpg': 'HEIC → JPG',
      'avif-to-png': 'AVIF → PNG',
    } as Record<string, string>,
  },
}

export function Footer({ navigate: _navigate }: { navigate: (to: string) => void }) {
  const { t, lang } = useI18n()
  const lp = useLangPath()
  const copy = lang === 'ja' || lang === 'es' ? localizedFooter[lang] : undefined
  const menuLabels = t.nav?.toolMenu as Record<string, string> | undefined
  const toolsData = t.toolsData as Record<string, { name?: string; breadcrumbName?: string }> | undefined
  const labelFor = (slug: string, fallback: string) =>
    copy?.labels[slug] ??
    menuLabels?.[slug] ??
    toolsData?.[slug]?.breadcrumbName ??
    compressVariantName(t, slug) ??
    toolsData?.[slug]?.name ??
    fallback

  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer-sitemap" aria-label={copy?.siteNav ?? 'HTML Sitemap'}>
        <div className="site-footer-col brand-col">
          <a className="footer-brand-link" href={lp('/')}>
            <strong>NanoImage.net</strong>
          </a>
          <p className="site-footer-tagline">
            {copy?.tagline ?? (lang === 'zh-CN'
              ? '100% 浏览器本地图片处理工具箱 —— 零服务端上传、免登录、永久免费。'
              : lang === 'hi'
              ? '100% क्लाइंट-साइड इमेज टूलबॉक्स — कोई सर्वर अपलोड नहीं। आपकी फ़ोटो कभी आपके डिवाइस से बाहर नहीं जातीं।'
              : lang === 'id'
              ? 'Kotak Alat Gambar 100% Lokal di Browser — Tanpa Unggah Server. Foto Anda Tidak Pernah Meninggalkan Perangkat.'
              : '100% Client-Side Image Toolbox — No Server Uploads. Your Photos Never Leave Your Device.')}
          </p>
        </div>

        <div className="site-footer-col">
          <h3>{copy?.resize ?? (lang === 'zh-CN' ? '核心压缩与尺寸' : lang === 'hi' ? 'कम्प्रेशन और आकार' : lang === 'id' ? 'Kompresi & Ukuran' : 'Compress & Resize')}</h3>
          <ul>
            <li><a href={lp('/compress-image')}>{labelFor('compress-image', 'Compress Image')}</a></li>
            <li><a href={lp('/compress-image-to-100kb')} title={copy?.limit ?? 'Compress Image to 100KB for Exam & Government Portals'}><strong>{labelFor('compress-image-to-100kb', 'Compress to 100KB')}</strong></a></li>
            <li><a href={lp('/batch-compress')}>{labelFor('batch-compress', 'Batch Compress')}</a></li>
            <li><a href={lp('/resize-image')}>{labelFor('resize-image', 'Resize Image')}</a></li>
            <li><a href={lp('/crop-image')}>{labelFor('crop-image', 'Crop Image')}</a></li>
            <li><a href={lp('/upscale-image')}>{labelFor('upscale-image', 'Upscale Image')}</a></li>
          </ul>
        </div>

        <div className="site-footer-col">
          <h3>{copy?.privacy ?? (lang === 'zh-CN' ? 'AI、证件照与隐私' : lang === 'hi' ? 'AI, पासपोर्ट फ़ोटो और गोपनीयता' : lang === 'id' ? 'AI, Pasfoto & Privasi' : 'AI, ID & Privacy')}</h3>
          <ul>
            <li><a href={lp('/background-remover')}>{labelFor('background-remover', 'AI Background Remover')}</a></li>
            <li><a href={lp('/watermark-remover')}>{labelFor('watermark-remover', 'Watermark Remover')}</a></li>
            <li><a href={lp('/object-remover')}>{labelFor('object-remover', 'Object Remover')}</a></li>
            <li><a href={lp('/photo-restore')}>{labelFor('photo-restore', 'Photo Restore')}</a></li>
            <li><a href={lp('/passport-photo')} title={copy?.passport ?? 'Crop and Print Passport Photos'}><strong>{labelFor('passport-photo', 'Passport Photo Maker')}</strong></a></li>
            <li><a href={lp('/remove-exif')}>{labelFor('remove-exif', 'Remove EXIF & GPS')}</a></li>
            <li><a href={lp('/blur-image')}>{labelFor('blur-image', 'Blur Face & Image')}</a></li>
            <li><a href={lp('/pixelate-image')}>{labelFor('pixelate-image', 'Pixelate Sensitive Info')}</a></li>
          </ul>
        </div>

        <div className="site-footer-col">
          <h3>{copy?.convert ?? (lang === 'zh-CN' ? '格式、动图与创作' : lang === 'hi' ? 'कन्वर्ट, GIF और क्रिएशन' : lang === 'id' ? 'Konversi, GIF & Kreasi' : 'Convert, GIF & Create')}</h3>
          <ul>
            <li><a href={lp('/heic-to-jpg')}>{labelFor('heic-to-jpg', 'HEIC to JPG')}</a></li>
            <li><a href={lp('/avif-to-png')}>{labelFor('avif-to-png', 'AVIF to PNG')}</a></li>
            <li><a href={lp('/png-to-webp')}>{labelFor('png-to-webp', 'PNG to WebP')}</a></li>
            <li><a href={lp('/jpg-to-webp')}>{labelFor('jpg-to-webp', 'JPG to WebP')}</a></li>
            <li><a href={lp('/convert-to-webp')}>{labelFor('convert-to-webp', 'Convert to WebP')}</a></li>
            <li><a href={lp('/convert-image')}>{labelFor('convert-image', 'Convert Image')}</a></li>
            <li><a href={lp('/image-to-pdf')} title={copy?.pdf ?? 'Combine Images into a PDF'}><strong>{labelFor('image-to-pdf', 'Image to PDF')}</strong></a></li>
            <li><a href={lp('/compress-gif-for-discord')}>{labelFor('compress-gif-for-discord', 'Discord GIF Compressor')}</a></li>
            <li><a href={lp('/gif-compressor')}>{labelFor('gif-compressor', 'GIF Compressor')}</a></li>
            <li><a href={lp('/grid-maker')}>{labelFor('grid-maker', 'Drawing & IG Grid Maker')}</a></li>
          </ul>
        </div>

        <div className="site-footer-col">
          <h3>{copy?.resources ?? (lang === 'zh-CN' ? '工具导航与资源' : lang === 'hi' ? 'निर्देशिका और संसाधन' : lang === 'id' ? 'Direktori & Sumber Daya' : 'Directory & Resources')}</h3>
          <ul>
            <li><a href={lp('/tools')}><strong>{copy?.all ?? (lang === 'zh-CN' ? '全部工具目录 (/tools)' : lang === 'hi' ? 'सभी टूल निर्देशिका (/tools)' : lang === 'id' ? 'Direktori Semua Alat (/tools)' : 'All Tools Directory (/tools)')}</strong></a></li>
            <li><a href={lp('/sitemap')}>{copy?.sitemap ?? (lang === 'zh-CN' ? '全站 HTML 网站地图 (/sitemap)' : lang === 'hi' ? 'HTML साइटमैप (/sitemap)' : lang === 'id' ? 'Peta Situs HTML (/sitemap)' : 'HTML Sitemap (/sitemap)')}</a></li>
            <li><a href={lp('/tools/optimize-images')}>{copy?.optimize ?? (lang === 'zh-CN' ? '图片压缩优化分类' : lang === 'hi' ? 'इमेज ऑप्टिमाइज़ हब' : lang === 'id' ? 'Hub Optimasi Gambar' : 'Optimize Images Hub')}</a></li>
            <li><a href={lp('/tools/edit-images')}>{copy?.edit ?? (lang === 'zh-CN' ? '图片裁剪编辑分类' : lang === 'hi' ? 'इमेज एडिट हब' : lang === 'id' ? 'Hub Edit Gambar' : 'Edit Images Hub')}</a></li>
            <li><a href={lp('/tools/ai-tools')}>{copy?.ai ?? (lang === 'zh-CN' ? '端侧 AI 工具分类' : lang === 'hi' ? 'ऑन-डिवाइस AI हब' : lang === 'id' ? 'Hub AI di Perangkat' : 'On-Device AI Hub')}</a></li>
            <li><a href={lp('/blog')}>{t.nav?.blog ?? 'Blog & Guides'}</a></li>
            <li><a href={lp('/cli')}>NanoImage CLI</a></li>
            <li><a href={lp('/how-it-works')}>{t.footer?.about ?? 'How It Works'}</a></li>
          </ul>
        </div>
      </div>

      <div className="site-footer-bottom">
        <span>{(t.footer?.copyright ?? '© 2026 NanoImage. All rights reserved.').replace(/20\d\d/, String(new Date().getFullYear()))}</span>
        <div className="site-footer-langs" aria-label={copy?.languages ?? 'Core languages'}>
          {LANGS.map(({ code, label }) => (
            <a key={code} href={langPath(code, '') || '/'}>{label}</a>
          ))}
        </div>
        <nav aria-label={copy?.legal ?? 'Footer legal'}>
          <a href={lp('/tools')}>{t.nav?.tools ?? 'All Tools'}</a>
          <a href={lp('/how-it-works')}>{t.footer?.about ?? 'About'}</a>
          <a href={lp('/privacy-policy')}>{t.footer?.privacy ?? 'Privacy Policy'}</a>
          <a href={lp('/terms-of-use')}>{t.footer?.terms ?? 'Terms of Use'}</a>
          <a href="mailto:support@nanoimage.net">{t.footer?.contact ?? 'Contact'}</a>
        </nav>
      </div>
    </footer>
  )
}

export function NotFoundPage({ navigate: _navigate }: { navigate: (to: string) => void }) {
  const lp = useLangPath()
  return (
    <section className="page">
      <h1>404</h1>
      <p>Page not found.</p>
      <a href={lp('/')}>Go home</a>
    </section>
  )
}

export function CategoryPage({ categoryId }: { categoryId: string }) {
  return <CategoryHubPage categoryId={categoryId} />
}


/**
 * `alt` defaults to '' only as a last resort. Blog covers are linked article
 * thumbnails, not decoration, so an empty alt drops real content for screen
 * readers and image search — Bing Webmaster flagged missing ALT on 2026-08-07.
 * Callers should pass the post title.
 */
export function BlogThumb({ index, imageSrc, large, small, alt }: { index: number; imageSrc?: string; large?: boolean; small?: boolean; alt?: string }) {
  const icons = ['image', 'lock', 'file', 'crop', 'sparkle', 'convert']
  const icon = icons[index % icons.length]
  return (
    <div className={`blog-thumb thumb-${index % 6} ${large ? 'large' : ''} ${small ? 'small' : ''}`}>
      {imageSrc ? (
        <img src={imageSrc} alt={alt ?? ''} loading={large ? 'eager' : 'lazy'} decoding="async" />
      ) : (
        <>
          <span><HomeIcon name={icon} /></span>
          <i></i>
          {large && <em><HomeIcon name="sparkle" /></em>}
        </>
      )}
    </div>
  )
}

export function TrustBar() {
  const { t } = useI18n()
  return (
    <section className="trust-bar">
      <article><span><HomeIcon name="lock" /></span><div><h2>{t.trust.barPrivate}</h2><p>{t.trust.barPrivateDesc}</p></div></article>
      <article><span><HomeIcon name="bolt" /></span><div><h2>{t.trust.barEasy}</h2><p>{t.trust.barEasyDesc}</p></div></article>
      <article><span><HomeIcon name="device" /></span><div><h2>{t.trust.barAllDevices}</h2><p>{t.trust.barAllDevicesDesc}</p></div></article>
    </section>
  )
}


// NOTE: do NOT re-export ToolPage here — it would pull the entire tool bundle
// into the main chunk and defeat the next/dynamic code-splitting in AppShell.
