'use client'
import type { LangCode } from '@/src/i18n'

export type WorkflowHandoff = {
  id: number
  targetSlug: string | null
  fromSlug?: string
  files: File[]
}

let activeHandoff: WorkflowHandoff | null = null
const listeners = new Set<() => void>()

export function queueWorkflowFiles(files: File[], targetSlug: string | null = null, fromSlug?: string): WorkflowHandoff | null {
  if (!files.length) return null
  activeHandoff = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    targetSlug,
    fromSlug,
    files,
  }
  listeners.forEach((fn) => fn())
  return activeHandoff
}

export function peekWorkflowFiles(currentSlug?: string): WorkflowHandoff | null {
  if (!activeHandoff) return null
  if (currentSlug && activeHandoff.targetSlug && activeHandoff.targetSlug !== currentSlug) {
    return null
  }
  return activeHandoff
}

export function consumeWorkflowFiles(currentSlug?: string): File[] | null {
  const handoff = peekWorkflowFiles(currentSlug)
  if (!handoff) return null
  activeHandoff = null
  listeners.forEach((fn) => fn())
  return handoff.files
}

export function subscribeWorkflowFiles(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function blobToFile(blob: Blob, filename: string): File {
  const safeName = filename || 'nanoimage-result.png'
  const mime =
    blob.type ||
    (safeName.endsWith('.jpg') || safeName.endsWith('.jpeg')
      ? 'image/jpeg'
      : safeName.endsWith('.webp')
      ? 'image/webp'
      : safeName.endsWith('.gif')
      ? 'image/gif'
      : 'image/png')
  return new File([blob], safeName, { type: mime, lastModified: Date.now() })
}

export function canvasToFile(canvas: HTMLCanvasElement, filename: string, mime: string = 'image/png', quality = 0.92): Promise<File> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to export canvas'))
          return
        }
        resolve(blobToFile(blob, filename))
      },
      mime,
      quality,
    )
  })
}

export type RecommendedAction = {
  slug: string
  icon: string
  label: string
}

const ACTION_LABELS: Record<'en' | 'zh' | 'ko' | 'ru', Record<string, { icon: string; label: string }>> = {
  en: {
    'convert-to-webp': { icon: '⚡', label: 'Convert to WebP' },
    'background-remover': { icon: '✂️', label: 'Remove Background (AI)' },
    'watermark-remover': { icon: '🪄', label: 'Erase Watermark / Stamp' },
    'upscale-image': { icon: '🔍', label: 'Upscale & Sharpen 2×–4×' },
    'batch-compress': { icon: '📦', label: 'Batch Compress All' },
    'crop-image': { icon: '📐', label: 'Crop for Social Size' },
    'resize-image': { icon: '📏', label: 'Resize Dimensions' },
    'remove-exif': { icon: '🧹', label: 'Strip EXIF & GPS' },
    'change-background': { icon: '🎨', label: 'Replace Background Color' },
    'passport-photo': { icon: '🪪', label: 'Make Passport Photo' },
    'compress-image': { icon: '📦', label: 'Compress File Size' },
    'compress-image-to-100kb': { icon: '🎯', label: 'Fit Under 100KB' },
    'add-watermark': { icon: '🏷️', label: 'Add Watermark' },
    'add-text': { icon: '🔤', label: 'Add Caption / Text' },
    'blur-image': { icon: '🔒', label: 'Blur Sensitive Info' },
    'image-to-pdf': { icon: '📄', label: 'Export as PDF' },
    'gif-maker': { icon: '🎞️', label: 'Open in GIF Maker' },
    'gif-compressor': { icon: '🗜️', label: 'Compress GIF Further' },
    'compress-gif-for-discord': { icon: '💬', label: 'Fit Discord Limit (10/25MB)' },
  },
  zh: {
    'convert-to-webp': { icon: '⚡', label: '一键转为 WebP' },
    'background-remover': { icon: '✂️', label: 'AI 一键去除背景' },
    'watermark-remover': { icon: '🪄', label: '笔刷擦除水印/日期' },
    'upscale-image': { icon: '🔍', label: '无损放大与锐化修复' },
    'batch-compress': { icon: '📦', label: '继续批量压缩体积' },
    'crop-image': { icon: '📐', label: '裁剪为社媒/头像尺寸' },
    'resize-image': { icon: '📏', label: '调整像素分辨率' },
    'remove-exif': { icon: '🧹', label: '擦除 EXIF 定位' },
    'change-background': { icon: '🎨', label: '替换纯白底/背景色' },
    'passport-photo': { icon: '🪪', label: '导出为标准证件照' },
    'compress-image': { icon: '📦', label: '继续压缩文件体积' },
    'compress-image-to-100kb': { icon: '🎯', label: '压至 100KB 内' },
    'add-watermark': { icon: '🏷️', label: '添加防盗水印' },
    'add-text': { icon: '🔤', label: '添加文字说明' },
    'blur-image': { icon: '🔒', label: '局部打码脱敏' },
    'image-to-pdf': { icon: '📄', label: '合成导出 PDF' },
    'gif-maker': { icon: '🎞️', label: '进入 GIF 动图编辑' },
    'gif-compressor': { icon: '🗜️', label: '继续压缩 GIF' },
    'compress-gif-for-discord': { icon: '💬', label: '压到 Discord 上限 (10/25MB)' },
  },
  ko: {
    'convert-to-webp': { icon: '⚡', label: 'WebP로 즉시 변환' },
    'background-remover': { icon: '✂️', label: 'AI 배경 제거 (투명 PNG)' },
    'watermark-remover': { icon: '🪄', label: '워터마크·날짜 지우기' },
    'upscale-image': { icon: '🔍', label: '화질 선명 확대 (2×–4×)' },
    'batch-compress': { icon: '📦', label: '일괄 용량 압축' },
    'crop-image': { icon: '📐', label: 'SNS·프로필 비율 자르기' },
    'resize-image': { icon: '📏', label: '해상도 크기 조정' },
    'remove-exif': { icon: '🧹', label: 'EXIF 위치정보 삭제' },
    'change-background': { icon: '🎨', label: '배경 색상 교체' },
    'passport-photo': { icon: '🪪', label: '여권/증명사진 만들기' },
    'compress-image': { icon: '📦', label: '용량 추가 압축' },
    'compress-image-to-100kb': { icon: '🎯', label: '100KB 이하로 맞춤' },
    'add-watermark': { icon: '🏷️', label: '워터마크 추가' },
    'add-text': { icon: '🔤', label: '텍스트 캡션 추가' },
    'blur-image': { icon: '🔒', label: '민감정보 블러 처리' },
    'image-to-pdf': { icon: '📄', label: 'PDF로 내보내기' },
    'gif-maker': { icon: '🎞️', label: 'GIF 메이커로 열기' },
    'gif-compressor': { icon: '🗜️', label: 'GIF 추가 압축' },
    'compress-gif-for-discord': { icon: '💬', label: 'Discord 용량 맞춤 (10/25MB)' },
  },
  ru: {
    'convert-to-webp': { icon: '⚡', label: 'Конвертировать в WebP' },
    'background-remover': { icon: '✂️', label: 'Удалить фон (ИИ)' },
    'watermark-remover': { icon: '🪄', label: 'Стереть водяной знак' },
    'upscale-image': { icon: '🔍', label: 'Увеличить и повысить резкость' },
    'batch-compress': { icon: '📦', label: 'Пакетное сжатие' },
    'crop-image': { icon: '📐', label: 'Кадрировать под аватар/соцсети' },
    'resize-image': { icon: '📏', label: 'Изменить размер' },
    'remove-exif': { icon: '🧹', label: 'Удалить EXIF и GPS' },
    'change-background': { icon: '🎨', label: 'Заменить цвет фона' },
    'passport-photo': { icon: '🪪', label: 'Сделать фото на паспорт' },
    'compress-image': { icon: '📦', label: 'Сжать вес файла' },
    'compress-image-to-100kb': { icon: '🎯', label: 'Сжать до 100 КБ' },
    'add-watermark': { icon: '🏷️', label: 'Добавить водяной знак' },
    'add-text': { icon: '🔤', label: 'Добавить текст' },
    'blur-image': { icon: '🔒', label: 'Размыть личные данные' },
    'image-to-pdf': { icon: '📄', label: 'Сохранить в PDF' },
    'gif-maker': { icon: '🎞️', label: 'Открыть в GIF Maker' },
    'gif-compressor': { icon: '🗜️', label: 'Сжать GIF сильнее' },
    'compress-gif-for-discord': { icon: '💬', label: 'Под лимит Discord (10/25 МБ)' },
  },
}

const CHAIN_MAP: Record<string, string[]> = {
  'compress-image': ['convert-to-webp', 'background-remover', 'remove-exif'],
  'batch-compress': ['convert-to-webp', 'image-to-pdf', 'remove-exif'],
  'compress-image-to-100kb': ['passport-photo', 'background-remover', 'image-to-pdf'],
  'compress-image-to-200kb': ['passport-photo', 'background-remover', 'image-to-pdf'],
  'compress-image-to-500kb': ['convert-to-webp', 'background-remover', 'remove-exif'],
  'compress-image-to-1mb': ['convert-to-webp', 'resize-image', 'remove-exif'],
  'heic-to-jpg': ['batch-compress', 'convert-to-webp', 'passport-photo'],
  'avif-to-png': ['compress-image', 'background-remover', 'resize-image'],
  'watermark-remover': ['upscale-image', 'compress-image', 'remove-exif'],
  'background-remover': ['change-background', 'passport-photo', 'compress-image'],
  'object-remover': ['upscale-image', 'compress-image', 'convert-to-webp'],
  'photo-restore': ['upscale-image', 'compress-image', 'image-to-pdf'],
  'upscale-image': ['compress-image', 'convert-to-webp', 'crop-image'],
  'passport-photo': ['compress-image-to-100kb', 'remove-exif', 'image-to-pdf'],
  'resize-image': ['compress-image', 'convert-to-webp', 'background-remover'],
  'crop-image': ['compress-image', 'background-remover', 'convert-to-webp'],
  'remove-exif': ['blur-image', 'compress-image', 'convert-to-webp'],
  'blur-image': ['remove-exif', 'compress-image', 'image-to-pdf'],
  'pixelate-image': ['remove-exif', 'compress-image', 'image-to-pdf'],
  'convert-to-webp': ['compress-image', 'resize-image', 'remove-exif'],
  'png-to-webp': ['compress-image', 'resize-image', 'remove-exif'],
  'jpg-to-webp': ['compress-image', 'resize-image', 'remove-exif'],
  'gif-compressor': ['compress-gif-for-discord', 'gif-maker'],
  'compress-gif-for-discord': ['gif-compressor', 'gif-maker'],
}

export function getRecommendedNextActions(currentSlug: string, lang: LangCode): RecommendedAction[] {
  const key = lang === 'zh-CN' || lang === 'zh-TW' ? 'zh' : lang === 'ko' ? 'ko' : lang === 'ru' ? 'ru' : 'en'
  const dict = ACTION_LABELS[key]
  const slugs = CHAIN_MAP[currentSlug] ?? ['compress-image', 'convert-to-webp', 'background-remover']
  return slugs
    .filter((s) => s !== currentSlug)
    .slice(0, 3)
    .map((slug) => ({
      slug,
      icon: dict[slug]?.icon ?? '⚡',
      label: dict[slug]?.label ?? slug,
    }))
}
