import type { LangCode } from '@/src/i18n'

type WorkspaceCopy = {
  canvas: Record<'ig-post' | 'yt-thumb' | 'passport' | 'etsy' | 'discord-pfp', string>
  gif: {
    title: string
    intro: string
    empty: string
    move: string
    order: string
    previous: string
    next: string
    speed: string
    error: string
  }
  upscale: {
    heroTitle: string
    heroIntro: string
    quickHelpTitle: string
    quickHelpSteps: string[]
    tip: string
    error: string
  }
}

const copy: Record<Exclude<LangCode, 'hi' | 'id' | 'ko'>, WorkspaceCopy> = {
  en: {
    canvas: { 'ig-post': 'Instagram Post', 'yt-thumb': 'YouTube Thumb', passport: 'Passport', etsy: 'Etsy Listing', 'discord-pfp': 'Discord PFP' },
    gif: {
      title: 'Make a GIF from photos',
      intro: 'Choose 2 to 50 images. Set the frame order, canvas size and time per frame, then create your GIF.',
      empty: 'Add images to preview the animation.',
      move: 'Move frame up', previous: 'Previous frame', next: 'Next frame', speed: 'Preview speed',
      order: 'Use the up arrow to move a frame earlier. Preview speed only changes playback here. Set the frame duration to change the exported GIF.',
      error: 'Could not create the GIF. Try fewer images or a smaller canvas.',
    },
    upscale: {
      heroTitle: 'Enlarge a photo or screenshot',
      heroIntro: 'Choose a scale factor or enter a target width. The height adjusts to keep the original proportions.',
      quickHelpTitle: 'Choosing the settings',
      quickHelpSteps: ['Start at 2×.', 'Use Smooth for photos and gradients.', 'Try Sharp for text and diagrams.', 'Reduce sharpness if outlines develop bright halos.'],
      tip: 'After applying the settings, check thin lines at 100% zoom.',
      error: 'Could not enlarge this image. Try a smaller scale or a different file.',
    },
  },
  'zh-CN': {
    canvas: { 'ig-post': 'Instagram 帖子', 'yt-thumb': 'YouTube 缩略图', passport: '证件照', etsy: 'Etsy 商品图', 'discord-pfp': 'Discord 头像' },
    gif: {
      title: '用多张照片制作动图',
      intro: '选取 2 至 50 张图片，排好顺序，设置画布尺寸和每帧时长，再生成 GIF。',
      empty: '添加图片后可预览动图。',
      move: '上移一帧', previous: '上一帧', next: '下一帧', speed: '预览速度',
      order: '点向上箭头调整帧顺序。预览速度只影响当前播放，导出时的速度由每帧时长决定。',
      error: 'GIF 生成失败，请减少图片数量或缩小画布后重试。',
    },
    upscale: {
      heroTitle: '放大照片或截图',
      heroIntro: '选放大倍数，或直接填写想要的宽度。高度会按原图比例自动调整。',
      quickHelpTitle: '如何选择放大参数',
      quickHelpSteps: ['先从 2 倍开始。', '照片和渐变色适合平滑模式。', '小字、线稿可试锐化模式。', '边缘出现白边时，降低锐度。'],
      tip: '应用设置后，用 100% 缩放检查细线和文字边缘。',
      error: '放大失败，请降低倍数或换一张图片重试。',
    },
  },
  'zh-TW': {
    canvas: { 'ig-post': 'Instagram 貼文', 'yt-thumb': 'YouTube 縮圖', passport: '證件照', etsy: 'Etsy 商品圖', 'discord-pfp': 'Discord 頭像' },
    gif: {
      title: '將多張相片做成動圖',
      intro: '選取 2 至 50 張圖片，排好順序，設定畫布尺寸與每個影格的時間，再建立 GIF。',
      empty: '加入圖片後即可預覽動畫。',
      move: '將影格往上移', previous: '上一個影格', next: '下一個影格', speed: '預覽速度',
      order: '用向上箭頭調整影格順序。預覽速度只影響畫面播放，匯出時的速度取決於每個影格的顯示時間。',
      error: '無法建立 GIF，請減少圖片張數或縮小畫布後再試。',
    },
    upscale: {
      heroTitle: '放大相片或螢幕截圖',
      heroIntro: '選擇放大倍數，或輸入目標寬度。高度會依原圖比例自動調整。',
      quickHelpTitle: '放大設定建議',
      quickHelpSteps: ['先試試 2 倍。', '相片和漸層色適合平滑模式。', '文字和線稿可試試銳利模式。', '若邊緣有白邊，請降低銳利度。'],
      tip: '套用後，將預覽設為 100% 並檢查細線與文字邊緣。',
      error: '無法放大圖片，請降低倍數或改用其他檔案。',
    },
  },
  ja: {
    canvas: { 'ig-post': 'Instagram 投稿', 'yt-thumb': 'YouTube サムネイル', passport: '証明写真', etsy: 'Etsy 商品画像', 'discord-pfp': 'Discord アイコン' },
    gif: {
      title: '写真からGIFアニメを作る',
      intro: '画像を2〜50枚選びます。順番、キャンバスの大きさ、1コマの表示時間を決めてGIFを作成します。',
      empty: '画像を追加すると、ここで動きを確認できます。',
      move: 'フレームを上へ移動', previous: '前のフレーム', next: '次のフレーム', speed: '再生速度',
      order: '上向きの矢印で順番を変えられます。再生速度の変更はプレビューだけに反映されます。書き出すGIFの速さはフレームの表示時間で調整してください。',
      error: 'GIFを作成できませんでした。画像の枚数を減らすか、キャンバスを小さくしてお試しください。',
    },
    upscale: {
      heroTitle: '写真やスクリーンショットを拡大する',
      heroIntro: '倍率を選ぶか、仕上がりの幅を入力します。元の縦横比に合わせて高さが自動で変わります。',
      quickHelpTitle: '設定の選び方',
      quickHelpSteps: ['まずは2倍で試してください。', '写真やグラデーションには「スムース」が向いています。', '文字や線画には「シャープ」を試してください。', '輪郭に白い縁が出たら、シャープネスを下げます。'],
      tip: '適用後に表示倍率を100%にして、細い線や文字の輪郭を確認しましょう。',
      error: '画像を拡大できませんでした。倍率を下げるか、別の画像でお試しください。',
    },
  },
  es: {
    canvas: { 'ig-post': 'Publicación de Instagram', 'yt-thumb': 'Miniatura de YouTube', passport: 'Foto de pasaporte', etsy: 'Producto de Etsy', 'discord-pfp': 'Avatar de Discord' },
    gif: {
      title: 'Crea un GIF con tus fotos',
      intro: 'Elige entre 2 y 50 imágenes. Ordénalas, ajusta el tamaño del lienzo y la duración de cada fotograma y crea el GIF.',
      empty: 'Añade imágenes para ver la animación.',
      move: 'Subir fotograma', previous: 'Fotograma anterior', next: 'Fotograma siguiente', speed: 'Velocidad',
      order: 'Usa la flecha hacia arriba para cambiar el orden. La velocidad solo afecta a la vista previa. Para cambiar el ritmo del GIF final, ajusta la duración de cada fotograma.',
      error: 'No se pudo crear el GIF. Prueba con menos imágenes o un lienzo más pequeño.',
    },
    upscale: {
      heroTitle: 'Amplía una foto o captura de pantalla',
      heroIntro: 'Elige un factor de escala o escribe el ancho final. La altura se ajusta para conservar las proporciones.',
      quickHelpTitle: 'Guía rápida de ajustes',
      quickHelpSteps: ['Empieza con 2×.', 'Usa «Suave» para fotos y degradados.', 'Prueba «Nítido» para texto y líneas.', 'Si ves halos en los bordes, reduce la nitidez.'],
      tip: 'Después de aplicar los cambios, revisa las líneas finas con el zoom al 100 %.',
      error: 'No se pudo ampliar la imagen. Reduce la escala o prueba con otro archivo.',
    },
  },
  fr: {
    canvas: { 'ig-post': 'Publication Instagram', 'yt-thumb': 'Miniature YouTube', passport: 'Photo d’identité', etsy: 'Produit Etsy', 'discord-pfp': 'Avatar Discord' },
    gif: {
      title: 'Créer un GIF à partir de photos',
      intro: 'Choisissez de 2 à 50 images. Réglez leur ordre, les dimensions du canevas et la durée de chaque image, puis créez le GIF.',
      empty: 'Ajoutez des images pour voir l’animation.',
      move: 'Monter l’image', previous: 'Image précédente', next: 'Image suivante', speed: 'Vitesse',
      order: 'La flèche vers le haut permet de déplacer une image. La vitesse ne modifie que l’aperçu. Pour changer le rythme du GIF exporté, réglez la durée de chaque image.',
      error: 'Impossible de créer le GIF. Réduisez le nombre d’images ou la taille du canevas.',
    },
    upscale: {
      heroTitle: 'Agrandir une photo ou une capture d’écran',
      heroIntro: 'Choisissez un facteur ou saisissez la largeur souhaitée. La hauteur s’adapte aux proportions de l’image.',
      quickHelpTitle: 'Choisir les réglages',
      quickHelpSteps: ['Commencez par un agrandissement 2×.', 'Utilisez « Lisse » pour les photos et dégradés.', 'Essayez « Net » pour les textes et schémas.', 'Réduisez la netteté si des halos apparaissent.'],
      tip: 'Après application, vérifiez les traits fins avec un zoom de 100 %.',
      error: 'Impossible d’agrandir l’image. Réduisez le facteur ou essayez un autre fichier.',
    },
  },
  pt: {
    canvas: { 'ig-post': 'Publicação do Instagram', 'yt-thumb': 'Miniatura do YouTube', passport: 'Foto de passaporte', etsy: 'Produto do Etsy', 'discord-pfp': 'Avatar do Discord' },
    gif: {
      title: 'Crie um GIF com suas fotos',
      intro: 'Escolha de 2 a 50 imagens. Defina a ordem, o tamanho da tela e a duração de cada quadro. Depois, crie o GIF.',
      empty: 'Adicione imagens para visualizar a animação.',
      move: 'Mover quadro para cima', previous: 'Quadro anterior', next: 'Próximo quadro', speed: 'Velocidade',
      order: 'Use a seta para cima para reordenar os quadros. A velocidade só muda a prévia. Para ajustar o ritmo do GIF final, altere a duração dos quadros.',
      error: 'Não foi possível criar o GIF. Use menos imagens ou reduza a tela.',
    },
    upscale: {
      heroTitle: 'Amplie fotos ou capturas de tela',
      heroIntro: 'Escolha a escala ou digite a largura desejada. A altura se ajusta para manter as proporções.',
      quickHelpTitle: 'Como escolher os ajustes',
      quickHelpSteps: ['Comece com 2×.', 'Use “Suave” para fotos e degradês.', 'Experimente “Nítido” para textos e diagramas.', 'Diminua a nitidez se surgirem halos nas bordas.'],
      tip: 'Depois de aplicar, confira as linhas finas com zoom de 100%.',
      error: 'Não foi possível ampliar a imagem. Reduza a escala ou escolha outro arquivo.',
    },
  },
  ru: {
    canvas: { 'ig-post': 'Публикация в Instagram', 'yt-thumb': 'Обложка YouTube', passport: 'Фото на паспорт', etsy: 'Товар на Etsy', 'discord-pfp': 'Аватар Discord' },
    gif: {
      title: 'Создание GIF из фотографий',
      intro: 'Выберите от 2 до 50 изображений. Задайте порядок кадров, размер холста и длительность каждого кадра. Затем создайте GIF.',
      empty: 'Добавьте изображения для просмотра анимации.',
      move: 'Переместить кадр вверх', previous: 'Предыдущий кадр', next: 'Следующий кадр', speed: 'Скорость',
      order: 'Меняйте порядок кадров стрелкой вверх. Скорость действует только при просмотре. Чтобы изменить темп готового GIF, настройте длительность кадра.',
      error: 'Не удалось создать GIF. Уменьшите число кадров или размер холста.',
    },
    upscale: {
      heroTitle: 'Увеличение фотографий и снимков экрана',
      heroIntro: 'Выберите масштаб или введите нужную ширину. Высота изменится автоматически с сохранением пропорций.',
      quickHelpTitle: 'Как подобрать настройки',
      quickHelpSteps: ['Начните с увеличения в 2 раза.', 'Для фото и градиентов подходит режим «Плавный».', 'Для текста и схем попробуйте режим «Резкий».', 'Если у контуров появился ореол, уменьшите резкость.'],
      tip: 'После применения настроек проверьте тонкие линии при масштабе 100%.',
      error: 'Не удалось увеличить изображение. Уменьшите масштаб или выберите другой файл.',
    },
  },
}

export function imageWorkspaceCopy(lang: LangCode) {
  return copy[lang === 'hi' || lang === 'id' || lang === 'ko' ? 'en' : lang]
}
