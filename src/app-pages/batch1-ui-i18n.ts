import type { LangCode } from '@/src/i18n'

export type Batch1UiTexts = {
  // change-color
  colorTabPick: string
  colorTabBrush: string
  colorSampled: string
  colorClickToSample: string
  colorSampleHint: string
  colorScopeGlobal: string
  colorScopeConnected: string
  colorPreserveLighting: string

  // add-text
  textLayoutPresets: string
  textLayoutMeme: string
  textLayoutQuote: string
  textLayoutBadge: string
  textDefaultMemeTop: string
  textDefaultMemeBtm: string
  textDefaultQuote: string
  textDefaultBadge: string
  textPresets: string[]

  // enhance-image
  enhanceTabAuto: string
  enhanceAutoTitle: string
  enhanceAutoDesc: string
  enhanceAutoFeature1: string
  enhanceAutoFeature2: string
  enhanceAutoFeature3: string
  enhanceChainUpscale: string

  // change-background
  bgPresetTitle: string
  bgPresetWhite: string
  bgPresetBlue: string
  bgPresetRed: string
  bgChainPassport: string

  // black-and-white-image
  bwSettingsTitle: string
  bwModeTitle: string
  bwModes: {
    grayscale: { name: string; sub: string }
    highContrast: { name: string; sub: string }
    binary: { name: string; sub: string }
    sepia: { name: string; sub: string }
  }
  bwThreshold: string
  bwIntensity: string
  bwBrightness: string
  bwContrast: string
}

export const BATCH1_UI_TEXTS: Record<LangCode, Batch1UiTexts> = {
  en: {
    colorTabPick: 'Click to Recolor',
    colorTabBrush: 'Brush Mode',
    colorSampled: 'Sampled Color:',
    colorClickToSample: 'Click photo to sample',
    colorSampleHint: '💡 Click any object or clothes in the preview to sample',
    colorScopeGlobal: 'Entire Image',
    colorScopeConnected: 'Connected Area',
    colorPreserveLighting: 'Preserve Lighting (Keeps wrinkles & highlights)',

    textLayoutPresets: 'Layout Presets',
    textLayoutMeme: 'Meme',
    textLayoutQuote: 'Quote',
    textLayoutBadge: 'Badge',
    textDefaultMemeTop: 'TOP TEXT (CLICK TO EDIT)',
    textDefaultMemeBtm: 'BOTTOM TEXT (MEME STYLE)',
    textDefaultQuote: 'The best way to predict the future is to create it',
    textDefaultBadge: '© NanoImage Studio',
    textPresets: ['Summer Vibes', 'Stay Positive', 'Good Vibes', 'Dream Big', 'Thank You!', 'Just Breathe'],

    enhanceTabAuto: 'Auto Enhance',
    enhanceAutoTitle: 'Smart Auto Lighting & Color Active',
    enhanceAutoDesc: 'Exposure (+12), contrast (+18), color vibrance (+20), and edge clarity (+30) are automatically balanced. Drag the slider to inspect results.',
    enhanceAutoFeature1: 'Lifts dark shadows (+12)',
    enhanceAutoFeature2: 'Boosts contrast & clarity (+18)',
    enhanceAutoFeature3: 'Sharpens edges (+30)',
    enhanceChainUpscale: 'Upscale & Sharpen 2×',

    bgPresetTitle: 'E-Commerce & ID Presets',
    bgPresetWhite: 'White #FFFFFF',
    bgPresetBlue: 'ID Blue #438EDB',
    bgPresetRed: 'ID Red #D9001B',
    bgChainPassport: 'Crop to Passport Size',

    bwSettingsTitle: 'Black & White Settings',
    bwModeTitle: 'B&W Mode',
    bwModes: {
      grayscale: { name: 'Grayscale', sub: 'Everyday & Scenery' },
      highContrast: { name: 'High Contrast', sub: 'Street & Portrait' },
      binary: { name: 'Binary (1-Bit)', sub: 'Scans & Ink-Saving' },
      sepia: { name: 'Vintage Sepia', sub: 'Warm Nostalgia' },
    },
    bwThreshold: 'Threshold',
    bwIntensity: 'Intensity',
    bwBrightness: 'Brightness',
    bwContrast: 'Contrast',
  },

  'zh-CN': {
    colorTabPick: '点选换色',
    colorTabBrush: '局部涂抹',
    colorSampled: '采样原色:',
    colorClickToSample: '点击图片任意处取色',
    colorSampleHint: '💡 点击右侧图片中的衣服或目标区域一键取色',
    colorScopeGlobal: '全图相同颜色',
    colorScopeConnected: '仅相连区域',
    colorPreserveLighting: '保留明暗光影 (褶皱高光自然)',

    textLayoutPresets: '版式预设',
    textLayoutMeme: '表情包',
    textLayoutQuote: '居中引言',
    textLayoutBadge: '防盗角标',
    textDefaultMemeTop: '在这里输入上方文字',
    textDefaultMemeBtm: '在这里输入下方文字',
    textDefaultQuote: '生活不在别处，当下即是全部',
    textDefaultBadge: '@NanoImage 原创拍摄',
    textPresets: ['保持热爱，奔赴山海', '今日好心情', '人间烟火气', '闪闪发光', '未来可期', '暂停一下'],

    enhanceTabAuto: '自动增强',
    enhanceAutoTitle: '智能自动光影增强已生效',
    enhanceAutoDesc: '系统已自动平衡曝光 (+12)、对比层次 (+18)、自然饱和度 (+20) 与边缘清晰度 (+30)。拖动右侧对比滑块即可直观对比增强效果。',
    enhanceAutoFeature1: '提升暗部曝光 (+12)',
    enhanceAutoFeature2: '通透对比优化 (+18)',
    enhanceAutoFeature3: '微对比边缘锐化 (+30)',
    enhanceChainUpscale: '提升清晰度 2×',

    bgPresetTitle: '标准证件照底色',
    bgPresetWhite: '白底 #FFFFFF',
    bgPresetBlue: '蓝底 #438EDB',
    bgPresetRed: '红底 #D9001B',
    bgChainPassport: '裁成证件照尺寸',

    bwSettingsTitle: '黑白效果与参数设置',
    bwModeTitle: '黑白模式',
    bwModes: {
      grayscale: { name: '标准灰度', sub: '日常与风景' },
      highContrast: { name: '高对比黑白', sub: '人像与街拍' },
      binary: { name: '纯黑白二值', sub: '文档扫描省墨' },
      sepia: { name: '复古棕褐', sub: '老照片质感' },
    },
    bwThreshold: '二值化黑白阈值',
    bwIntensity: '黑白强度',
    bwBrightness: '亮度微调',
    bwContrast: '对比度',
  },

  'zh-TW': {
    colorTabPick: '點選換色',
    colorTabBrush: '局部塗抹',
    colorSampled: '取樣原色:',
    colorClickToSample: '點擊圖片任意處取色',
    colorSampleHint: '💡 點擊右側圖片中的衣服或目標區域一鍵取色',
    colorScopeGlobal: '全圖相同顏色',
    colorScopeConnected: '僅相連區域',
    colorPreserveLighting: '保留明暗光影 (皺褶高光自然)',

    textLayoutPresets: '版式預設',
    textLayoutMeme: '迷因圖',
    textLayoutQuote: '置中名言',
    textLayoutBadge: '防盜角標',
    textDefaultMemeTop: '在此輸入上方文字',
    textDefaultMemeBtm: '在此輸入下方文字',
    textDefaultQuote: '生活不在別處，當下即是全部',
    textDefaultBadge: '@NanoImage 原創拍攝',
    textPresets: ['保持熱愛，奔赴山海', '今日好心情', '歲月靜好', '閃閃發光', '未來可期', '暫停一下'],

    enhanceTabAuto: '自動增強',
    enhanceAutoTitle: '智慧自動光影增強已生效',
    enhanceAutoDesc: '系統已自動平衡曝光 (+12)、對比層次 (+18)、自然飽和度 (+20) 與邊緣清晰度 (+30)。拖動右側對比滑塊即可直觀對比增強效果。',
    enhanceAutoFeature1: '提升暗部曝光 (+12)',
    enhanceAutoFeature2: '通透對比優化 (+18)',
    enhanceAutoFeature3: '微對比邊緣銳化 (+30)',
    enhanceChainUpscale: '提升清晰度 2×',

    bgPresetTitle: '標準證件照底色',
    bgPresetWhite: '白底 #FFFFFF',
    bgPresetBlue: '藍底 #438EDB',
    bgPresetRed: '紅底 #D9001B',
    bgChainPassport: '裁成證件照尺寸',

    bwSettingsTitle: '黑白效果與參數設定',
    bwModeTitle: '黑白模式',
    bwModes: {
      grayscale: { name: '標準灰階', sub: '日常與風景' },
      highContrast: { name: '高對比黑白', sub: '人像與街拍' },
      binary: { name: '純黑白二值', sub: '文件掃描省墨' },
      sepia: { name: '復古棕褐', sub: '老照片質感' },
    },
    bwThreshold: '二值化黑白閾值',
    bwIntensity: '黑白強度',
    bwBrightness: '亮度微調',
    bwContrast: '對比度',
  },

  es: {
    colorTabPick: 'Selección por clic',
    colorTabBrush: 'Modo pincel',
    colorSampled: 'Color origen:',
    colorClickToSample: 'Haz clic en la imagen',
    colorSampleHint: '💡 Haz clic en la prenda u objeto para muestrear su color',
    colorScopeGlobal: 'Toda la imagen',
    colorScopeConnected: 'Área continua',
    colorPreserveLighting: 'Conservar luminosidad (mantiene sombras y arrugas)',

    textLayoutPresets: 'Diseños rápidos',
    textLayoutMeme: 'Meme',
    textLayoutQuote: 'Cita',
    textLayoutBadge: 'Sello',
    textDefaultMemeTop: 'TEXTO SUPERIOR',
    textDefaultMemeBtm: 'TEXTO INFERIOR',
    textDefaultQuote: 'El único modo de hacer un gran trabajo es amar lo que haces',
    textDefaultBadge: '© NanoImage Foto',
    textPresets: ['Buenas vibras', 'Momento especial', 'Vive hoy', 'Aventura en camino', 'Gracias', 'Paz interior'],

    enhanceTabAuto: 'Mejora auto',
    enhanceAutoTitle: 'Mejora automática aplicada',
    enhanceAutoDesc: 'Exposición (+12), contraste (+18), saturación (+20) y nitidez (+30) se han equilibrado automáticamente. Desliza para comparar.',
    enhanceAutoFeature1: 'Levanta sombras oscuras (+12)',
    enhanceAutoFeature2: 'Mejora contraste y claridad (+18)',
    enhanceAutoFeature3: 'Afina bordes y detalles (+30)',
    enhanceChainUpscale: 'Aumentar nitidez 2×',

    bgPresetTitle: 'Fondos para DNI y E-Commerce',
    bgPresetWhite: 'Blanco #FFFFFF',
    bgPresetBlue: 'Azul DNI #438EDB',
    bgPresetRed: 'Rojo DNI #D9001B',
    bgChainPassport: 'Recortar a tamaño pasaporte',

    bwSettingsTitle: 'Configuración de blanco y negro',
    bwModeTitle: 'Modo blanco y negro',
    bwModes: {
      grayscale: { name: 'Escala de grises', sub: 'Fotos comunes' },
      highContrast: { name: 'Alto contraste', sub: 'Retratos y calle' },
      binary: { name: 'Binario puro', sub: 'Documentos y ahorro' },
      sepia: { name: 'Sepia vintage', sub: 'Estilo nostálgico' },
    },
    bwThreshold: 'Umbral blanco/negro',
    bwIntensity: 'Intensidad',
    bwBrightness: 'Brillo',
    bwContrast: 'Contraste',
  },

  fr: {
    colorTabPick: 'Cliquer pour recolorer',
    colorTabBrush: 'Mode pinceau',
    colorSampled: 'Couleur prélevée :',
    colorClickToSample: 'Cliquez sur l’image pour prélever',
    colorSampleHint: '💡 Cliquez sur un vêtement ou un objet pour prélever sa couleur',
    colorScopeGlobal: 'Toute l’image',
    colorScopeConnected: 'Zone connectée',
    colorPreserveLighting: 'Préserver l’éclairage (plis et reflets naturels)',

    textLayoutPresets: 'Préréglages de mise en page',
    textLayoutMeme: 'Mème',
    textLayoutQuote: 'Citation',
    textLayoutBadge: 'Signature',
    textDefaultMemeTop: 'TEXTE DU HAUT',
    textDefaultMemeBtm: 'TEXTE DU BAS',
    textDefaultQuote: 'Le meilleur moyen de prévoir le futur, c’est de le créer',
    textDefaultBadge: '© NanoImage Original',
    textPresets: ['Bonne journée', 'Instant magique', 'Vivre l’instant', 'Merci beaucoup', 'En route', 'Sourire toujours'],

    enhanceTabAuto: 'Amélioration auto',
    enhanceAutoTitle: 'Amélioration automatique appliquée',
    enhanceAutoDesc: 'L’exposition (+12), le contraste (+18), la saturation (+20) et la netteté (+30) ont été équilibrés automatiquement. Utilisez le curseur pour comparer.',
    enhanceAutoFeature1: 'Éclaircit les ombres (+12)',
    enhanceAutoFeature2: 'Optimise le contraste (+18)',
    enhanceAutoFeature3: 'Affine les contours (+30)',
    enhanceChainUpscale: 'Agrandir & Netteté 2×',

    bgPresetTitle: 'Fonds d’identité & E-Commerce',
    bgPresetWhite: 'Blanc #FFFFFF',
    bgPresetBlue: 'Bleu ID #438EDB',
    bgPresetRed: 'Rouge ID #D9001B',
    bgChainPassport: 'Recadrer au format d’identité',

    bwSettingsTitle: 'Paramètres monochrome',
    bwModeTitle: 'Mode noir et blanc',
    bwModes: {
      grayscale: { name: 'Niveaux de gris', sub: 'Photos du quotidien' },
      highContrast: { name: 'Haut contraste', sub: 'Portrait et rue' },
      binary: { name: 'Binaire pur', sub: 'Documents et encre' },
      sepia: { name: 'Sépia vintage', sub: 'Ambiance rétro' },
    },
    bwThreshold: 'Seuil noir/blanc',
    bwIntensity: 'Intensité',
    bwBrightness: 'Luminosité',
    bwContrast: 'Contraste',
  },

  ja: {
    colorTabPick: 'クリックで色変更',
    colorTabBrush: 'ブラシモード',
    colorSampled: '抽出した色:',
    colorClickToSample: '画像をクリックして色を抽出',
    colorSampleHint: '💡 プレビュー内の服や対象をクリックして色を抽出',
    colorScopeGlobal: '画像全体',
    colorScopeConnected: '連続した領域のみ',
    colorPreserveLighting: '陰影と質感を保持（シワやハイライトを残す）',

    textLayoutPresets: 'レイアウトプリセット',
    textLayoutMeme: 'ミーム',
    textLayoutQuote: '引用',
    textLayoutBadge: 'サイン',
    textDefaultMemeTop: '上のテキストを入力',
    textDefaultMemeBtm: '下のテキストを入力',
    textDefaultQuote: '今日という日は、残りの人生の最初の日',
    textDefaultBadge: '© NanoImage Original',
    textPresets: ['心躍る夏', '前向きに行こう', 'いい気分', '夢を大きく', 'ありがとう！', '深呼吸して'],

    enhanceTabAuto: '自動補正',
    enhanceAutoTitle: '自動光影補正が適用されました',
    enhanceAutoDesc: '露出 (+12)、コントラスト (+18)、鮮やかさ (+20)、輪郭の明瞭度 (+30) が自動調整されました。スライダーで比較できます。',
    enhanceAutoFeature1: 'シャドウの露出補正 (+12)',
    enhanceAutoFeature2: 'コントラストと透明感向上 (+18)',
    enhanceAutoFeature3: 'エッジのシャープネス向上 (+30)',
    enhanceChainUpscale: '解像度と鮮明度を2倍に拡大',

    bgPresetTitle: '証明写真・EC背景色',
    bgPresetWhite: '白 #FFFFFF',
    bgPresetBlue: '証明写真・青 #438EDB',
    bgPresetRed: '証明写真・赤 #D9001B',
    bgChainPassport: '証明写真サイズにトリミング',

    bwSettingsTitle: 'モノクロ設定',
    bwModeTitle: 'モノクロモード',
    bwModes: {
      grayscale: { name: '標準グレースケール', sub: '日常と風景' },
      highContrast: { name: 'ハイコントラスト', sub: '人物とストリート' },
      binary: { name: '2値化（白黒）', sub: '書類スキャン・インク節約' },
      sepia: { name: 'ヴィンテージセピア', sub: '温かみのあるレトロ感' },
    },
    bwThreshold: '白黒のしきい値',
    bwIntensity: '適用強度',
    bwBrightness: '明るさ',
    bwContrast: 'コントラスト',
  },

  ko: {
    colorTabPick: '클릭으로 색상 변경',
    colorTabBrush: '브러시 모드',
    colorSampled: '추출된 색상:',
    colorClickToSample: '이미지를 클릭하여 색상 추출',
    colorSampleHint: '💡 미리보기에서 옷이나 대상 영역을 클릭하여 색상 추출',
    colorScopeGlobal: '이미지 전체',
    colorScopeConnected: '연결된 영역만',
    colorPreserveLighting: '명암 유지 (주름 및 하이라이트 보존)',

    textLayoutPresets: '레이아웃 프리셋',
    textLayoutMeme: '밈',
    textLayoutQuote: '명언',
    textLayoutBadge: '서명',
    textDefaultMemeTop: '상단 텍스트 입력',
    textDefaultMemeBtm: '하단 텍스트 입력',
    textDefaultQuote: '미래를 예측하는 가장 좋은 방법은 미래를 창조하는 것이다',
    textDefaultBadge: '© NanoImage Original',
    textPresets: ['소중한 오늘', '긍정적인 마음', '행복한 하루', '꿈을 크게', '감사합니다!', '잠깐의 휴식'],

    enhanceTabAuto: '자동 보정',
    enhanceAutoTitle: '자동 명암 보정이 적용되었습니다',
    enhanceAutoDesc: '노출 (+12), 대비 (+18), 생동감 (+20), 윤곽 선명도 (+30)가 자동으로 균형을 맞췄습니다. 슬라이더로 결과를 확인하세요.',
    enhanceAutoFeature1: '어두운 그림자 보정 (+12)',
    enhanceAutoFeature2: '투명도 및 대비 개선 (+18)',
    enhanceAutoFeature3: '윤곽 디테일 선명화 (+30)',
    enhanceChainUpscale: '해상도 2배 선명하게 확대',

    bgPresetTitle: '증명사진 및 쇼핑몰 배경색',
    bgPresetWhite: '흰색 #FFFFFF',
    bgPresetBlue: '증명사진 파랑 #438EDB',
    bgPresetRed: '증명사진 빨강 #D9001B',
    bgChainPassport: '증명사진 규격으로 자르기',

    bwSettingsTitle: '흑백 변환 설정',
    bwModeTitle: '흑백 모드',
    bwModes: {
      grayscale: { name: '표준 그레이스케일', sub: '일상 및 풍경' },
      highContrast: { name: '고대비 흑백', sub: '인물 및 거리 사진' },
      binary: { name: '이진화 (흑백 2색)', sub: '문서 스캔 및 잉크 절약' },
      sepia: { name: '빈티지 세피아', sub: '따뜻한 레트로 느낌' },
    },
    bwThreshold: '흑백 임계값',
    bwIntensity: '흑백 강도',
    bwBrightness: '밝기',
    bwContrast: '대비',
  },

  pt: {
    colorTabPick: 'Clique para recolorir',
    colorTabBrush: 'Modo pincel',
    colorSampled: 'Cor amostrada:',
    colorClickToSample: 'Clique na foto para selecionar',
    colorSampleHint: '💡 Clique em qualquer roupa ou objeto para selecionar a cor',
    colorScopeGlobal: 'Imagem inteira',
    colorScopeConnected: 'Área contínua',
    colorPreserveLighting: 'Preservar iluminação (mantém sombras e rugas)',

    textLayoutPresets: 'Modelos de layout',
    textLayoutMeme: 'Meme',
    textLayoutQuote: 'Citação',
    textLayoutBadge: 'Selo',
    textDefaultMemeTop: 'TEXTO SUPERIOR',
    textDefaultMemeBtm: 'TEXTO INFERIOR',
    textDefaultQuote: 'A melhor forma de prever o futuro é criá-lo',
    textDefaultBadge: '© NanoImage Original',
    textPresets: ['Boas vibrações', 'Momento especial', 'Viva o hoje', 'Sonhe alto', 'Obrigado!', 'Respire fundo'],

    enhanceTabAuto: 'Melhoria auto',
    enhanceAutoTitle: 'Melhoria automática aplicada',
    enhanceAutoDesc: 'Exposição (+12), contraste (+18), vivacidade (+20) e nitidez (+30) foram ajustados automaticamente. Arraste para comparar.',
    enhanceAutoFeature1: 'Clareia sombras (+12)',
    enhanceAutoFeature2: 'Melhora contraste e clareza (+18)',
    enhanceAutoFeature3: 'Aumenta a nitidez de bordas (+30)',
    enhanceChainUpscale: 'Ampliar e Nitidez 2×',

    bgPresetTitle: 'Cores para Documentos e E-Commerce',
    bgPresetWhite: 'Branco #FFFFFF',
    bgPresetBlue: 'Azul Doc #438EDB',
    bgPresetRed: 'Vermelho Doc #D9001B',
    bgChainPassport: 'Recortar para foto tipo passe',

    bwSettingsTitle: 'Configurações de preto e branco',
    bwModeTitle: 'Modo preto e branco',
    bwModes: {
      grayscale: { name: 'Escala de cinza', sub: 'Fotos comuns' },
      highContrast: { name: 'Alto contraste', sub: 'Retratos e rua' },
      binary: { name: 'Binário puro', sub: 'Documentos e economia' },
      sepia: { name: 'Sépia vintage', sub: 'Estilo retrô nostálgico' },
    },
    bwThreshold: 'Limiar preto/branco',
    bwIntensity: 'Intensidade',
    bwBrightness: 'Brilho',
    bwContrast: 'Contraste',
  },

  ru: {
    colorTabPick: 'Замена цвета по клику',
    colorTabBrush: 'Режим кисти',
    colorSampled: 'Выбранный цвет:',
    colorClickToSample: 'Кликните на фото для выбора цвета',
    colorSampleHint: '💡 Кликните на одежду или объект на фото для выбора цвета',
    colorScopeGlobal: 'По всей картинке',
    colorScopeConnected: 'Только связная область',
    colorPreserveLighting: 'Сохранять светотень (складки и блики)',

    textLayoutPresets: 'Макеты текста',
    textLayoutMeme: 'Мем',
    textLayoutQuote: 'Цитата',
    textLayoutBadge: 'Подпись',
    textDefaultMemeTop: 'ВЕРХНИЙ ТЕКСТ',
    textDefaultMemeBtm: 'НИЖНИЙ ТЕКСТ',
    textDefaultQuote: 'Лучший способ предсказать будущее — создать его',
    textDefaultBadge: '© NanoImage Original',
    textPresets: ['Отличное настроение', 'Будь на позитиве', 'Мечтай смело', 'Спасибо!', 'Только вперед', 'Вдох-выдох'],

    enhanceTabAuto: 'Автоулучшение',
    enhanceAutoTitle: 'Автоматическая коррекция применена',
    enhanceAutoDesc: 'Экспозиция (+12), контраст (+18), сочность (+20) и четкость (+30) сбалансированы автоматически. Передвигайте ползунок для сравнения.',
    enhanceAutoFeature1: 'Осветление теней (+12)',
    enhanceAutoFeature2: 'Улучшение контраста и четкости (+18)',
    enhanceAutoFeature3: 'Повышение резкости контуров (+30)',
    enhanceChainUpscale: 'Увеличить резкость и размер 2×',

    bgPresetTitle: 'Фоны для документов и e-commerce',
    bgPresetWhite: 'Белый #FFFFFF',
    bgPresetBlue: 'Синий для документов #438EDB',
    bgPresetRed: 'Красный для документов #D9001B',
    bgChainPassport: 'Обрезать под фото на паспорт',

    bwSettingsTitle: 'Параметры Ч/Б',
    bwModeTitle: 'Режим Ч/Б',
    bwModes: {
      grayscale: { name: 'Градации серого', sub: 'Обычные фото' },
      highContrast: { name: 'Высокий контраст', sub: 'Портреты и улица' },
      binary: { name: 'Бинарный (1 бит)', sub: 'Документы и экономия тонера' },
      sepia: { name: 'Винтажная сепия', sub: 'Теплый ретро-стиль' },
    },
    bwThreshold: 'Порог разделения',
    bwIntensity: 'Интенсивность',
    bwBrightness: 'Яркость',
    bwContrast: 'Контрастность',
  },

  hi: {
    colorTabPick: 'क्लिक करके रंग बदलें',
    colorTabBrush: 'ब्रश मोड',
    colorSampled: 'चुना हुआ रंग:',
    colorClickToSample: 'रंग चुनने के लिए फोटो पर क्लिक करें',
    colorSampleHint: '💡 रंग बदलने के लिए कपड़े या वस्तु पर क्लिक करें',
    colorScopeGlobal: 'पूरी इमेज',
    colorScopeConnected: 'केवल जुड़ा हुआ क्षेत्र',
    colorPreserveLighting: 'प्रकाश और परछाई बनाए रखें',

    textLayoutPresets: 'लेआउट प्रीसेट',
    textLayoutMeme: 'मीम',
    textLayoutQuote: 'सुविचार',
    textLayoutBadge: 'बैज',
    textDefaultMemeTop: 'ऊपर का टेक्स्ट लिखें',
    textDefaultMemeBtm: 'नीचे का टेक्स्ट लिखें',
    textDefaultQuote: 'भविष्य को जानने का सबसे अच्छा तरीका इसे बनाना है',
    textDefaultBadge: '© NanoImage Original',
    textPresets: ['सकारात्मक सोच', 'अच्छा मूड', 'सपना बड़ा देखो', 'धन्यवाद!', 'खुश रहो', 'शांति बनाए रखें'],

    enhanceTabAuto: 'ऑटो सुधार',
    enhanceAutoTitle: 'स्मार्ट ऑटो सुधार लागू किया गया',
    enhanceAutoDesc: 'एक्सपोज़र (+12), कंट्रास्ट (+18), रंग (+20), और शार्पनेस (+30) स्वचालित रूप से संतुलित हैं। तुलना करने के लिए स्लाइडर चलाएं।',
    enhanceAutoFeature1: 'अंधेरे हिस्से को साफ़ करें (+12)',
    enhanceAutoFeature2: 'कंट्रास्ट और क्लैरिटी बढ़ाएं (+18)',
    enhanceAutoFeature3: 'किनारों को शार्प करें (+30)',
    enhanceChainUpscale: 'क्वालिटी 2× बढ़ाएं',

    bgPresetTitle: 'पासपोर्ट और ई-कॉमर्स रंग',
    bgPresetWhite: 'सफ़ेद #FFFFFF',
    bgPresetBlue: 'आईडी नीला #438EDB',
    bgPresetRed: 'आईडी लाल #D9001B',
    bgChainPassport: 'पासपोर्ट साइज़ में क्रॉप करें',

    bwSettingsTitle: 'ब्लैक एंड व्हाइट सेटिंग्स',
    bwModeTitle: 'ब्लैक एंड व्हाइट मोड',
    bwModes: {
      grayscale: { name: 'मानक ग्रेस्केल', sub: 'दैनिक और प्राकृतिक दृश्य' },
      highContrast: { name: 'हाई कंट्रास्ट', sub: 'पोर्ट्रेट और स्ट्रीट' },
      binary: { name: 'बाइनरी (1-बिट)', sub: 'दस्तावेज़ और स्याही बचत' },
      sepia: { name: 'विंटेज सेपिया', sub: 'पुरानी यादें' },
    },
    bwThreshold: 'थ्रेशोल्ड',
    bwIntensity: 'तीव्रता',
    bwBrightness: 'चमक',
    bwContrast: 'कंट्रास्ट',
  },

  id: {
    colorTabPick: 'Klik untuk Ubah Warna',
    colorTabBrush: 'Mode Kuas',
    colorSampled: 'Warna Terpilih:',
    colorClickToSample: 'Klik foto untuk mengambil warna',
    colorSampleHint: '💡 Klik pakaian atau objek pada gambar untuk mengambil warna',
    colorScopeGlobal: 'Seluruh Gambar',
    colorScopeConnected: 'Area Terhubung',
    colorPreserveLighting: 'Pertahankan Pencahayaan (lipatan & pantulan alami)',

    textLayoutPresets: 'Preset Tata Letak',
    textLayoutMeme: 'Meme',
    textLayoutQuote: 'Kutipan',
    textLayoutBadge: 'Label',
    textDefaultMemeTop: 'TEKS ATAS',
    textDefaultMemeBtm: 'TEKS BAWAH',
    textDefaultQuote: 'Cara terbaik memprediksi masa depan adalah dengan menciptakannya',
    textDefaultBadge: '© NanoImage Original',
    textPresets: ['Energi Positif', 'Hari Bahagia', 'Mimpi Besar', 'Terima Kasih!', 'Tetap Semangat', 'Tenang Sejenak'],

    enhanceTabAuto: 'Peningkatan Otomatis',
    enhanceAutoTitle: 'Peningkatan Otomatis Diterapkan',
    enhanceAutoDesc: 'Pencahayaan (+12), kontras (+18), saturasi (+20), dan ketajaman (+30) otomatis diseimbangkan. Geser untuk membandingkan.',
    enhanceAutoFeature1: 'Mencerahkan area gelap (+12)',
    enhanceAutoFeature2: 'Optimalkan kontras & kejernihan (+18)',
    enhanceAutoFeature3: 'Pertajam kontur & detail (+30)',
    enhanceChainUpscale: 'Tingkatkan Ketajaman 2×',

    bgPresetTitle: 'Warna Pasfoto & E-Commerce',
    bgPresetWhite: 'Putih #FFFFFF',
    bgPresetBlue: 'Biru Pasfoto #438EDB',
    bgPresetRed: 'Merah Pasfoto #D9001B',
    bgChainPassport: 'Potong ke Ukuran Pasfoto',

    bwSettingsTitle: 'Pengaturan Hitam Putih',
    bwModeTitle: 'Mode Hitam Putih',
    bwModes: {
      grayscale: { name: 'Grayscale Standar', sub: 'Foto Sehari-hari' },
      highContrast: { name: 'Kontras Tinggi', sub: 'Potret & Jalanan' },
      binary: { name: 'Biner Murni', sub: 'Dokumen & Hemat Tinta' },
      sepia: { name: 'Sepia Vintage', sub: 'Gaya Nostalgia' },
    },
    bwThreshold: 'Ambang Batas',
    bwIntensity: 'Intensitas',
    bwBrightness: 'Kecerahan',
    bwContrast: 'Kontras',
  },
}
