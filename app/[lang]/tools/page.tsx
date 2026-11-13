import type { Metadata } from 'next'
import AppShell from '@/components/AppShell'
import { tools } from '@/src/data'
import { URL_LANG_CODES } from '@/lib/i18n-utils'
import { buildLocaleRobotsAndAlternates, buildCategoryHubJsonLd, buildOG, buildTwitter, BASE } from '@/lib/seo'
import { getPageMeta, getTranslations, TOOLS_INDEX_META } from '@/lib/server-i18n'

export function generateStaticParams() {
  return URL_LANG_CODES.map((lang) => ({ lang }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ lang: string }> },
): Promise<Metadata> {
  const { lang } = await params
  const { title, description } = getPageMeta(TOOLS_INDEX_META, lang)
  const canonicalUrl = `${BASE}/${lang}/tools`
  return {
    title,
    description,
    ...buildLocaleRobotsAndAlternates({ lang, canonicalUrl, basePath: '/tools' }),
    openGraph: buildOG({ title, description, url: canonicalUrl, urlLang: lang }),
    twitter: buildTwitter({ title, description }),
  }
}

export default async function LangToolsIndexRoute(
  { params }: { params: Promise<{ lang: string }> },
) {
  const { lang } = await params
  const { title, description } = getPageMeta(TOOLS_INDEX_META, lang)
  const t = getTranslations(lang)
  const url = `${BASE}/${lang}/tools`
  const activeTools = tools.filter((tool) => !tool.deprecated)

  const jsonLd = buildCategoryHubJsonLd({
    url,
    name: title,
    description,
    tools: activeTools.map((tool) => ({
      name: (t.toolsData as Record<string, { name?: string }>)?.[tool.slug]?.name ?? tool.name,
      url: `${BASE}/${lang}/${tool.slug}`,
    })),
    faqs: [],
    homeLabel: t.breadcrumbs.home,
    toolsLabel: t.breadcrumbs.tools,
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AppShell page="tools-index" />
    </>
  )
}
