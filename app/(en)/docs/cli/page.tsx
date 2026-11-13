import type { Metadata } from 'next'
import AppShell from '@/components/AppShell'
import { buildAlternates, buildOG, buildTwitter, BASE } from '@/lib/seo'

const title = 'NanoImage CLI Documentation — Commands, Flags & CI/CD Recipes'
const description =
  'Complete command reference for NanoImage CLI: install via npm/npx, compress to exact KB caps, batch resize, convert to WebP/AVIF, and strip EXIF metadata.'
const url = `${BASE}/docs/cli`

export const metadata: Metadata = {
  title,
  description,
  alternates: buildAlternates(url, undefined, []),
  openGraph: buildOG({ title, description, url, urlLang: 'en' }),
  twitter: buildTwitter({ title, description }),
}

const docsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  '@id': `${url}#article`,
  headline: title,
  description,
  url,
  inLanguage: 'en',
  author: { '@type': 'Organization', name: 'NanoImage', url: BASE },
}

export default function DocsCliPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(docsJsonLd) }}
      />
      <AppShell page="docs-cli" />
    </>
  )
}
