/**
 * URL ↔ LangCode utilities shared between server and client.
 * No imports from src/i18n to avoid circular dependencies.
 */

/** URL slug codes used as path prefixes (English has no prefix) */
export const URL_LANG_CODES = ['zh', 'zh-TW', 'ja', 'ko', 'fr', 'es', 'pt', 'ru'] as const
export type UrlLangCode = (typeof URL_LANG_CODES)[number]

/**
 * Core locale prefixes actively indexed in Google Search & sitemap.xml.
 * Secondary locales remain accessible for users via the language switcher,
 * but stay out of sitemap/hreflang clusters with `noindex, follow` to prevent
 * Google "Duplicate, Google chose different canonical" & thin-locale dilution.
 */
export const INDEXED_URL_LANGS = ['zh', 'ko', 'ru'] as const
export type IndexedUrlLangCode = (typeof INDEXED_URL_LANGS)[number]

export function isIndexedUrlLang(urlLang?: string | null): boolean {
  if (!urlLang || urlLang === 'en') return true
  return (INDEXED_URL_LANGS as readonly string[]).includes(urlLang)
}

/** URL prefix → internal LangCode */
export const URL_TO_LANG: Record<string, string> = {
  zh: 'zh-CN',
  'zh-TW': 'zh-TW',
  ja: 'ja',
  ko: 'ko',
  fr: 'fr',
  es: 'es',
  pt: 'pt',
  ru: 'ru',
}

/** Internal LangCode → URL prefix (null = English, no prefix) */
export const LANG_TO_URL: Record<string, string | null> = {
  en: null,
  'zh-CN': 'zh',
  'zh-TW': 'zh-TW',
  ja: 'ja',
  ko: 'ko',
  fr: 'fr',
  es: 'es',
  pt: 'pt',
  ru: 'ru',
}

/**
 * Given a lang code and a root-relative path (e.g. '/compress-image'),
 * return the lang-prefixed path (e.g. '/zh/compress-image').
 */
export function langPath(lang: string, path: string): string {
  const prefix = LANG_TO_URL[lang]
  return prefix ? `/${prefix}${path}` : path
}

/**
 * Strip any known language prefix from a pathname.
 * '/zh/compress-image' → '/compress-image'
 * '/compress-image'    → '/compress-image'
 * '/zh'               → '/'
 */
export function stripLangPrefix(pathname: string): string {
  for (const code of URL_LANG_CODES) {
    if (pathname === `/${code}`) return '/'
    if (pathname.startsWith(`/${code}/`)) return pathname.slice(code.length + 1)
  }
  return pathname
}
