import type { Translations } from './en'

type Pair = [string, string]
type Guide = Pick<Translations['faqs']['toolSections'][string], 'blocks' | 'tables'> & {
  name: string
  description: string
  example: Pair
  tutorial: string
  steps: [Pair, Pair, Pair]
  faq: [Pair, Pair, ...Pair[]]
}

const guides: Record<string, { batch: Guide; circle: Guide }> = {
  en: {
    batch: {
      name: 'Batch Crop Images',
      description: 'Crop up to 50 images by ratio, pixels or percentage in your browser and download a ZIP.',
      example: ['Trim the same margins from a set of screenshots', 'For a 1080 × 2400 screenshot, trim 5% from the top and 5% from the bottom. This removes 120 pixels at each end and leaves 1080 × 2160. Check the first and last screenshots for clipped text.'],
      tutorial: 'How to bulk crop product photos',
      steps: [
        ['Choose photos', 'Select up to 50 images. Landscape and portrait photos can share one output size.'],
        ['Set the frame', 'For a square catalog, set the output to 800 × 800 pixels. Check each preview and move the frame if it cuts into a product.'],
        ['Check the files', 'For a 200 KB limit, choose JPG and set the size target. Review the results before downloading the ZIP.'],
      ],
      faq: [
        ['Does a square crop give every image the same dimensions?', 'A 1:1 ratio gives every image a square shape. Choose a fixed pixel size if all the files must have the same width and height.'],
        ['What if a photo cannot fit under the KB limit?', 'NanoImage keeps the dimensions you chose and flags the file. Try a smaller output size or a higher limit if the destination allows it.'],
        ['How does automatic framing work?', 'It looks for areas with strong edges on your device. A patterned background can attract the frame, so check the preview and adjust the position if needed.'],
      ],
    },
    circle: {
      name: 'Circle Crop Image',
      description: 'Crop a photo into a circle with transparent corners or save a square profile picture.',
      example: ['Keep faces aligned in a team directory', 'Start with the tightest headshot in the set. Leave a little space above the hair, then use the eyes and chin as reference points for the other portraits. Check the row at the size people will see on the page. A slight difference in head size is easier to spot when the faces sit side by side.'],
      tutorial: 'How to make a round profile picture',
      steps: [
        ['Choose a photo', 'Open a JPG, PNG or WebP with some room around the subject. Choose Circle for a round cutout or Square avatar if the destination already displays photos in a circle.'],
        ['Adjust the framing', 'Drag the photo to center the face. Pinch or use the Zoom slider to bring it closer. Check both sides of the head in the small previews, especially if the person wears glasses.'],
        ['Save the image', 'Choose an image size and select Download PNG. For slides, try Transparent and place the file over a colored shape to check the edge.'],
      ],
      blocks: [
        {
          title: 'Try a 256 × 256 cutout with the sample portrait',
          body: 'Choose Try sample. The photo measures 400 × 260 pixels. At 100% zoom, select Center. The frame takes the middle 260 × 260 pixels, leaving 70 pixels off each side. Choose Circle, set Image size to 256, leave Background on Transparent and set Border to 0 px. Download portrait-circle.png. Now switch to Square avatar and save portrait-avatar.png. Place both files on the same slide. The face stays in the same position, but the second file keeps the photograph in all four corners.',
        },
        {
          title: 'What changes when you zoom in?',
          body: 'Set the sample to 200% zoom. The eyes move close to the curved edge. Drag the photo down and slightly left to bring both eyes back toward the middle. Only 130 × 130 pixels of the original now fit inside the frame. A 512 × 512 export stretches that area to almost four times its width. If eyelashes look soft, reduce the zoom or start with a larger original. Changing Image size alone keeps the framing you chose.',
        },
        {
          title: 'Make a matching set of up to 50 avatars',
          body: 'Select the portraits together. Open each thumbnail to adjust that person’s position and zoom. The editor remembers those adjustments separately. Everyone shares the export shape, image size, background and border. To check the style, download one portrait and place it in your directory before exporting the rest. With two or more photos loaded, choose Download all to save nanoimage-avatars.zip. If you also need square versions of those crops, switch to Square avatar, set Border to 0 px and download the set again.',
        },
        {
          title: 'Keep a logo inside the circle',
          body: 'A logo can fit the square preview and still lose the ends of a word when the corners disappear. For a 512-pixel circle without a border, a centered 360 × 360 square fits just inside the rim. Keep any essential lettering within that area and leave extra space for a border. If the artwork already fills the entire source image at 100% zoom, add padding to the original before loading it again.',
        },
      ],
      tables: [
        {
          title: 'Which PNG size should I choose?',
          lead: 'For a sharp portrait on a screen with two device pixels per CSS pixel, aim for twice the displayed width. These examples assume you have enough detail left after zooming.',
          headers: ['PNG size', 'Display width at 2×', 'Example use'],
          rows: [
            ['128 × 128', '64 px', 'A small author photo next to a comment'],
            ['256 × 256', '128 px', 'A headshot in a compact contact list'],
            ['512 × 512', '256 px', 'A portrait on a team directory card'],
            ['1024 × 1024', '512 px', 'A large speaker photo on an event page'],
          ],
        },
      ],
      faq: [
        ['Why does the downloaded image still have a square outline?', 'A PNG stores a rectangular grid of pixels. Your file manager may show a white square behind the transparent corners. Place the PNG on a dark background. If you still see white corners, check that you chose Circle and Transparent and that the app kept the file as a PNG.'],
        ['When should I save a square avatar?', 'Use Square avatar when a site applies its own round mask or shows the same photo in both square and circular layouts. Keep the face inside the dashed guide. The guide disappears on export, but any border you add stays in the file.'],
        ['Does Transparent remove the background behind my face?', 'Transparent hides the corners outside the circle. The room, wall or scenery inside the circle stays visible. To isolate a person, remove the background first, then open the resulting transparent PNG here.'],
        ['How can I move the photo a tiny amount?', 'Click the large editing area and press an arrow key to nudge the photo by one source pixel. Hold Shift while pressing an arrow key for a larger move. At a photo edge, movement stops so that no empty strip appears. Center resets the position and keeps the current zoom.'],
        ['Why does my border look thicker on the smaller version?', 'Border width is measured in output pixels. A 4 px ring on a 512 px image takes up the same proportion as a 2 px ring on a 256 px image. Halve the border width when you halve the export size to keep the two versions looking alike.'],
        ['Can I export a 400 × 400 circle?', 'The editor offers four preset sizes. If you need exactly 400 × 400 pixels, save a 512 × 512 PNG, then use Resize Image to reduce both sides to 400 pixels. Keep PNG as the output format to preserve the transparent corners.'],
      ],
    },
  },
  'zh-CN': {
    batch: {
      name: '批量裁剪图片',
      description: '按比例、像素尺寸或百分比一次裁剪最多 50 张图片，在浏览器内处理并打包下载。',
      example: ['批量去掉手机截图上下边栏', '一张 1080 × 2400 的截图，上下各裁掉 5%，相当于两端各去掉 120 像素，得到 1080 × 2160 的图片。导出前看一下首尾两张，确认没有切到正文。'],
      tutorial: '如何统一商品图尺寸',
      steps: [
        ['选择图片', '一次选择最多 50 张商品图，横图和竖图可以一起处理。'],
        ['调整构图', '将输出尺寸设为 800 × 800 像素。逐张检查预览，商品靠近边缘时可以单独移动裁剪框。'],
        ['检查文件大小', '若商城要求每张小于 200 KB，选择 JPG 并设置目标大小。确认结果后下载 ZIP。'],
      ],
      faq: [
        ['选了正方形，所有图片的像素尺寸也相同吗？', '1:1 只限定宽高比。需要统一像素尺寸时，请直接指定输出宽度和高度。'],
        ['有图片无法压到指定大小怎么办？', '工具会保留设定的像素尺寸并标出未达标的图片。可以减小输出尺寸，或在平台允许时放宽文件大小限制。'],
        ['自动构图如何选取区域？', '浏览器在本地寻找边缘细节丰富的区域。复杂背景可能影响选框位置，导出前可以根据预览手动调整。'],
      ],
    },
    circle: {
      name: '圆形裁剪图片',
      description: '将照片裁成四角透明的圆形 PNG，或保留方形画面用作社交头像。',
      example: ['统一团队头像的构图', '让每个人的眼睛处于相近高度，头顶稍微留白。若团队介绍页以 256 像素显示头像，可导出 512 × 512 的 PNG，供高分辨率屏幕使用。'],
      tutorial: '如何制作圆形头像',
      steps: [
        ['选择照片', '尽量使用人物周围留有空间的照片，方便移动取景。'],
        ['调整位置', '移动并缩放照片，检查头发和下巴是否落在圆内，需要时加一圈细边框。'],
        ['选择尺寸', '可选 128、256、512 或 1024 像素。演示文稿适合透明 PNG，自动裁圆的社交平台适合方形头像。'],
      ],
      faq: [
        ['为什么下载的图片仍有方形边界？', 'PNG 以矩形像素网格保存图片。选择透明圆形后，四角的像素会变成透明，把图片放到彩色背景上就能看出效果。'],
        ['什么时候应该保存方形头像？', '如果应用会自动把头像显示成圆形，可以保存方图。预览时让整张脸都落在圆内，避免平台遮住重要部分。'],
      ],
    },
  },
  'zh-TW': {
    batch: {
      name: '批次裁切圖片',
      description: '依比例、像素尺寸或百分比一次裁切最多 50 張圖片，在瀏覽器內處理並打包下載。',
      example: ['一次裁掉多張手機截圖的上下邊緣', '一張 1080 × 2400 的截圖，上下各裁掉 5%，相當於兩端各去掉 120 像素，結果是 1080 × 2160。匯出前先檢查第一張和最後一張，確認沒有切到內文。'],
      tutorial: '如何統一商品照尺寸',
      steps: [
        ['選取圖片', '一次選取最多 50 張商品照，橫向和直向照片可以一起處理。'],
        ['調整構圖', '將輸出尺寸設為 800 × 800 像素。逐張檢查預覽，商品靠近邊緣時可單獨移動裁切框。'],
        ['檢查檔案大小', '若賣場要求每張小於 200 KB，請選 JPG 並設定目標大小。確認結果後下載 ZIP 壓縮檔。'],
      ],
      faq: [
        ['選正方形後，每張圖片的尺寸都一樣嗎？', '1:1 只限定長寬比。若需要相同的像素尺寸，請指定輸出寬度和高度。'],
        ['如果圖片無法壓到指定大小怎麼辦？', '工具會保留指定的像素尺寸，並標示未達標的圖片。請縮小輸出尺寸，或在平台允許的範圍內提高檔案大小上限。'],
        ['自動構圖如何選取區域？', '瀏覽器會在裝置上尋找邊緣細節豐富的區域。若複雜背景影響構圖，可以依預覽手動調整。'],
      ],
    },
    circle: {
      name: '圓形裁切圖片',
      description: '將照片裁成四角透明的圓形 PNG，或保留方形畫面作為社群大頭貼。',
      example: ['讓團隊大頭照看起來更一致', '把每個人的眼睛對齊到相近高度，頭頂留一點空間。若介紹頁以 256 像素顯示照片，匯出 512 × 512 的 PNG 可供高解析度螢幕使用。'],
      tutorial: '如何製作圓形大頭貼',
      steps: [
        ['選取照片', '選擇人物周圍留有空間的照片，方便調整位置。'],
        ['調整構圖', '移動並縮放照片，確認頭髮和下巴都在圓內，需要時加上細邊框。'],
        ['儲存圖片', '可選 128、256、512 或 1024 像素。簡報適合透明 PNG，會自動裁圓的平台適合方形大頭貼。'],
      ],
      faq: [
        ['為什麼下載的圖片仍是方形？', 'PNG 以矩形像素網格儲存圖片。選擇透明圓形後，四角會變透明。把圖片放在彩色背景上就能看出效果。'],
        ['何時適合儲存方形大頭貼？', '當應用程式會自動將照片顯示成圓形時，可以儲存方圖。預覽時讓整張臉都在圓內，避免被遮住。'],
      ],
    },
  },
  ja: {
    batch: {
      name: '画像を一括トリミング',
      description: '最大50枚の画像を比率、ピクセル数、パーセントで一括トリミングし、ブラウザからZIPで保存できます。',
      example: ['スマホのスクリーンショットから上下のバーを切り取る', '1080 × 2400の画像で上下を各5%切り取ると、上下から120ピクセルずつ削られ、1080 × 2160になります。最初と最後の画像で文字が切れていないか確認しましょう。'],
      tutorial: '商品写真を同じサイズにそろえる方法',
      steps: [
        ['写真を選択', '縦位置と横位置を混ぜて最大50枚まで選べます。'],
        ['構図を調整', '出力を800 × 800ピクセルに設定します。商品が切れる写真だけ、プレビューで枠を移動します。'],
        ['容量を確認', '1枚あたり200 KB未満が条件なら、JPGを選んで目標容量を設定します。結果を確認し、ZIPで保存します。'],
      ],
      faq: [
        ['正方形を選ぶと全画像が同じサイズになりますか？', '1:1でそろうのは縦横比です。ピクセル数も統一するには出力の幅と高さを指定してください。'],
        ['目標容量を超えた場合は？', '指定した寸法を保ち、目標に収まらない画像をお知らせします。出力寸法を小さくするか、提出先が許せば容量の上限を上げてください。'],
        ['自動で構図を決める仕組みは？', '端末内で輪郭の多い領域を探します。背景に模様がある場合は、プレビューで位置を確認して調整してください。'],
      ],
    },
    circle: {
      name: '画像を丸く切り抜く',
      description: '写真を丸く切り抜いて四隅が透明なPNGにするか、正方形のプロフィール画像として保存できます。',
      example: ['チーム写真の印象をそろえる', '目の高さをそろえ、頭の上に少し余白を残します。紹介ページで256ピクセル表示なら、512 × 512のPNGを用意すると高精細な画面にも対応できます。'],
      tutorial: '丸いアイコンの作り方',
      steps: [
        ['写真を選択', '人物の周りに余白がある写真を使うと、位置を調整しやすくなります。'],
        ['位置を調整', '写真を移動、拡大縮小して、髪やあごが円に収まるようにします。必要なら細い縁を付けます。'],
        ['画像を保存', '128、256、512、1024ピクセルから選びます。スライドには透過PNG、自動で丸く表示されるサービスには正方形が便利です。'],
      ],
      faq: [
        ['保存したファイルの外枠が四角いのはなぜですか？', 'PNGは画素を長方形に並べて保存します。丸く切り抜いて背景を透明にすると四隅が透けます。色の付いた背景に重ねて確認してください。'],
        ['正方形のアイコンはいつ使いますか？', 'アプリが写真を丸く表示する場合に選びます。顔全体をプレビューの円の内側に入れておくと、四隅が隠れても顔が切れません。'],
      ],
    },
  },
  ko: {
    batch: {
      name: '이미지 일괄 자르기',
      description: '브라우저에서 최대 50장을 비율, 픽셀 또는 백분율로 자르고 ZIP 파일로 받으세요.',
      example: ['스크린샷의 위아래 표시줄을 한꺼번에 제거하기', '1080 × 2400 화면에서 위아래를 각각 5%씩 자르면 양쪽에서 120픽셀씩 빠져 1080 × 2160이 됩니다. 첫 장과 마지막 장에서 글자가 잘리지 않았는지 확인하세요.'],
      tutorial: '상품 사진을 같은 크기로 자르는 방법',
      steps: [
        ['사진 선택', '가로 사진과 세로 사진을 섞어 최대 50장까지 선택하세요.'],
        ['구도 조정', '출력을 800 × 800픽셀로 설정하세요. 미리보기에서 상품이 잘린 사진만 자르기 영역을 옮기세요.'],
        ['용량 확인', '한 장당 200 KB 미만이어야 한다면 JPG와 목표 용량을 선택하세요. 결과를 확인한 후 ZIP 파일을 받으세요.'],
      ],
      faq: [
        ['정사각형을 선택하면 모든 사진의 크기가 같아지나요?', '1:1은 가로세로 비율을 맞춥니다. 픽셀 수도 같게 하려면 출력 너비와 높이를 지정하세요.'],
        ['목표 용량을 맞출 수 없으면 어떻게 되나요?', '지정한 크기를 유지하고 용량을 초과한 파일을 표시합니다. 출력 크기를 줄이거나 제출처가 허용하면 용량 제한을 높여 보세요.'],
        ['자동 구도는 어떻게 정하나요?', '기기에서 윤곽선이 많은 영역을 찾습니다. 배경이 복잡하면 미리보기를 확인하고 위치를 직접 조정하세요.'],
      ],
    },
    circle: {
      name: '사진 원형 자르기',
      description: '사진을 원형으로 잘라 모서리가 투명한 PNG로 저장하거나 정사각형 프로필 사진을 만드세요.',
      example: ['팀 소개 사진의 구도 맞추기', '눈높이를 맞추고 머리 위에 여백을 조금 남기세요. 256픽셀로 표시할 경우 512 × 512 PNG를 준비하면 고해상도 화면에서 선명하게 보입니다.'],
      tutorial: '원형 프로필 사진 만드는 방법',
      steps: [
        ['사진 선택', '인물 주변에 여백이 있는 사진을 선택하면 위치 조절이 편합니다.'],
        ['위치 조정', '이동과 확대 및 축소로 머리와 턱을 원 안에 맞추세요. 필요하면 얇은 테두리를 추가하세요.'],
        ['저장', '128, 256, 512, 1024픽셀 중에서 선택하세요. 발표 자료에는 투명 PNG를, 자동으로 원형을 적용하는 앱에는 정사각형을 사용하세요.'],
      ],
      faq: [
        ['다운로드한 이미지의 외곽이 왜 사각형인가요?', 'PNG는 사각형 픽셀 격자를 사용합니다. 투명 배경을 선택해 원형으로 자르면 네 모서리가 투명해집니다. 색이 있는 배경 위에서 확인하세요.'],
        ['정사각형 프로필은 언제 사용하나요?', '앱에서 사진을 원형으로 표시할 때 사용하세요. 모서리가 가려져도 얼굴이 잘리지 않도록 미리보기의 원 안에 얼굴 전체를 맞추세요.'],
      ],
    },
  },
  fr: {
    batch: {
      name: 'Recadrer des images par lot',
      description: 'Recadrez jusqu’à 50 images par ratio, en pixels ou en pourcentage dans le navigateur et téléchargez un ZIP.',
      example: ['Retirer les barres des captures d’écran', 'Sur une capture de 1080 × 2400, retirer 5 % en haut et 5 % en bas enlève 120 pixels de chaque côté. Il reste 1080 × 2160 pixels. Vérifiez que le texte reste lisible sur la première et la dernière capture.'],
      tutorial: 'Recadrer les photos d’un catalogue',
      steps: [
        ['Choisir les photos', 'Sélectionnez jusqu’à 50 photos, en orientation portrait ou paysage.'],
        ['Ajuster le cadre', 'Réglez la sortie sur 800 × 800 pixels. Vérifiez les aperçus et déplacez le cadre si un produit est coupé.'],
        ['Vérifier le poids', 'Pour une limite de 200 Ko par fichier, choisissez JPG et fixez la taille cible. Contrôlez les résultats avant de télécharger le ZIP.'],
      ],
      faq: [
        ['Un recadrage carré donne-t-il les mêmes dimensions à toutes les photos ?', 'Le format 1:1 fixe les proportions. Pour obtenir des dimensions identiques, indiquez la largeur et la hauteur en pixels.'],
        ['Que faire si un fichier dépasse la limite ?', 'L’outil conserve les dimensions et signale le fichier. Réduisez les dimensions ou augmentez la limite si le site de destination le permet.'],
        ['Comment fonctionne le cadrage automatique ?', 'Le navigateur repère les zones riches en contours. Si un fond chargé attire le cadre, corrigez sa position dans l’aperçu.'],
      ],
    },
    circle: {
      name: 'Recadrer une photo en rond',
      description: 'Découpez un cercle avec des coins transparents en PNG ou enregistrez une photo de profil carrée.',
      example: ['Harmoniser les portraits d’une équipe', 'Alignez les yeux et laissez un peu de place au-dessus des têtes. Pour un affichage à 256 pixels, un PNG de 512 × 512 offre une résolution double.'],
      tutorial: 'Créer une photo de profil ronde',
      steps: [
        ['Choisir le portrait', 'Privilégiez une photo avec de l’espace autour du visage.'],
        ['Régler le cadrage', 'Déplacez la photo et ajustez le zoom pour garder les cheveux et le menton dans le cercle. Ajoutez une bordure fine si nécessaire.'],
        ['Enregistrer', 'Choisissez 128, 256, 512 ou 1024 pixels. Utilisez un PNG transparent pour une diapositive ou un carré pour une application qui masque les coins.'],
      ],
      faq: [
        ['Pourquoi le fichier reste-t-il carré ?', 'Le PNG contient une grille rectangulaire de pixels. Avec un fond transparent, les coins deviennent invisibles. Vérifiez le résultat sur un fond coloré.'],
        ['Quand choisir l’avatar carré ?', 'Si l’application affiche déjà les portraits en rond, gardez le visage à l’intérieur du cercle de prévisualisation et exportez le carré.'],
      ],
    },
  },
  es: {
    batch: {
      name: 'Recortar imágenes en lote',
      description: 'Recorta hasta 50 imágenes por proporción, píxeles o porcentaje en el navegador y descarga un ZIP.',
      example: ['Quitar las barras de varias capturas de pantalla', 'En una captura de 1080 × 2400, recortar un 5 % arriba y otro 5 % abajo elimina 120 píxeles de cada extremo. Quedan 1080 × 2160 píxeles. Revisa la primera y la última captura para evitar cortar texto.'],
      tutorial: 'Cómo recortar fotos para un catálogo',
      steps: [
        ['Elige las fotos', 'Selecciona hasta 50 fotos. Puedes combinar imágenes verticales y horizontales.'],
        ['Ajusta el encuadre', 'Fija la salida en 800 × 800 píxeles. Revisa cada vista previa y mueve el marco si se corta algún producto.'],
        ['Comprueba el tamaño', 'Si cada archivo debe ocupar menos de 200 KB, elige JPG y fija el límite. Revisa los resultados y descarga el ZIP.'],
      ],
      faq: [
        ['¿El recorte cuadrado iguala las dimensiones?', 'La proporción 1:1 hace que las fotos sean cuadradas. Para igualar también las dimensiones, indica el ancho y el alto en píxeles.'],
        ['¿Qué ocurre si una foto supera el límite?', 'La herramienta conserva las dimensiones y señala el archivo. Reduce las dimensiones o aumenta el límite si el sitio de destino lo permite.'],
        ['¿Cómo funciona el encuadre automático?', 'El navegador busca zonas con muchos contornos. Si un fondo con mucho detalle desvía el marco, ajusta su posición en la vista previa.'],
      ],
    },
    circle: {
      name: 'Recortar imagen en círculo',
      description: 'Recorta una foto en círculo y guárdala en PNG con esquinas transparentes o como foto de perfil cuadrada.',
      example: ['Alinear los retratos de un equipo', 'Coloca los ojos a la misma altura y deja algo de espacio sobre cada cabeza. Para mostrar las fotos a 256 píxeles, un PNG de 512 × 512 ofrece el doble de resolución.'],
      tutorial: 'Cómo hacer una foto de perfil redonda',
      steps: [
        ['Elige el retrato', 'Usa una foto con espacio alrededor de la cara para poder moverla dentro del círculo.'],
        ['Ajusta el encuadre', 'Mueve la foto y ajusta el zoom hasta que el pelo y la barbilla queden dentro del círculo. Puedes añadir un borde fino.'],
        ['Guarda la imagen', 'Elige 128, 256, 512 o 1024 píxeles. Para una presentación, usa un PNG transparente. Para una aplicación que oculta las esquinas, elige el cuadrado.'],
      ],
      faq: [
        ['¿Por qué el archivo sigue siendo cuadrado?', 'El PNG almacena los píxeles en una cuadrícula rectangular. Con el fondo transparente, las esquinas son invisibles. Coloca la imagen sobre un fondo de color para comprobarlo.'],
        ['¿Cuándo conviene guardar el avatar cuadrado?', 'Cuando la aplicación ya muestra las fotos en círculo. Mantén la cara dentro del círculo de la vista previa para que no se corte.'],
      ],
    },
  },
  pt: {
    batch: {
      name: 'Recortar imagens em lote',
      description: 'Recorte até 50 imagens por proporção, pixels ou porcentagem no navegador e baixe um arquivo ZIP.',
      example: ['Remover as barras de várias capturas de tela', 'Em uma captura de 1080 × 2400, cortar 5% em cima e 5% embaixo elimina 120 pixels de cada extremidade. Sobram 1080 × 2160 pixels. Confira a primeira e a última captura para evitar cortes no texto.'],
      tutorial: 'Como recortar fotos para um catálogo',
      steps: [
        ['Escolha as fotos', 'Selecione até 50 fotos. Você pode combinar imagens horizontais e verticais.'],
        ['Ajuste o enquadramento', 'Defina a saída como 800 × 800 pixels. Confira cada prévia e mova a moldura se algum produto ficar cortado.'],
        ['Confira os arquivos', 'Para ficar abaixo de 200 KB por foto, escolha JPG e defina o limite. Confira os resultados antes de baixar o ZIP.'],
      ],
      faq: [
        ['O recorte quadrado deixa todas as fotos com as mesmas dimensões?', 'A proporção 1:1 deixa as fotos quadradas. Para igualar as dimensões, escolha a largura e a altura em pixels.'],
        ['E se uma imagem ultrapassar o limite?', 'A ferramenta mantém as dimensões e sinaliza o arquivo. Reduza as dimensões ou aumente o limite se o site de destino permitir.'],
        ['Como funciona o enquadramento automático?', 'O navegador procura áreas com muitos contornos. Se o fundo tiver muitos detalhes, confira a prévia e ajuste a posição da moldura.'],
      ],
    },
    circle: {
      name: 'Recortar imagem em círculo',
      description: 'Recorte uma foto em círculo e salve como PNG com cantos transparentes ou como foto de perfil quadrada.',
      example: ['Padronizar os retratos de uma equipe', 'Alinhe os olhos e deixe um pouco de espaço acima da cabeça. Se a página exibir os retratos com 256 pixels, um PNG de 512 × 512 oferece o dobro da resolução.'],
      tutorial: 'Como fazer uma foto de perfil redonda',
      steps: [
        ['Escolha o retrato', 'Use uma foto com espaço ao redor do rosto para facilitar o ajuste.'],
        ['Ajuste a posição', 'Mova a foto e ajuste o zoom até o cabelo e o queixo ficarem dentro do círculo. Se quiser, adicione uma borda fina.'],
        ['Salve a imagem', 'Escolha 128, 256, 512 ou 1024 pixels. Use PNG transparente para apresentações ou a versão quadrada para aplicativos que ocultam os cantos.'],
      ],
      faq: [
        ['Por que o arquivo continua quadrado?', 'O PNG guarda uma grade retangular de pixels. Com fundo transparente, os cantos ficam invisíveis. Confira o resultado sobre um fundo colorido.'],
        ['Quando usar o avatar quadrado?', 'Quando o aplicativo já exibe as fotos em círculo. Mantenha o rosto inteiro dentro do círculo da prévia para evitar cortes.'],
      ],
    },
  },
  ru: {
    batch: {
      name: 'Пакетная обрезка фото',
      description: 'Обрежьте до 50 фото по пропорциям, пикселям или процентам в браузере и скачайте ZIP.',
      example: ['Как убрать панели на серии снимков экрана', 'Если у снимка 1080 × 2400 убрать по 5% сверху и снизу, с каждого края исчезнет 120 пикселей. Останется 1080 × 2160. Проверьте первый и последний снимки, чтобы не обрезать текст.'],
      tutorial: 'Как подготовить фотографии для каталога',
      steps: [
        ['Выберите снимки', 'Добавьте до 50 вертикальных или горизонтальных фотографий.'],
        ['Настройте кадр', 'Задайте размер 800 × 800 пикселей. Просмотрите снимки и сдвиньте рамку там, где товар обрезан.'],
        ['Проверьте размер файлов', 'Если каждое фото должно занимать меньше 200 КБ, выберите JPG и укажите лимит. Проверьте результат и скачайте ZIP.'],
      ],
      faq: [
        ['Будут ли квадратные фото одного размера?', 'Пропорция 1:1 задаёт форму. Чтобы все снимки имели одинаковые размеры, укажите ширину и высоту в пикселях.'],
        ['Что делать, если файл слишком большой?', 'Инструмент сохраняет заданные размеры и отмечает файл. Уменьшите размеры в пикселях или повысьте лимит, если сайт это допускает.'],
        ['Как работает автоматическая обрезка?', 'Браузер ищет участки с выраженными контурами. Если рамка сместилась из-за пёстрого фона, поправьте её вручную.'],
      ],
    },
    circle: {
      name: 'Обрезать фото по кругу',
      description: 'Вырежьте круг с прозрачными углами в PNG или сохраните квадратное фото профиля.',
      example: ['Портреты для страницы команды', 'Расположите глаза на одной высоте и оставьте немного места над головой. Для показа с шириной 256 пикселей подойдёт PNG 512 × 512 с двойным разрешением.'],
      tutorial: 'Как сделать круглую аватарку',
      steps: [
        ['Выберите портрет', 'Возьмите снимок со свободным местом вокруг лица.'],
        ['Настройте кадр', 'Меняйте масштаб и положение так, чтобы волосы и подбородок попали в круг. По желанию добавьте тонкую рамку.'],
        ['Сохраните фото', 'Выберите 128, 256, 512 или 1024 пикселя. Для презентации подойдёт прозрачный PNG, а для приложения, которое скрывает углы, квадратное фото.'],
      ],
      faq: [
        ['Почему файл всё ещё квадратный?', 'PNG хранит прямоугольную сетку пикселей. При прозрачном фоне углы становятся невидимыми. Проверьте это на цветном фоне.'],
        ['Когда пригодится квадратная аватарка?', 'Если приложение само показывает фото в круге. Разместите лицо целиком внутри круга при просмотре, чтобы его края остались видны.'],
      ],
    },
  },
  hi: {
    batch: {
      name: 'एक साथ कई फ़ोटो क्रॉप करें',
      description: 'ब्राउज़र में अनुपात, पिक्सेल या प्रतिशत के हिसाब से 50 तक फ़ोटो क्रॉप करें और ZIP डाउनलोड करें।',
      example: ['कई स्क्रीनशॉट से ऊपर और नीचे की पट्टियाँ हटाएँ', '1080 × 2400 के स्क्रीनशॉट में ऊपर और नीचे से 5% काटने पर हर तरफ़ से 120 पिक्सेल हटेंगे। नतीजा 1080 × 2160 होगा। पहले और आखिरी स्क्रीनशॉट में देख लें कि कोई टेक्स्ट कट तो नहीं गया।'],
      tutorial: 'कैटलॉग के लिए फ़ोटो का आकार एक जैसा कैसे रखें',
      steps: [
        ['फ़ोटो चुनें', 'एक बार में 50 तक फ़ोटो चुनें। खड़ी और आड़ी फ़ोटो साथ रख सकते हैं।'],
        ['फ़्रेम सेट करें', 'आकार 800 × 800 पिक्सेल रखें। हर फ़ोटो का प्रीव्यू देखें और जहाँ प्रोडक्ट कट रहा हो वहाँ फ़्रेम खिसकाएँ।'],
        ['फ़ाइल का आकार जाँचें', 'हर फ़ोटो को 200 KB से छोटा रखने के लिए JPG चुनें और सीमा सेट करें। नतीजे देखकर ZIP डाउनलोड करें।'],
      ],
      faq: [
        ['क्या वर्गाकार फ़ोटो का आकार एक जैसा होगा?', '1:1 अनुपात से चौड़ाई और ऊँचाई बराबर होती हैं। सभी फ़ोटो के लिए एक ही आकार चाहिए तो चौड़ाई और ऊँचाई पिक्सेल में तय करें।'],
        ['फ़ाइल सीमा से बड़ी हो तो क्या करें?', 'टूल चुने हुए आयाम बनाए रखता है और बड़ी फ़ाइल दिखाता है। पिक्सेल की संख्या कम करें या साइट पर अनुमति हो तो सीमा बढ़ाएँ।'],
        ['अपने आप फ़्रेम कैसे चुना जाता है?', 'ब्राउज़र आपके डिवाइस पर साफ़ किनारों वाले हिस्से खोजता है। अगर जटिल बैकग्राउंड के कारण फ़्रेम खिसक जाए तो प्रीव्यू देखकर ठीक करें।'],
      ],
    },
    circle: {
      name: 'फ़ोटो को गोल काटें',
      description: 'गोल फ़ोटो को पारदर्शी कोनों वाले PNG में सेव करें या वर्गाकार प्रोफ़ाइल फ़ोटो बनाएँ।',
      example: ['टीम की फ़ोटो एक जैसी दिखाएँ', 'सभी चेहरों में आँखें एक ही ऊँचाई पर रखें और सिर के ऊपर थोड़ी जगह छोड़ें। 256 पिक्सेल पर दिखाने के लिए 512 × 512 PNG में दोगुना रिज़ॉल्यूशन मिलता है।'],
      tutorial: 'गोल प्रोफ़ाइल फ़ोटो कैसे बनाएँ',
      steps: [
        ['फ़ोटो चुनें', 'ऐसी फ़ोटो लें जिसमें चेहरे के आसपास थोड़ी जगह हो।'],
        ['जगह और ज़ूम तय करें', 'बाल और ठुड्डी गोले के अंदर रखें। चाहें तो पतला बॉर्डर जोड़ें।'],
        ['फ़ोटो सेव करें', '128, 256, 512 या 1024 पिक्सेल चुनें। स्लाइड के लिए पारदर्शी PNG और कोने छिपाने वाले ऐप के लिए वर्गाकार फ़ोटो चुनें।'],
      ],
      faq: [
        ['फ़ाइल अब भी चौकोर क्यों है?', 'PNG में पिक्सेल आयताकार ग्रिड में रहते हैं। पारदर्शी बैकग्राउंड चुनने पर कोने दिखाई नहीं देते। किसी रंगीन बैकग्राउंड पर रखकर देखें।'],
        ['वर्गाकार फ़ोटो कब सेव करूँ?', 'जब ऐप खुद प्रोफ़ाइल फ़ोटो को गोल दिखाता हो। प्रीव्यू में पूरा चेहरा गोले के अंदर रखें ताकि किनारे छिपने पर चेहरा न कटे।'],
      ],
    },
  },
  id: {
    batch: {
      name: 'Potong Banyak Gambar',
      description: 'Potong hingga 50 gambar berdasarkan rasio, piksel, atau persentase di peramban lalu unduh ZIP.',
      example: ['Menghapus bilah atas dan bawah pada tangkapan layar', 'Pada gambar 1080 × 2400, memotong 5% di atas dan 5% di bawah menghapus 120 piksel dari setiap sisi. Hasilnya 1080 × 2160. Periksa gambar pertama dan terakhir agar teks tetap utuh.'],
      tutorial: 'Cara memotong foto produk untuk katalog',
      steps: [
        ['Pilih foto', 'Pilih hingga 50 foto. Foto tegak dan mendatar dapat diproses bersama.'],
        ['Atur bingkai', 'Tetapkan ukuran hasil 800 × 800 piksel. Periksa pratinjau dan geser bingkai jika ada produk yang terpotong.'],
        ['Periksa ukuran berkas', 'Untuk batas di bawah 200 KB per foto, pilih JPG dan tetapkan batas ukuran. Periksa hasil sebelum mengunduh ZIP.'],
      ],
      faq: [
        ['Apakah semua foto persegi akan berukuran sama?', 'Rasio 1:1 membuat foto berbentuk persegi. Agar ukurannya sama, tetapkan lebar dan tinggi dalam piksel.'],
        ['Bagaimana jika berkas melebihi batas?', 'Alat ini mempertahankan dimensi yang dipilih dan menandai berkas tersebut. Perkecil dimensi atau naikkan batas jika situs tujuan mengizinkannya.'],
        ['Bagaimana cara kerja bingkai otomatis?', 'Peramban mencari area dengan banyak detail tepi di perangkat Anda. Jika latar yang ramai menggeser bingkai, sesuaikan posisinya di pratinjau.'],
      ],
    },
    circle: {
      name: 'Potong Gambar Jadi Lingkaran',
      description: 'Potong foto menjadi lingkaran dengan sudut transparan dalam format PNG atau simpan foto profil persegi.',
      example: ['Menyelaraskan potret tim', 'Sejajarkan mata dan sisakan sedikit ruang di atas kepala. Untuk tampilan 256 piksel, PNG 512 × 512 memberikan resolusi dua kali lipat.'],
      tutorial: 'Cara membuat foto profil bulat',
      steps: [
        ['Pilih foto', 'Gunakan foto dengan ruang di sekitar wajah agar mudah digeser.'],
        ['Atur posisi', 'Geser dan perbesar atau perkecil foto agar rambut dan dagu masuk ke lingkaran. Tambahkan garis tepi tipis jika perlu.'],
        ['Simpan gambar', 'Pilih 128, 256, 512, atau 1024 piksel. Gunakan PNG transparan untuk presentasi atau foto persegi untuk aplikasi yang menyembunyikan sudut.'],
      ],
      faq: [
        ['Mengapa berkas yang diunduh masih persegi?', 'PNG menyimpan kisi piksel berbentuk persegi panjang. Dengan latar transparan, keempat sudut tidak terlihat. Letakkan gambar di atas latar berwarna untuk memeriksanya.'],
        ['Kapan sebaiknya menyimpan foto persegi?', 'Jika aplikasi sudah menampilkan foto dalam lingkaran. Pastikan seluruh wajah ada di dalam lingkaran pratinjau agar tidak terpotong.'],
      ],
    },
  },
}

export function withCropGuides(lang: string, base: Translations): Translations {
  const locale = Object.prototype.hasOwnProperty.call(guides, lang) ? guides[lang] : guides.en
  const toolMenu = { ...base.nav.toolMenu }
  const toolsData = { ...base.toolsData }
  const items = { ...base.faqs.items }
  const toolSections = { ...base.faqs.toolSections }
  for (const [slug, guide] of [['batch-crop-images', locale.batch], ['circle-crop-image', locale.circle]] as const) {
    const { name, description, example, tutorial, steps, faq } = guide
    toolMenu[slug] = name
    toolsData[slug] = { name, description, breadcrumbName: name }
    items[slug] = faq.map(([q, a]) => ({ q, a }))
    toolSections[slug] = {
      introTitle: example[0],
      desc: example[1],
      howToTitle: tutorial,
      howToStepNames: steps.map(([title]) => title),
      howTo: steps.map(([, text]) => text),
      ...(guide.blocks && { blocks: guide.blocks }),
      ...(guide.tables && { tables: guide.tables }),
    }
  }
  return {
    ...base,
    nav: { ...base.nav, toolMenu },
    toolsData,
    faqs: { ...base.faqs, items, toolSections },
  }
}
