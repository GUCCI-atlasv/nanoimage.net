import type { Metadata } from 'next'
import AppShell from '@/components/AppShell'
import { tools } from '@/src/data'
import { buildAlternates, buildCategoryHubJsonLd, buildOG, buildTwitter, BASE } from '@/lib/seo'
import { TOOLS_INDEX_META } from '@/lib/server-i18n'

const { title, description } = TOOLS_INDEX_META.en
const url = `${BASE}/tools`

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: buildAlternates(url, '/tools'),
  openGraph: buildOG({ title, description, url, urlLang: 'en' }),
  twitter: buildTwitter({ title, description }),
}

export default function ToolsIndexRoute() {
  const activeTools = tools.filter((t) => !t.deprecated)
  const jsonLd = buildCategoryHubJsonLd({
    url,
    name: 'All Free Online Image Tools — NanoImage',
    description,
    tools: activeTools.map((t) => ({
      name: t.name,
      url: `${BASE}/${t.slug}`,
    })),
    faqs: [
      {
        q: 'Do any NanoImage tools upload my files to a server?',
        a: 'No. Every tool listed in the NanoImage directory runs 100% locally in your browser using Canvas, WebAssembly, or WebGPU.',
      },
      {
        q: 'Are all tools free without an account?',
        a: 'Yes. Every tool on NanoImage is free forever with no signup, no credits, and no watermarks.',
      },
    ],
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
