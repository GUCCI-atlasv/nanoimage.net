'use client'
import { useRef, useState, type DragEvent } from 'react'
import { useI18n, type LangCode } from '@/src/i18n'

type Props = {
  onFiles: (files: File[]) => void
  accept?: string
  disabled?: boolean
}

const ACCEPTED = 'image/jpeg,image/png,image/webp'

const DROP_COPY: Record<LangCode, { title: string; hint: string; aria: string }> = {
  en: { title: 'Drop an image here', hint: 'or click to browse · JPG, PNG, WebP · max 50 MB', aria: 'Upload image' },
  'zh-TW': { title: '將圖片拖曳到這裡', hint: '或點選檔案 · JPG、PNG、WebP · 最大 50 MB', aria: '選取圖片' },
  es: { title: 'Arrastra aquí una imagen', hint: 'o pulsa para elegir un archivo · JPG, PNG, WebP · máx. 50 MB', aria: 'Elegir una imagen' },
  ja: { title: 'ここに画像をドロップ', hint: 'またはクリックして選択 · JPG、PNG、WebP · 最大 50 MB', aria: '画像を選択' },
  fr: { title: 'Déposez une image ici', hint: 'ou cliquez pour choisir un fichier · JPG, PNG, WebP · 50 Mo max.', aria: 'Choisir une image' },
  pt: { title: 'Arraste uma imagem aqui', hint: 'ou clique para escolher um arquivo · JPG, PNG, WebP · até 50 MB', aria: 'Escolher imagem' },
  'zh-CN': { title: '将图片拖放到此处', hint: '或点击选择文件 · JPG, PNG, WebP · 最大 50 MB', aria: '上传图片' },
  ko: { title: '여기에 이미지를 드롭하세요', hint: '또는 클릭하여 파일 선택 · JPG, PNG, WebP · 최대 50 MB', aria: '이미지 업로드' },
  ru: { title: 'Перетащите изображение сюда', hint: 'или нажмите для выбора · JPG, PNG, WebP · макс. 50 МБ', aria: 'Загрузить изображение' },
  hi: { title: 'यहाँ इमेज छोड़ें', hint: 'या ब्राउज़ करने के लिए क्लिक करें · JPG, PNG, WebP · अधिकतम 50 MB', aria: 'इमेज अपलोड करें' },
  id: { title: 'Letakkan gambar di sini', hint: 'atau klik untuk memilih · JPG, PNG, WebP · maks. 50 MB', aria: 'Unggah gambar' },
}

export function DropZone({ onFiles, accept = ACCEPTED, disabled }: Props) {
  const { lang } = useI18n()
  const copy = DROP_COPY[lang]
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function handleDrag(e: DragEvent) {
    e.preventDefault()
    setDragging(e.type !== 'dragleave' && e.type !== 'drop')
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault()
    setDragging(false)
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith('image/'))
    if (files.length) onFiles(files)
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    if (files.length) onFiles(files)
    // Reset so the same file can be re-selected.
    e.target.value = ''
  }

  return (
    <div
      className={`drop-zone${dragging ? ' dragging' : ''}${disabled ? ' disabled' : ''}`}
      onDragOver={handleDrag}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
      onClick={() => !disabled && inputRef.current?.click()}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={copy.aria}
      onKeyDown={(e) => e.key === 'Enter' && !disabled && inputRef.current?.click()}
    >
      <div className="drop-icon">📤</div>
      <strong style={{ color: 'var(--ink)', fontSize: '15px' }}>{copy.title}</strong>
      <p>{copy.hint}</p>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        style={{ display: 'none' }}
        onChange={handleChange}
        tabIndex={-1}
      />
    </div>
  )
}
