import type { LangCode } from './index'

const labels: Record<LangCode, [string,string,string,string,string,string,string,string,string,string,string,string]> = {
  en: ['Single image', 'Batch crop', 'Circle crop', 'Crop by pixels', 'Add area', 'Download selected', 'Download all areas', 'Drag to move. Drag a corner to resize.', 'Area', 'Choose one image here. To crop multiple files, use Batch Crop.', 'Output', 'Choose a photo to start.'],
  'zh-CN': ['单图裁剪','批量裁剪','圆形裁剪','按像素裁剪','添加区域','下载所选区域','下载全部区域','拖动选框移动，拖动角点调整大小。','区域','这里一次只能选一张图。多张图片请使用批量裁剪。','输出尺寸','选择一张图片开始裁剪。'],
  'zh-TW': ['單圖裁切','批次裁切','圓形裁切','按像素裁切','新增區域','下載所選區域','下載全部區域','拖曳選框移動，拖曳角點調整大小。','區域','這裡一次只能選一張圖。多張圖片請用批次裁切。','輸出尺寸','選擇一張圖片開始裁切。'],
  ja: ['1枚ずつ','一括トリミング','丸く切り抜く','ピクセル指定','範囲を追加','選択範囲を保存','全範囲を保存','枠をドラッグして移動し、角でサイズを調整します。','範囲','ここでは画像を1枚選択してください。複数枚には一括トリミングをご利用ください。','出力サイズ','画像を選択してください。'],
  ko: ['한 장 자르기','일괄 자르기','원형 자르기','픽셀 단위로 자르기','영역 추가','선택 영역 저장','모든 영역 저장','프레임을 끌어 이동하고 모서리로 크기를 조절하세요.','영역','여기서는 이미지 한 장을 선택하세요. 여러 장은 일괄 자르기를 이용하세요.','출력 크기','시작하려면 사진을 선택하세요.'],
  es: ['Una imagen','Recorte en lote','Recorte circular','Recortar por píxeles','Añadir área','Descargar selección','Descargar todas las áreas','Arrastra el marco para moverlo y las esquinas para ajustar el tamaño.','Área','Elige una imagen. Para varias fotos usa el recorte en lote.','Salida','Selecciona una foto para empezar.'],
  pt: ['Uma imagem','Corte em lote','Corte circular','Recortar por pixels','Adicionar área','Baixar seleção','Baixar todas as áreas','Arraste o quadro para mover e os cantos para redimensionar.','Área','Escolha uma imagem. Para várias fotos, use o corte em lote.','Saída','Selecione uma foto para começar.'],
  fr: ['Une image','Recadrage par lot','Recadrage rond','Recadrer au pixel près','Ajouter une zone','Télécharger la sélection','Télécharger toutes les zones','Déplacez le cadre ou faites glisser un coin pour ajuster sa taille.','Zone','Choisissez une photo. Pour plusieurs images, utilisez le recadrage par lot.','Sortie','Choisissez une photo pour commencer.'],
  ru: ['Одно фото','Пакетная обрезка','Обрезка по кругу','Обрезка в пикселях','Добавить область','Скачать выделение','Скачать все области','Перетащите рамку для перемещения или угол для изменения размера.','Область','Выберите одно фото. Для нескольких фото используйте пакетную обрезку.','Размер на выходе','Выберите фото для начала.'],
  hi: ['एक फ़ोटो','बैच क्रॉप','गोल क्रॉप','पिक्सेल में क्रॉप करें','क्षेत्र जोड़ें','चुना क्षेत्र डाउनलोड करें','सभी क्षेत्र डाउनलोड करें','फ़्रेम को खींचकर खिसकाएँ और कोने से आकार बदलें।','क्षेत्र','एक फ़ोटो चुनें। कई फ़ोटो के लिए बैच क्रॉप का उपयोग करें।','आउटपुट','शुरू करने के लिए फ़ोटो चुनें।'],
  id: ['Satu foto','Potong sekaligus','Potong lingkaran','Potong dalam piksel','Tambah area','Unduh pilihan','Unduh semua area','Seret bingkai untuk memindahkan dan sudut untuk mengubah ukuran.','Area','Pilih satu foto. Untuk beberapa foto, gunakan potong sekaligus.','Hasil','Pilih foto untuk memulai.'],
}
export function cropControls(lang: LangCode) {
  const [single,batch,circle,pixels,add,selected,all,drag,area,many,output,start] = labels[lang] ?? labels.en
  return {single,batch,circle,pixels,add,selected,all,drag,area,many,output,start}
}
