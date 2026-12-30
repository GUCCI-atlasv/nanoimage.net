import type { MarketGuide } from '@/src/content/markets/types'

// Keep full instructions and sample checks in the visible guide. A feature is a short capability.
type Features = [string, string, string, ...string[]]
const lists: Record<string, Record<string, string | Features>> = {
  'image-to-pdf': {
    zh: ['最多合并 20 张图片', 'A4 和美式信纸', '纵向或横向排版', '设置页边距和图片适配方式', '支持 JPG、PNG、WebP、GIF', '浏览器本地生成 PDF'],
    ja: ['最大20枚を1つのPDFに結合', 'A4・レターに対応', '縦向き・横向きの選択', '余白と画像の配置を調整', 'JPG・PNG・WebP・GIF対応', 'ブラウザ内でPDFを作成'],
    es: ['Unir hasta 20 imágenes en un PDF', 'Papel A4 o Carta', 'Orientación vertical u horizontal', 'Márgenes y ajuste de imagen', 'Archivos JPG, PNG, WebP y GIF', 'Conversión local en el navegador'],
  },
  'grid-maker': {
    en: 'Print grids at actual size', zh: '按实际尺寸打印网格纸',
    ja: '模写用の方眼を実寸で印刷', es: 'Imprimir cuadrículas a tamaño real',
  },
  'enhance-image': {
    en: 'Adjust brightness, contrast and color', zh: '调整亮度、对比度和色彩',
    ja: '明るさ・コントラスト・彩度の調整', es: 'Ajustar el brillo, el contraste y el color',
  },
  'resize-image': {
    en: 'Resize by pixels or percentage', zh: '按像素或百分比缩放',
    ja: 'ピクセル数や割合でサイズ変更', es: 'Redimensionar por píxeles o porcentaje',
  },
  'black-and-white-image': {
    en: 'Convert to grayscale or pure black and white',
    zh: '转换为灰度图或黑白二值图',
    ja: 'グレースケール変換と白黒二値化',
    es: 'Convertir a escala de grises o a blanco y negro puro',
    'zh-TW': ['照片轉黑白', '調整文件二值化閾值', '轉為灰階或純黑白影像'],
    fr: ['Conversion de photos en noir et blanc', 'Réglage du seuil des documents', 'Convertir en niveaux de gris ou en noir et blanc pur'],
    pt: ['Fotos em preto e branco', 'Ajuste do limiar em documentos', 'Converter em tons de cinza ou preto e branco puro'],
    ru: ['Чёрно-белые фотографии', 'Настройка порога для документов', 'Перевод в оттенки серого или в два цвета'],
  },
  'change-background': {
    en: 'Set a white, colored or transparent background',
    zh: '更换白底、彩色或透明背景',
    ja: '白背景・単色背景・透明背景への変更',
    es: 'Cambiar el fondo a blanco, color o transparente',
    'zh-TW': ['相片換背景', '調整選取範圍', '改為白底、彩色或透明背景'],
    fr: ['Changement de fond', 'Réglage de la tolérance', 'Appliquer un fond blanc, coloré ou transparent'],
    pt: ['Troca de fundo', 'Ajuste da tolerância', 'Aplicar fundo branco, colorido ou transparente'],
    ru: ['Замена фона на фото', 'Настройка допуска цвета', 'Белый, цветной или прозрачный фон'],
  },
  'object-remover': {
    en: 'Remove objects and shadows',
    zh: '擦除杂物和阴影',
    ja: '不要な物や影の消去',
    es: 'Eliminar objetos y sombras',
    'zh-TW': ['照片消除筆', '調整筆刷大小', '移除物件和陰影'],
    fr: ['Retouche photo', 'Réglage de la taille du pinceau', 'Effacer les objets et les ombres'],
    pt: ['Retoque de fotos', 'Ajuste do tamanho do pincel', 'Remover objetos e sombras'],
    ru: ['Ретушь фотографий', 'Настройка размера кисти', 'Удаление объектов и теней'],
  },
  'upscale-image': {
    en: 'Enlarge by 2×, 3× or 4×',
    zh: '放大至 2 倍、3 倍或 4 倍',
    ja: '画像を2倍・3倍・4倍に拡大',
    es: 'Ampliar a 2×, 3× o 4×',
    'zh-TW': ['圖片放大', '調整銳利度', '放大至 2 倍、3 倍或 4 倍'],
    fr: ['Agrandissement de photos', 'Réglage de la netteté', 'Agrandir de 2×, 3× ou 4×'],
    pt: ['Ampliação de fotos', 'Ajuste de nitidez', 'Ampliar em 2×, 3× ou 4×'],
    ru: ['Увеличение изображений', 'Настройка резкости', 'Увеличение в 2, 3 или 4 раза'],
  },
}

export function localizedFeatures(lang: string, slug: string, guide?: MarketGuide): Features | undefined {
  const entry = lists[slug]?.[lang]
  if (Array.isArray(entry)) return entry
  if (guide && entry) return [guide.h1, guide.heading, entry]
}
