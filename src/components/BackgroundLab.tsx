'use client'
import { useEffect, useRef, useState } from 'react'
import { countFadedPixels, maskBackdrop } from '@/src/lib/backdrop-edge'
import type { LangCode } from '@/src/i18n'
import { trackToolPresetClick } from '@/src/lib/analytics'
import './background-lab.css'

type Words = {
  title: string; method: string; portrait: string; product: string; useEdge: string; edge: string
  try: string; selected: string; detail: string; probe: string; failed: string; face: string; shoe: string
}

const copy: Record<LangCode, Words> = {
  'zh-CN': {
    title: '换成白底时，哪些像素最容易被误删？',
    method: '下面两张原图都是 400 × 260 像素。浏览器从左右两侧各取 3 个颜色样本，只替换与边框相连的近色区域。切换容差，比较同一处放大图。比例表示进入选区的像素，不代表抠图准确率。',
    portrait: '人像 · 留意耳后和脸颊', product: '红鞋配红底 · 看鞋尖的针织纹理',
    useEdge: '改用边缘取色', edge: '已使用边缘取色。可点选残留底色来补充取样，误选时点重置。',
    probe: '黄框内不透明度低于 50% 的像素', try: '将原图和当前容差带入编辑器', selected: '选中', detail: '局部放大', failed: '加载失败，请重试。',
    face: '3% 时肩旁还有紫色。7% 时背景大致清掉，脸上的蓝光仍保留，那是落在皮肤上的光。从 7% 调至 16%，选区从全图的约 60% 扩大到 68%，连脸颊也一起擦掉。脸颊黄框里，约 95% 的像素失去了一半以上的不透明度。退回 7%，再换蓝底核对耳朵轮廓。',
    shoe: '7% 时鞋底下仍有红色阴影。升到 13%，选区从全图的约 72% 增至 76%，鞋尖黄框内约 42% 的针织纹理像素已变得半透明或消失。遇到这种情况，先降低容差。若能重拍，换成灰色背景，把鞋移离背景布。',
  },
  en: {
    title: 'Which pixels disappear when the background turns white?',
    method: 'Each 400 × 260 photo uses three color samples on each side. Only similar colors connected to the border are selected. Switch tolerances to compare the same crop. The percentage measures selected pixels, not accuracy.',
    portrait: 'Portrait · check the cheek and ear', product: 'Red on red · inspect the knit at the toe',
    useEdge: 'Use edge sampling', edge: 'Edge sampling is active. Tap a leftover patch to add a sample. Reset clears extra picks.',
    probe: 'Pixels below 50% opacity in the yellow box', try: 'Open this photo with these settings', selected: 'Selected', detail: 'Detail', failed: 'Could not load the sample. Try again.',
    face: 'At 3%, purple remains beside the shoulder. At 7%, the blue light on the face stays because it falls on the skin. Raising tolerance from 7% to 16% expands the selection from about 60% to 68% of the photo and erases part of the cheek. About 95% of pixels inside the cheek box fall below half opacity. Return to 7% and check the ear against blue.',
    shoe: 'At 7%, a red shadow remains under the sole. At 13%, the selection grows from about 72% to 76% of the photo. About 42% of pixels inside the toe box drop below half opacity, whitening the knit. Lower the tolerance. If you can reshoot, use a gray backdrop and move the shoe away from it.',
  },
  'zh-TW': {
    title: '換白底時，哪些像素容易被誤刪？', method: '每張原圖 400 × 260 像素。左右各取三個色樣，只替換連到邊框的近色區域。百分比代表選取範圍，並非準確率。',
    portrait: '人像 · 注意臉頰與耳朵', product: '紅鞋配紅底 · 注意鞋尖織紋', useEdge: '使用邊緣取色', edge: '已啟用邊緣取色。點殘留底色可補充取樣，按重設清除。',
    probe: '黃框內不透明度低於 50% 的像素', try: '套用此圖與設定', selected: '已選取', detail: '局部放大', failed: '載入失敗，請重試。',
    face: '3% 時肩旁仍有紫色。7% 能保留皮膚上的藍光。16% 會擦掉部分臉頰。退回 7% 並用藍底檢查耳朵輪廓。',
    shoe: '7% 時鞋底有紅色陰影。升到 13% 後，鞋尖織紋也開始變白。請降低容差，或用灰底重拍。',
  },
  es: {
    title: '¿Qué se pierde al poner un fondo blanco?', method: 'Cada foto mide 400 × 260 píxeles. Se toman tres muestras de color a cada lado y se seleccionan tonos similares conectados al borde. El porcentaje indica el área seleccionada, no la precisión.',
    portrait: 'Retrato · mejilla y oreja', product: 'Rojo sobre rojo · la puntera', useEdge: 'Muestrear los bordes', edge: 'Muestreo de bordes activo. Toca el fondo restante para añadir una muestra. Restablece para borrarlas.',
    probe: 'Píxeles con menos del 50% de opacidad en el recuadro amarillo', try: 'Abrir la foto con estos ajustes', selected: 'Selección', detail: 'Detalle', failed: 'Error al cargar. Inténtalo de nuevo.',
    face: 'Al 3% queda una franja violeta junto al hombro. Al 7% se limpia el fondo, pero sigue el reflejo azul sobre la piel. Al subir la tolerancia del 7% al 16%, la selección pasa de aproximadamente el 60% al 68% de la foto. En el recuadro amarillo de la mejilla, cerca del 95% de los píxeles quedan por debajo del 50% de opacidad. Vuelve al 7% y comprueba la oreja sobre azul.',
    shoe: 'Al 7% aún se ve una sombra roja bajo la suela. Al subir al 13%, la selección pasa de aproximadamente el 72% al 76% de la foto. En el recuadro amarillo de la puntera, cerca del 42% de los píxeles quedan por debajo del 50% de opacidad y el tejido se ve blanquecino. Baja la tolerancia o repite la foto con la zapatilla separada de un fondo gris.',
  },
  fr: {
    title: 'Quels détails disparaissent sur fond blanc ?', method: 'Sur chaque photo de 400 × 260 pixels, trois couleurs sont prélevées de chaque côté. Seuls les tons proches reliés au bord sont sélectionnés. Le pourcentage indique la surface sélectionnée, pas la précision.',
    portrait: 'Portrait · joue et oreille', product: 'Rouge sur rouge · le bout de la chaussure', useEdge: 'Échantillonner les bords', edge: 'Échantillonnage actif. Touchez le fond restant pour ajouter un point. Réinitialisez pour effacer les points.',
    probe: 'Pixels sous 50 % d’opacité dans le cadre jaune', try: 'Ouvrir la photo avec ces réglages', selected: 'Sélection', detail: 'Détail', failed: 'Échec du chargement. Réessayez.',
    face: 'À 3 %, il reste du violet près de l’épaule. À 7 %, le reflet bleu sur la peau est préservé. À 16 %, une partie de la joue disparaît. Revenez à 7 % et vérifiez l’oreille sur fond bleu.',
    shoe: 'À 7 %, une ombre rouge subsiste sous la semelle. À 13 %, le tissu sur le bout blanchit. Réduisez la tolérance ou reprenez la photo sur fond gris.',
  },
  ja: {
    title: '白背景にするとどこが消える？', method: '400 × 260 ピクセルの原画像の左右各 3 か所から色を取り、外周につながる近い色を選択します。割合は選択された面積で、精度ではありません。',
    portrait: '人物写真 · 頬と耳', product: '赤い背景と赤い靴 · つま先', useEdge: '端の色を使う', edge: '端の色で選択中。背景の残りを押すと色を追加できます。リセットで解除します。',
    probe: '黄色い枠内で不透明度が 50% 未満の画素', try: 'この写真と設定で試す', selected: '選択範囲', detail: '拡大', failed: '読み込めません。もう一度お試しください。',
    face: '許容値3%では肩の横に紫が残ります。7%で背景はほぼ消えますが、肌に当たった青い光は残ります。7%から16%に上げると選択範囲が写真全体の約60%から68%に広がり、頬の黄色い枠内では約95%の画素が不透明度50%未満になります。7%に戻し、青い背景で耳の形を確認してください。',
    shoe: '7%では靴底の下に赤い影が残ります。13%に上げると選択範囲は全体の約72%から76%に広がり、つま先の黄色い枠内では約42%の画素が不透明度50%未満になって編み目が白く抜けます。許容値を下げるか、靴を灰色の背景から少し離して撮り直します。',
  },
  ko: {
    title: '흰색 배경을 쓰면 어디까지 지워질까요?', method: '400 × 260 사진의 양쪽에서 각각 세 가지 색을 추출해 가장자리와 연결된 비슷한 색만 선택합니다. 비율은 선택한 면적을 나타내며 정확도와는 다릅니다.',
    portrait: '인물 · 볼과 귀', product: '빨간 배경의 빨간 신발 · 앞코', useEdge: '가장자리 색상 사용', edge: '가장자리 색상 사용 중. 남은 배경을 누르면 표본이 추가됩니다. 초기화하면 표본이 사라집니다.',
    probe: '노란 테두리 안의 불투명도 50% 미만 픽셀', try: '이 사진과 설정으로 열기', selected: '선택 영역', detail: '확대', failed: '다시 시도해 주세요.',
    face: '3%에서는 어깨 옆에 보라색이 남습니다. 7%에서는 피부의 푸른 반사가 유지됩니다. 16%에서는 볼까지 지워지니 7%로 돌아가 파란 배경에서 귀를 확인하세요.',
    shoe: '7%에서는 밑창에 붉은 그림자가 남고 13%에서는 앞코 직물까지 하얗게 변합니다. 허용치를 낮추거나 회색 배경에서 다시 찍어 보세요.',
  },
  pt: {
    title: 'Quais detalhes se perdem no fundo branco?', method: 'Usamos três amostras de cor de cada lado das fotos de 400 × 260 pixels. A seleção cobre tons próximos ligados à borda. O percentual mede a área selecionada, não a precisão.',
    portrait: 'Retrato · rosto e orelha', product: 'Vermelho sobre vermelho · bico do tênis', useEdge: 'Usar cores da borda', edge: 'Amostragem de borda ativa. Toque no fundo restante para adicionar uma amostra. Redefina para limpar.',
    probe: 'Pixels com opacidade abaixo de 50% no quadro amarelo', try: 'Abrir foto com estes ajustes', selected: 'Seleção', detail: 'Detalhe', failed: 'Falha ao carregar. Tente novamente.',
    face: 'Com 3% sobra roxo perto do ombro. Com 7% o reflexo azul da pele continua. Com 16% parte do rosto desaparece. Volte para 7% e confira a orelha com fundo azul.',
    shoe: 'Com 7% sobra uma sombra vermelha sob a sola. Com 13% a malha do bico começa a ficar branca. Reduza a tolerância ou fotografe com fundo cinza.',
  },
  ru: {
    title: 'Какие детали исчезают на белом фоне?', method: 'На каждом фото 400 × 260 берём по три образца цвета с двух сторон. Выбираются похожие цвета, связанные с краями. Процент показывает площадь выделения, а не точность.',
    portrait: 'Портрет · щека и ухо', product: 'Красное на красном · носок кроссовка', useEdge: 'Взять цвет с краёв', edge: 'Выбор по краям включён. Нажмите на остатки фона, чтобы добавить образец. Сброс удалит образцы.',
    probe: 'Пиксели с непрозрачностью ниже 50% в жёлтой рамке', try: 'Открыть фото с этими настройками', selected: 'Выделено', detail: 'Деталь', failed: 'Ошибка загрузки. Повторите попытку.',
    face: 'При 3% у плеча остаётся фиолетовая полоса. При 7% сохраняется синий отблеск на коже. При 16% исчезает часть щеки. Вернитесь к 7% и проверьте ухо на синем фоне.',
    shoe: 'При 7% под подошвой остаётся красная тень. При 13% белеет ткань на носке. Снизьте допуск или переснимите на сером фоне.',
  },
  hi: {
    title: 'सफ़ेद बैकग्राउंड में कौन से हिस्से मिटते हैं?', method: '400 × 260 की हर फ़ोटो के दोनों ओर तीन रंग लेकर किनारे से जुड़े मिलते रंग चुने जाते हैं। प्रतिशत चुने हुए क्षेत्र का है, सटीकता का नहीं।',
    portrait: 'चेहरा और कान', product: 'लाल पृष्ठभूमि पर लाल जूता', useEdge: 'किनारे से रंग लें', edge: 'किनारे से रंग चुने हैं। बची पृष्ठभूमि पर टैप करके रंग जोड़ें। रीसेट से हटाएँ।',
    probe: 'पीले बॉक्स में 50% से कम अपारदर्शिता वाले पिक्सेल', try: 'इन्हीं सेटिंग के साथ खोलें', selected: 'चुना क्षेत्र', detail: 'बड़ा दृश्य', failed: 'फिर से प्रयास करें।',
    face: '3% पर कंधे के पास बैंगनी रंग बचता है। 7% पर त्वचा की नीली चमक रहती है। 16% पर गाल भी मिटता है। 7% पर लौटकर नीले रंग में कान देखें।',
    shoe: '7% पर तले के नीचे लाल छाया रहती है। 13% पर जूते का कपड़ा सफ़ेद पड़ता है। सीमा घटाएँ या स्लेटी पृष्ठभूमि चुनें।',
  },
  id: {
    title: 'Bagian mana yang hilang saat latar menjadi putih?', method: 'Tiga sampel warna diambil dari tiap sisi foto 400 × 260. Hanya warna serupa yang terhubung ke tepi yang dipilih. Persentase menunjukkan luas pilihan, bukan akurasi.',
    portrait: 'Potret · pipi dan telinga', product: 'Sepatu merah di latar merah', useEdge: 'Ambil warna tepi', edge: 'Sampel tepi aktif. Ketuk sisa latar untuk menambah sampel. Atur ulang untuk menghapusnya.',
    probe: 'Piksel dengan opasitas di bawah 50% dalam kotak kuning', try: 'Buka foto dengan pengaturan ini', selected: 'Terpilih', detail: 'Detail', failed: 'Gagal memuat. Coba lagi.',
    face: 'Pada 3% masih ada ungu di dekat bahu. Pada 7% pantulan biru pada kulit tetap ada. Pada 16% sebagian pipi hilang. Kembali ke 7% dan cek telinga dengan latar biru.',
    shoe: 'Pada 7% bayangan merah di bawah sol masih ada. Pada 13% kain di ujung sepatu mulai memutih. Kurangi toleransi atau foto ulang dengan latar abu-abu.',
  },
}
export const backgroundWords = copy

const scenes = [
  { slug: 'portrait', src: '/assets/showcase/v2/change-background/headshot-before.webp', x: 126, y: 74, probeX: 185, probeY: 90, high: 16 },
  { slug: 'product', src: '/assets/showcase/v2/change-color/sneaker-before.webp', x: 73, y: 166, probeX: 108, probeY: 189, high: 13 },
] as const

type Props = { lang: LangCode; original: string; preview: string; tolerance: string; onTry: (src: string, tolerance: number) => Promise<boolean> }

function EdgeExample({ scene, lang, original, preview, tolerance, onTry }: Props & { scene: typeof scenes[number] }) {
  const text = copy[lang]
  const before = useRef<HTMLImageElement>(null)
  const result = useRef<HTMLCanvasElement>(null)
  const detail = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)
  const [level, setLevel] = useState(7)
  const [stats, setStats] = useState<{ area: string; faded: number } | null>(null)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const photo = before.current
    const after = result.current?.getContext('2d')
    const crop = detail.current?.getContext('2d')
    if (!photo?.naturalWidth || !after || !crop) return
    after.drawImage(photo, 0, 0)
    const pixels = after.getImageData(0, 0, photo.naturalWidth, photo.naturalHeight)
    const count = maskBackdrop(pixels.data, pixels.width, pixels.height, level)
    // Count damage on the subject before the white backing makes every pixel opaque.
    const faded = countFadedPixels(pixels.data, pixels.width, scene.probeX, scene.probeY)
    after.putImageData(pixels, 0, 0)
    after.save()
    after.globalCompositeOperation = 'destination-over'
    after.fillStyle = '#fff'
    after.fillRect(0, 0, pixels.width, pixels.height)
    after.restore()
    crop.drawImage(after.canvas, scene.x, scene.y, 84, 55, 0, 0, 252, 165)
    // Mark the 20 × 20 source patch in the magnified view only.
    crop.strokeStyle = '#493b00'
    crop.lineWidth = 5
    const left = (scene.probeX - scene.x) * 3
    const top = (scene.probeY - scene.y) * 3
    crop.strokeRect(left, top, 60, 60)
    crop.strokeStyle = '#ffe65a'
    crop.lineWidth = 3
    crop.strokeRect(left, top, 60, 60)
    setStats({ area: (count / (pixels.width * pixels.height)).toLocaleString(lang, { style: 'percent', maximumFractionDigits: 1 }), faded })
  }, [level, lang, scene, ready])

  async function open() {
    setBusy(true)
    setFailed(false)
    try {
      if (!await onTry(scene.src, level)) return
      trackToolPresetClick('change-background', scene.slug + '-edge-' + level)
    } catch { setFailed(true) } finally { setBusy(false) }
  }

  return <article>
    <h3>{text[scene.slug]}</h3>
    <div className="edge-frames">
      <figure><img ref={before} src={scene.src} alt={text[scene.slug]} width={400} height={260} loading="lazy" onLoad={() => setReady(true)} onError={() => setFailed(true)} /><figcaption>{original}</figcaption></figure>
      <figure><canvas ref={result} width={400} height={260} aria-label={preview} /><figcaption>{preview}</figcaption></figure>
      <figure><canvas ref={detail} width={252} height={165} aria-label={text.detail} /><figcaption>{text.detail} ×3</figcaption></figure>
    </div>
    <div className="edge-levels">
      <strong>{tolerance}</strong>
      {[3, 7, scene.high].map(value => <button type="button" key={value} aria-pressed={level === value} onClick={() => setLevel(value)}>{value}%</button>)}
      <output>{text.selected} {stats?.area ?? '—'}</output>
    </div>
    <output className="edge-probe">{text.probe} <strong>{stats?.faded ?? '—'} / 400</strong></output>
    <p>{scene.slug === 'portrait' ? text.face : text.shoe}</p>
    <button className="secondary" type="button" disabled={busy} onClick={open}>{text.try} →</button>
    {failed && <p role="alert">{text.failed}</p>}
  </article>
}

export function BackgroundLab(props: Props) {
  const text = copy[props.lang]
  return <section className="edge-lab" aria-labelledby="edge-lab-title">
    <h2 id="edge-lab-title">{text.title}</h2>
    <p>{text.method}</p>
    <div className="edge-examples">{scenes.map(scene => <EdgeExample key={scene.slug} scene={scene} {...props}/>)}</div>
  </section>
}
