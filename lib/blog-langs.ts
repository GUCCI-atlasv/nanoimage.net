/**
 * Per-post list of URL language codes that have a REAL translation.
 *
 * Why this exists (SEO batch-3, 2026-07-04):
 * GSC flagged ~73 localized blog pages as "Crawled - currently not indexed" /
 * "Duplicate, Google chose different canonical than user" because they served
 * the verbatim English article under /{lang}/blog/... (title, h1 and body all
 * still English). We now only generate a localized blog page when a genuine
 * translation exists; every pruned lang/slug combination is 301-redirected to
 * the English article via public/_redirects.
 *
 * When a translation is added to src/data.ts / src/i18n:
 *   1. Add the URL lang code to the post's array below.
 *   2. Remove the matching 301 line from public/_redirects
 *      (section "Static: untranslated locale blog pages").
 *   3. Add the URL back to public/sitemap.xml.
 *
 * English always exists and is NOT listed here.
 */
import { type UrlLangCode } from '@/lib/i18n-utils'

const CORE_NON_STUB: readonly UrlLangCode[] = ['zh', 'zh-TW', 'ja', 'ko', 'fr', 'es', 'pt', 'ru'] as const
const GRID_LANGS: readonly UrlLangCode[] = ['zh', 'zh-TW', 'ja', 'ko', 'fr', 'es', 'pt', 'ru', 'hi'] as const

export const BLOG_TRANSLATED_LANGS: Record<string, readonly UrlLangCode[]> = {
  // Fully translated in core languages (hi/id only enabled where full-length guides exist)
  'how-to-make-passport-photo-online-for-free': CORE_NON_STUB,
  'introducing-nanoimage-cli': CORE_NON_STUB,
  'jpg-png-webp-avif': CORE_NON_STUB,

  // SEO batch-4 (2026-07-04): P1 core tool keywords
  'how-to-compress-images-without-losing-quality': CORE_NON_STUB,
  'how-to-resize-images-without-losing-quality': CORE_NON_STUB,

  // P2: privacy + comparison
  'what-is-exif-data': CORE_NON_STUB,
  'nanoimage-vs-tinypng': CORE_NON_STUB,

  // P3: new tool + 4-way comparison hub (hi expanded to full guide)
  'what-is-grid-maker': GRID_LANGS,
  'nanoimage-vs-tinypng-vs-squoosh-vs-photopea': CORE_NON_STUB,

  // Partially translated (zh only)
  'nanoimage-vs-photopea': ['zh'],
  'nanoimage-vs-squoosh': ['zh'],

  // Hub-support guides (2026-07-05) — hi expanded for optimize-images-for-web
  'optimize-images-for-web': [...CORE_NON_STUB, 'hi'],
  'quick-image-edits-online': CORE_NON_STUB,
  'image-format-guide': CORE_NON_STUB,
  'protect-photos-online': CORE_NON_STUB,

  // Image to PDF SEO guide (2026-11-14)
  'how-to-convert-image-to-pdf-online': CORE_NON_STUB,

  // Rebuilt keyword articles 2026-07-04 (P0-4): English only for now
  'how-to-crop-image-online': [],
  'how-to-convert-png-to-jpg-online': [],
  'how-to-blur-photo-online': [],
  'how-to-add-watermark-to-photo-online': [],
  'instagram-image-sizes': [],
  'social-media-image-sizes': [],

  // Synced from production 2026-10: GIF / bulk-compress / Discord guides, English only
  'how-to-bulk-compress-images': [],
  'how-to-compress-gif': [],
  'how-to-crop-discord-profile-picture': [],
  'how-to-resize-and-crop-a-gif': [],

  // Growth iteration 2026-11: high-intent EN guides (locales pending real translation)
  'compress-gif-for-discord-under-8mb': [],
  'passport-photo-dimensions-guide-2026': [],
  'modern-web-images-webp-avif-batch': [],
  'why-serverless-image-tools-are-the-privacy-standard-2026': [],
  'how-to-remove-exif-and-gps-metadata-from-photos': [],
  'instagram-grid-maker-3x3-layout-hacks': [],
  'image-compression-benchmark-2026-nanoimage-vs-tinypng-vs-squoosh': [],

  'how-to-make-a-gif-from-video': [],

  // English only (locale copies were duplicates — pruned)
  'nanoimage-redesign-free-image-tools': [],
}

/** URL lang codes (excluding 'en') that have a real translation for a slug. */
export function blogLangsFor(slug: string): readonly UrlLangCode[] {
  // Unknown slugs default to English-only, so a future post is never published
  // in 8 untranslated copies by accident.
  return BLOG_TRANSLATED_LANGS[slug] ?? []
}

export function isBlogLangAvailable(lang: string, slug: string): boolean {
  return (blogLangsFor(slug) as readonly string[]).includes(lang)
}
