export type MarketGuide = {
  title: string
  h1: string
  description: string
  heading: string
  scenario: string
  steps: [string, string, string]
  check: string
  faq: { q: string; a: string }
}

export type MarketGuides = Record<
  'black-and-white-image' | 'change-background' | 'enhance-image' | 'upscale-image'
  | 'object-remover' | 'change-color' | 'grid-maker' | 'resize-image' | 'add-text' | 'gif-maker',
  MarketGuide
>
