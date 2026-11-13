import type { Metadata } from 'next'
import AppShell from '@/components/AppShell'
import { tools } from '@/src/data'
import { buildAlternates, buildCategoryHubJsonLd, buildOG, buildTwitter, BASE } from '@/lib/seo'
import { SITEMAP_META } from '@/lib/server-i18n'

const { title, description } = SITEMAP_META.en
const url = `${BASE}/sitemap`

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: buildAlternates(url, '/sitemap'),
  openGraph: buildOG({ title, description, url, urlLang: 'en' }),
  twitter: buildTwitter({ title, description }),
}

export default function HtmlSitemapRoute() {
  const activeTools = tools.filter((t) => !t.deprecated)
  const jsonLd = buildCategoryHubJsonLd({
    url,
    name: title,
    description,
    tools: activeTools.map((t) => ({
      name: t.name,
      url: `${BASE}/${t.slug}`,
    })),
    faqs: [],
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AppShell page="sitemap" />
    </>
  )
}
