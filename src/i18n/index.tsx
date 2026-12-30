'use client'
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { isMenuLanguage, LANG_TO_URL, langPath, stripLangPrefix } from '@/lib/i18n-utils'
import { en, type Translations } from './en'
import { zhCN } from './zh-CN'
import { zhTW } from './zh-TW'
import { ja } from './ja'
import { ko } from './ko'
import { fr } from './fr'
import { es } from './es'
import { pt } from './pt'
import { ru } from './ru'
import { hi } from './hi'
import { id } from './id'
import { withCropGuides } from '@/src/i18n/crop-guides'
import { applyLocalePatch } from './locale-patches'

export type LangCode = 'en' | 'zh-CN' | 'zh-TW' | 'ja' | 'ko' | 'fr' | 'es' | 'pt' | 'ru' | 'hi' | 'id'

const languageInfo: { code: LangCode; label: string; flag: string }[] = [
  { code: 'en',    label: 'English',           flag: '🇺🇸' },
  { code: 'zh-CN', label: '简体中文',          flag: '🇨🇳' },
  { code: 'zh-TW', label: '繁體中文',          flag: '🌏' },
  { code: 'ja',    label: '日本語',             flag: '🇯🇵' },
  { code: 'ko',    label: '한국어',             flag: '🇰🇷' },
  { code: 'fr',    label: 'Français',          flag: '🇫🇷' },
  { code: 'es',    label: 'Español',           flag: '🇪🇸' },
  { code: 'pt',    label: 'Português',         flag: '🇧🇷' },
  { code: 'ru',    label: 'Русский',           flag: '🇷🇺' },
  { code: 'hi',    label: 'हिन्दी',             flag: '🇮🇳' },
  { code: 'id',    label: 'Bahasa Indonesia',  flag: '🇮🇩' },
]

// Legacy URLs still use their original dictionary, but cannot become a preference.
export const LANGS = languageInfo.filter(({ code }) => isMenuLanguage(LANG_TO_URL[code]))

const translations: Record<LangCode, Translations> = {
  'en':    en,
  'zh-CN': applyLocalePatch('zh-CN', zhCN),
  'zh-TW': applyLocalePatch('zh-TW', zhTW),
  'ja':    applyLocalePatch('ja', ja),
  'ko':    applyLocalePatch('ko', ko),
  'fr':    applyLocalePatch('fr', fr),
  'es':    applyLocalePatch('es', es),
  'pt':    applyLocalePatch('pt', pt),
  'ru':    applyLocalePatch('ru', ru),
  'hi':    applyLocalePatch('hi', hi),
  'id':    applyLocalePatch('id', id),
}
for (const code of Object.keys(translations) as LangCode[]) {
  translations[code] = withCropGuides(code, translations[code])
}

// Country code → language
const COUNTRY_TO_LANG: Record<string, LangCode> = {
  CN: 'zh-CN',
  TW: 'zh-TW', HK: 'zh-TW', MO: 'zh-TW',
  JP: 'ja',
  FR: 'fr', BE: 'fr', LU: 'fr', MC: 'fr', SN: 'fr', CI: 'fr', CM: 'fr', MG: 'fr',
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es', EC: 'es',
  GT: 'es', CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es', SV: 'es', NI: 'es',
  CR: 'es', PA: 'es', UY: 'es',
  BR: 'pt', PT: 'pt', AO: 'pt', MZ: 'pt',
  RU: 'ru', BY: 'ru', KZ: 'ru', UZ: 'ru',
}

// Browser locale → language
function browserLocaleToLang(locale: string): LangCode {
  const l = locale.toLowerCase()
  if (l.startsWith('zh-tw') || l.startsWith('zh-hant') || l.startsWith('zh-hk') || l.startsWith('zh-mo')) return 'zh-TW'
  if (l.startsWith('zh')) return 'zh-CN'
  if (l.startsWith('ja')) return 'ja'
  if (l.startsWith('fr')) return 'fr'
  if (l.startsWith('es')) return 'es'
  if (l.startsWith('pt')) return 'pt'
  if (l.startsWith('ru')) return 'ru'
  return 'en'
}

const STORAGE_KEY = 'nanoimage_lang'

function getStoredLang(): LangCode | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return LANGS.find(({ code }) => code === v)?.code ?? null
  } catch { /* noop */ }
  return null
}

function storeLang(code: LangCode) {
  if (!isMenuLanguage(LANG_TO_URL[code])) return
  try { localStorage.setItem(STORAGE_KEY, code) } catch { /* noop */ }
}

async function detectLangFromIp(): Promise<LangCode | null> {
  try {
    const res = await fetch('https://ipapi.co/country/', { signal: AbortSignal.timeout(3000) })
    const country = (await res.text()).trim().toUpperCase()
    const code = COUNTRY_TO_LANG[country]
    return code && isMenuLanguage(LANG_TO_URL[code]) ? code : null
  } catch {
    return null
  }
}

// ─── Context ────────────────────────────────────────────────────────────────

type I18nContextType = {
  t: Translations
  lang: LangCode
  setLang: (code: LangCode) => void
}

const I18nContext = createContext<I18nContextType>({
  t: en,
  lang: 'en',
  setLang: () => {},
})

export function I18nProvider({
  children,
  initialLang,
}: {
  children: ReactNode
  initialLang?: LangCode
}) {
  // initialLang (from URL prefix) wins over any local detection
  const [lang, setLangState] = useState<LangCode>(initialLang ?? 'en')

  const setLang = useCallback((code: LangCode) => {
    if (!isMenuLanguage(LANG_TO_URL[code])) return
    setLangState(code)
    storeLang(code)
  }, [])

  useEffect(() => {
    // If a URL-derived lang is provided, trust it and persist
    if (initialLang) {
      setLangState(initialLang)
      storeLang(initialLang)
      return
    }
    const stored = getStoredLang()
    if (stored) {
      setLangState(stored)
      return
    }
    const detected = browserLocaleToLang(navigator.language ?? 'en')
    setLangState(isMenuLanguage(LANG_TO_URL[detected]) ? detected : 'en')
    detectLangFromIp().then((ipDetected) => {
      if (ipDetected && !getStoredLang()) {
        setLangState(ipDetected)
      }
    })
  }, [initialLang])

  // Keep <html lang="…"> in sync for accessibility and crawlers
  useEffect(() => {
    if (typeof document === 'undefined') return
    const htmlLang =
      lang === 'zh-CN' ? 'zh-Hans' : lang === 'zh-TW' ? 'zh-Hant' : lang
    document.documentElement.setAttribute('lang', htmlLang)
  }, [lang])

  const t = translations[lang] ?? en

  return (
    <I18nContext.Provider value={{ t, lang, setLang }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}

/**
 * Returns a helper that turns a root-relative path into a lang-prefixed path.
 * Must be called inside a component that is a descendant of I18nProvider.
 */
export function useLangPath() {
  const { lang } = useI18n()
  return useCallback((path: string) => langPath(lang, path), [lang])
}

/**
 * Strip the current URL's lang prefix so we can switch languages while
 * staying on the same logical page.
 */
export { stripLangPrefix }
