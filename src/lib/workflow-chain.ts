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
  const mime = blob.type || (safeName.endsWith('.jpg') || safeName.endsWith('.jpeg') ? 'image/jpeg' : safeName.endsWith('.webp') ? 'image/webp' : 'image/png')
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
    'crop-image': { icon: '📐', label: 'Crop for Social Size' },
    'resize-image': { icon: '📏', label: 'Resize Dimensions' },
    'remove-exif': { icon: '🧹', label: 'Strip EXIF & GPS' },
    'change-background': { icon: '🎨', label: 'Replace Background Color' },
    'passport-photo': { icon: '🪪', label: 'Make Passport Photo' },
    'compress-image': { icon: '📦', label: 'Compress File Size' },
    'compress-image-to-100kb': { icon: '🎯', label: 'Fit Under 100KB' },
    'add-watermark': { icon: '🏷️', label: 'Add Watermark' },
    'blur-image': { icon: '🔒', label: 'Blur Sensitive Info' },
    'image-to-pdf': { icon: '📄', label: 'Export as PDF' },
  },
  zh: {
    'convert-to-webp': { icon: '⚡', label: '一键转为 WebP' },
    'crop-image': { icon: '📐', label: '裁剪为社媒尺寸' },
    'resize-image': { icon: '📏', label: '调整像素分辨率' },
    'remove-exif': { icon: '🧹', label: '擦除 EXIF 定位' },
    'change-background': { icon: '🎨', label: '替换背景颜色/底图' },
    'passport-photo': { icon: '🪪', label: '导出为标准证件照' },
    'compress-image': { icon: '📦', label: '继续压缩体积' },
    'compress-image-to-100kb': { icon: '🎯', label: '压至 100KB 内' },
    'add-watermark': { icon: '🏷️', label: '添加防盗水印' },
    'blur-image': { icon: '🔒', label: '局部打码脱敏' },
    'image-to-pdf': { icon: '📄', label: '合成导出 PDF' },
  },
  ko: {
    'convert-to-webp': { icon: '⚡', label: 'WebP로 즉시 변환' },
    'crop-image': { icon: '📐', label: 'SNS 비율로 자르기' },
    'resize-image': { icon: '📏', label: '해상도 크기 조정' },
    'remove-exif': { icon: '🧹', label: 'EXIF 위치정보 삭제' },
    'change-background': { icon: '🎨', label: '배경 색상/이미지 교체' },
    'passport-photo': { icon: '🪪', label: '여권/증명사진 만들기' },
    'compress-image': { icon: '📦', label: '용량 추가 압축' },
    'compress-image-to-100kb': { icon: '🎯', label: '100KB 이하로 맞춤' },
    'add-watermark': { icon: '🏷️', label: '워터마크 추가' },
    'blur-image': { icon: '🔒', label: '민감정보 블러 처리' },
    'image-to-pdf': { icon: '📄', label: 'PDF로 내보내기' },
  },
  ru: {
    'convert-to-webp': { icon: '⚡', label: 'Конвертировать в WebP' },
    'crop-image': { icon: '📐', label: 'Кадрировать под соцсети' },
    'resize-image': { icon: '📏', label: 'Изменить размер' },
    'remove-exif': { icon: '🧹', label: 'Удалить EXIF и GPS' },
    'change-background': { icon: '🎨', label: 'Заменить цвет фона' },
    'passport-photo': { icon: '🪪', label: 'Сделать фото на паспорт' },
    'compress-image': { icon: '📦', label: 'Сжать вес файла' },
    'compress-image-to-100kb': { icon: '🎯', label: 'Сжать до 100 КБ' },
    'add-watermark': { icon: '🏷️', label: 'Добавить водяной знак' },
    'blur-image': { icon: '🔒', label: 'Размыть личные данные' },
    'image-to-pdf': { icon: '📄', label: 'Сохранить в PDF' },
  },
}

const CHAIN_MAP: Record<string, string[]> = {
  'compress-image': ['convert-to-webp', 'crop-image', 'remove-exif'],
  'compress-image-to-100kb': ['passport-photo', 'remove-exif', 'image-to-pdf'],
  'compress-image-to-200kb': ['passport-photo', 'remove-exif', 'image-to-pdf'],
  'compress-image-to-500kb': ['convert-to-webp', 'resize-image', 'remove-exif'],
  'compress-image-to-1mb': ['convert-to-webp', 'resize-image', 'remove-exif'],
  'background-remover': ['change-background', 'passport-photo', 'compress-image'],
  'object-remover': ['compress-image', 'crop-image', 'convert-to-webp'],
  'photo-restore': ['crop-image', 'compress-image', 'image-to-pdf'],
  'passport-photo': ['compress-image-to-100kb', 'remove-exif', 'image-to-pdf'],
  'resize-image': ['compress-image', 'convert-to-webp', 'crop-image'],
  'crop-image': ['compress-image', 'convert-to-webp', 'add-watermark'],
  'remove-exif': ['blur-image', 'compress-image', 'convert-to-webp'],
  'blur-image': ['remove-exif', 'compress-image', 'image-to-pdf'],
  'pixelate-image': ['remove-exif', 'compress-image', 'image-to-pdf'],
  'convert-to-webp': ['compress-image', 'resize-image', 'remove-exif'],
  'png-to-webp': ['compress-image', 'resize-image', 'remove-exif'],
  'jpg-to-webp': ['compress-image', 'resize-image', 'remove-exif'],
}

export function getRecommendedNextActions(currentSlug: string, lang: LangCode): RecommendedAction[] {
  const key = lang === 'zh-CN' || lang === 'zh-TW' ? 'zh' : lang === 'ko' ? 'ko' : lang === 'ru' ? 'ru' : 'en'
  const dict = ACTION_LABELS[key]
  const slugs = CHAIN_MAP[currentSlug] ?? ['compress-image', 'convert-to-webp', 'resize-image']
  return slugs
    .filter((s) => s !== currentSlug)
    .slice(0, 3)
    .map((slug) => ({
      slug,
      icon: dict[slug]?.icon ?? '⚡',
      label: dict[slug]?.label ?? slug,
    }))
}
