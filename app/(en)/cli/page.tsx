import type { Metadata } from 'next'
import AppShell from '@/components/AppShell'
import { buildAlternates, buildOG, buildTwitter, BASE } from '@/lib/seo'

const title = 'NanoImage CLI — Local Command-Line Image Compressor & Converter'
const description =
  'Compress images to exact KB limits, batch resize folders, convert PNG/JPG to WebP or AVIF, and strip EXIF metadata locally from your terminal with NanoImage CLI.'
const url = `${BASE}/cli`

export const metadata: Metadata = {
  title,
  description,
  alternates: buildAlternates(url, undefined, []),
  openGraph: buildOG({ title, description, url, urlLang: 'en' }),
  twitter: buildTwitter({ title, description }),
}

const cliJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${url}#app`,
  name: 'NanoImage CLI',
  url,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'macOS, Linux, Windows (Node.js 18+)',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  description,
  featureList: [
    'Binary-search target-KB compression (--target-kb 100)',
    'Recursive directory & glob batch processing',
    'High-speed MozJPEG, WebP, PNG, and AVIF conversion via sharp',
    'Complete EXIF & GPS metadata stripping',
    '100% offline local execution for CI/CD and build pipelines',
  ],
}

export default function CliPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cliJsonLd) }}
      />
      <AppShell page="cli" />
    </>
  )
}
