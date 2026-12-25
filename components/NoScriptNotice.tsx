import type { LangCode } from '@/src/i18n'

const notice: Record<LangCode, string> = {
  en: 'Enable JavaScript to edit and export images in your browser.',
  'zh-CN': '如需在浏览器中编辑和导出图片，请启用 JavaScript。',
  'zh-TW': '如需在瀏覽器中編輯和匯出圖片，請啟用 JavaScript。',
  ja: 'ブラウザで画像を編集、保存するには JavaScript を有効にしてください。',
  ko: '브라우저에서 이미지를 편집하고 저장하려면 자바스크립트를 사용 설정하세요.',
  fr: 'Activez JavaScript pour modifier et exporter les images dans votre navigateur.',
  es: 'Activa JavaScript para editar y exportar imágenes en el navegador.',
  pt: 'Ative o JavaScript para editar e exportar imagens no navegador.',
  ru: 'Включите JavaScript, чтобы редактировать и сохранять изображения в браузере.',
  hi: 'ब्राउज़र में इमेज संपादित और एक्सपोर्ट करने के लिए JavaScript चालू करें।',
  id: 'Aktifkan JavaScript untuk menyunting dan mengekspor gambar di peramban.',
}

export function NoScriptNotice({ lang }: { lang: LangCode }) {
  return (
    <div data-nosnippet="">
      <noscript><p style={{ textAlign: 'center', padding: '1rem' }}>{notice[lang]}</p></noscript>
    </div>
  )
}
