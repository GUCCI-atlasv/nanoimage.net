import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AppShell from '@/components/AppShell'
import { getMarketGuide } from '@/src/content/markets'
import { tools } from '@/src/data'
import { URL_LANG_CODES } from '@/lib/i18n-utils'
import { buildLocaleRobotsAndAlternates, buildOG, buildTwitter, buildToolJsonLd, getToolOgImage, getToolOpenGraphType, URL_TO_BCP47, BASE } from '@/lib/seo'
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

  const { title, description } = getToolMeta(lang, slug)
  const basePath = `/${slug}`
  const canonicalUrl = `${BASE}/${lang}${basePath}`
  const ogImage = getToolOgImage(slug)
  const availableLangs = getAvailableToolLangs(slug)

  return {
    title,
    description,
    ...buildLocaleRobotsAndAlternates({
      lang,
      canonicalUrl,
      basePath,
      availableLangs,
      forceNoindex: Boolean(tool.deprecated),
    }),
    openGraph: buildOG({ title, description, url: canonicalUrl, image: ogImage, urlLang: lang, type: getToolOpenGraphType(slug) }),
    twitter: buildTwitter({ title, description, image: ogImage, imageAlt: title }),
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
      <AppShell page="tool" toolSlug={slug} market={getMarketGuide(lang, slug)} />
    </>
  )
}
