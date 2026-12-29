import { tools } from '@/src/data'

// Preset pages are available through the full directory and their parent tools.
const presets = new Set([
  'compress-image-to-20kb',
  'compress-image-to-50kb',
  'compress-image-to-200kb',
  'compress-image-to-500kb',
  'compress-image-to-1mb',
  'compress-gif-for-discord',
])
export const menuTools = tools.filter(tool => !tool.deprecated && !presets.has(tool.slug))

// Keep these converters in the menu, directory and at their existing URLs.
const offHome = new Set(['jpg-to-bmp', 'avif-to-png', 'jpg-to-webp'])
export const homeTools = menuTools.filter(tool => !offHome.has(tool.slug))
