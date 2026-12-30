// Server imports only. Send one guide to the browser, not the entire collection.
import { en } from './en'
import { zh } from './zh'
import { es } from './es'
import { ja } from './ja'
import type { MarketGuide, MarketGuides } from './types'

const markets: Record<string, MarketGuides> = { en, zh, es, ja }

export function getMarketGuide(urlLang: string, slug: string): MarketGuide | undefined {
  const content = markets[urlLang]
  if (!content || !Object.hasOwn(content, slug)) return undefined
  return content[slug as keyof MarketGuides]
}
