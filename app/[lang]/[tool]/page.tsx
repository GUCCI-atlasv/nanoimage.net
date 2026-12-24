import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AppShell from '@/components/AppShell'
import { tools } from '@/src/data'
import { URL_LANG_CODES } from '@/lib/i18n-utils'
import { buildLocaleRobotsAndAlternates, buildOG, buildTwitter, buildToolJsonLd, getToolOgImage, getToolOpenGraphType, getToolSocialMeta, URL_TO_BCP47, BASE } from '@/lib/seo'
import { getAvailableToolLangs, getToolMeta, getToolSchemaData } from '@/lib/server-i18n'

export function generateStaticParams() {
  return URL_LANG_CODES.flatMap((lang) =>
    tools.filter((t) => !t.deprecated).map((t) => ({ lang, tool: t.slug })),
  )
}

export async function generateMetadata(
  { params }: { params: Promise<{ lang: string; tool: string }> },
): Promise<Metadata> {
  const { lang, tool: slug } = await params
  const tool = tools.find((t) => t.slug === slug)
  if (!tool || tool.deprecated) return { title: 'Not Found' }

  let { title, description } = getToolMeta(lang, slug)
  // Override for target pages per PRD specs
  if (lang === 'en' || !lang) {
    if (slug === 'compress-image-to-20kb') { title = 'Compress Image to 20KB Online – Free, Auto-Resize | NanoImage'; description = 'Compress JPG, PNG, or WebP images and signatures to under 20KB automatically in your browser. Ideal for strict exam & government upload limits — free, no upload.' }
    if (slug === 'compress-image-to-50kb') { title = 'Compress Image to 50KB Online – Free, No Upload | NanoImage'; description = 'Compress JPG, PNG, or WebP photos to under 50KB in your browser. Perfect for government portals, exam application photos, and strict ID limits — free, private.' }
    if (slug === 'passport-photo') { title = 'Passport Photo Maker – Crop to Size and Print a 4 × 6 Sheet | NanoImage'; description = 'Crop a portrait to 600 × 600 px or 35 × 45 mm, adjust the framing and export a JPG, PNG or 4 × 6 inch print sheet. Check the requirements before submitting.' }
    if (slug === 'image-to-pdf') { title = 'Image to PDF Converter – Combine JPG and PNG Files Online | NanoImage'; description = 'Combine up to 20 images into one PDF in your browser. Set A4 or Letter paper, page orientation and margins. Check the final file size before downloading.' }
    if (slug === 'compress-image-to-100kb') { title = 'Compress Image to 100 KB Online | NanoImage'; description = 'Compress a JPG, PNG or WebP in your browser. Check the file size, format and dimensions before downloading. The target is strictly below 100,000 bytes.' }
    if (slug === 'compress-image-to-200kb') { title = 'Compress Image to 200KB Online – Free & Private | NanoImage'; description = 'Compress JPG, PNG, or WebP photos to under 200KB in your browser. Ideal for visa, passport, ID, and document uploads. Free, private, no upload.' }
    if (slug === 'compress-image-to-500kb') { title = 'Compress Image to 500KB Online – Free, No Signup | NanoImage'; description = 'Reduce JPG, PNG, or WebP images to under 500KB in your browser. Perfect for email attachments, blog images, CMS uploads, and product photos.' }
    if (slug === 'compress-image-to-1mb') { title = 'Compress Image to 1MB Online – Free, In Browser | NanoImage'; description = 'Compress JPG, PNG, or WebP photos to under 1MB instantly in your browser. Great for phone photos, email, social sharing, and upload limits.' }
  } else if (lang === 'zh' || lang === 'zh-CN') {
    if (slug === 'black-and-white-image') {
      title = '图片转黑白｜灰度转换与文档二值化 - NanoImage'
      description = '把照片转成灰度图，或点选文档上的笔画和纸面，算出能分开两者的黑白阈值。用同一张简历比较三档效果，核对小字和标点后下载 PNG。'
    }
    if (slug === 'object-remover') {
      title = '在线消除笔｜涂抹去除照片中的多余物体 - NanoImage'
      description = '在浏览器内涂抹去除照片杂物，下载 PNG。用实拍照片试擦月亮、天线和桌上的笔，对照原图、涂抹范围和结果，找出如何避免断线和阴影残留。'
    }
    if (slug === 'change-background') {
      title = '在线换照片背景｜证件照换底色、商品图换白底 - NanoImage'
      description = '给证件照换白底、蓝底或红底，或为商品图换背景。用人像和红鞋实拍图对比三档容差，放大查看脸颊和鞋头误删的像素，再选适合自己照片的设置。'
    }
    if (slug === 'compress-image-to-100kb') {
      title = '在线压缩图片至 100 KB｜查看实际大小和尺寸 - NanoImage'
      description = '选择 JPG、PNG 或 WebP 图片，在本机压缩。下载前查看文件大小、格式和像素尺寸。目标为严格小于 100,000 字节。'
    }
  } else if (lang === 'es') {
    if (slug === 'change-color') {
      title = 'Cambiar el color de una imagen online gratis | NanoImage'
      description = 'Cambia el color de una prenda o un producto en tu navegador. Ajusta la tolerancia y compara el resultado con la foto original antes de descargarla.'
    }
    if (slug === 'enhance-image') {
      title = 'Mejorar calidad de imagen online gratis - NanoImage'
      description = 'Mejora una foto oscura con ajustes de brillo, contraste y saturación. Compara el antes y el después y descarga el resultado desde tu navegador.'
    }
  }
  const basePath = `/${slug}`
  const canonicalUrl = `${BASE}/${lang}${basePath}`
  const ogImage = getToolOgImage(slug)
  // TOOL_SEO_EXTRAS.ogTitle/ogDescription are English-only copy. Applying them on
  // localized routes overwrote the translated <meta name="description"> and og:*
  // tags with English text on 151/328 non-EN tool pages (Bing SERP snippets were
  // rendering in English for zh/es/fr/pt/ru/ja/ko). Only use them on /en.
  const isEnglish = !lang || lang === 'en'
  const social = isEnglish ? getToolSocialMeta(slug) : {}
  const ogTitle = social.ogTitle ?? title
  const ogDescription = social.ogDescription ?? description
  // Localized routes must always use the translated description.
  const metaDescription = !isEnglish || slug === 'grid-maker' ? description : ogDescription
  const availableLangs = getAvailableToolLangs(slug)

  return {
    title,
    description: metaDescription,
    ...buildLocaleRobotsAndAlternates({
      lang,
      canonicalUrl,
      basePath,
      availableLangs,
      forceNoindex: Boolean(tool.deprecated),
    }),
    openGraph: buildOG({ title: ogTitle, description: ogDescription, url: canonicalUrl, image: ogImage, urlLang: lang, type: getToolOpenGraphType(slug) }),
    twitter: buildTwitter({ title: ogTitle, description: ogDescription, image: ogImage, imageAlt: title }),
  }
}

export default async function LangToolPage(
  { params }: { params: Promise<{ lang: string; tool: string }> },
) {
  const { lang, tool: slug } = await params
  const tool = tools.find((t) => t.slug === slug)
  if (!tool || tool.deprecated) notFound()

  const { title, description } = getToolMeta(lang, slug)
  const canonicalUrl = `${BASE}/${lang}/${slug}`
  const { faqs, toolSection, appDescription, homeLabel, toolsLabel, toolsUrl, breadcrumbName, toolSeo } =
    getToolSchemaData(lang, slug)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let jsonLd: any
  if (['compress-image-to-20kb', 'compress-image-to-50kb', 'compress-image-to-100kb', 'compress-image-to-200kb', 'compress-image-to-500kb', 'compress-image-to-1mb'].includes(slug)) {
    const h1 = breadcrumbName || (
      slug === 'compress-image-to-20kb' ? 'Compress Image to 20KB' :
      slug === 'compress-image-to-50kb' ? 'Compress Image to 50KB' :
      slug === 'compress-image-to-100kb' ? 'Compress Image to 100KB' :
      slug === 'compress-image-to-200kb' ? 'Compress Image to 200KB' :
      slug === 'compress-image-to-500kb' ? 'Compress Image to 500KB' :
      'Compress Image to 1MB'
    )
    jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: homeLabel, item: `${BASE}/${lang}` },
            { '@type': 'ListItem', position: 2, name: toolsLabel, item: toolsUrl },
            { '@type': 'ListItem', position: 3, name: h1, item: canonicalUrl },
          ],
        },
        {
          '@type': 'WebApplication',
          name: `${h1} - NanoImage`,
          url: canonicalUrl,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'Web',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        },
        faqs && faqs.length ? {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f: { q: string; a: string }) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        } : null,
      ].filter(Boolean),
    }
  } else {
    jsonLd = buildToolJsonLd({
      url: canonicalUrl,
      title,
      description,
      appDescription,
      bcp47: URL_TO_BCP47[lang] ?? 'en',
      homeLabel,
      toolsLabel,
      toolsUrl,
      breadcrumbName,
      toolSeo,
      faqs,
      toolSection,
      // Localized route: never surface the English TOOL_SEO_EXTRAS.ogTitle as the
      // schema name — use the translated title instead.
      useSeoTitleAsName: !lang || lang === 'en',
    })
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AppShell page="tool" toolSlug={slug} />
    </>
  )
}
