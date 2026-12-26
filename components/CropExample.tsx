'use client'

import { useState } from 'react'
import type { LangCode } from '@/src/i18n'
import styles from './CropExample.module.css'

export const CROP_EXAMPLE_URL = '/assets/showcase/v2/black-and-white-image/lake-color.webp'
const photo = { width: 400, height: 260 }

type Rect = { x: number; y: number; width: number; height: number }
const examples = [
  { ratio: '16:9', rect: { x: 8, y: 29, width: 384, height: 216 } },
  { ratio: '1:1', rect: { x: 104, y: 40, width: 220, height: 220 } },
  { ratio: '9:16', rect: { x: 136, y: 20, width: 135, height: 240 } },
]

type Copy = {
  title: string
  alt: string
  original: string
  result: string
  kept: string
  help: string
  apply: string
  labels: [string, string, string]
  tips: [string, string, string]
}

const copy: Record<LangCode, Copy> = {
  en: {
    title: 'Three ways to crop the same photo',
    alt: 'A stream between pine trees and mountains at sunset',
    original: 'Original', result: 'Cropped', kept: 'Pixels kept',
    help: 'Measure X from the left and Y from the top in pixels. W and H give the width and height of the crop before resizing.',
    apply: 'Try in the editor',
    labels: ['Cover photo', 'Square post', 'Story'],
    tips: [
      'Trim 29 px of sky and 15 px of water. Taking just 8 px off each side keeps both mountain ridges in view.',
      'Start 104 px from the left and 40 px from the top. This shifts the square right of center and keeps the rock at the bottom.',
      'Keep the middle 135 px of the valley, starting at X = 136. The reflection leads the eye up the stream toward the sunset.',
    ],
  },
  'zh-CN': {
    title: '同一张照片，三种裁剪方法',
    alt: '夕阳下，溪流穿过松林和山谷',
    original: '原图', result: '裁剪后', kept: '保留像素占比',
    help: '以原图左上角为起点，X 向右、Y 向下，单位均为像素。W 和 H 分别是缩放前裁剪框的宽度和高度。',
    apply: '在编辑器中试用',
    labels: ['横版封面', '方形配图', '竖屏动态'],
    tips: [
      '上方裁掉 29 像素天空，下方裁掉 15 像素水面。左右各只裁掉 8 像素，两侧山脊都能保留。',
      '从左侧向右 104 像素、顶部向下 40 像素开始裁。方框稍微偏右，底部的石头也留在画面里。',
      '从 X = 136 开始，截取山谷中间 135 像素宽的区域。沿着溪水的倒影向上看，视线正好落在晚霞上。',
    ],
  },
  'zh-TW': {
    title: '同一張相片，三種裁切方式',
    alt: '夕陽下的溪流穿過松林和山谷',
    original: '原圖', result: '裁切後', kept: '保留像素比例',
    help: '從原圖左上角開始，X 往右、Y 往下，以像素為單位。W 和 H 是縮放前裁切框的寬度與高度。',
    apply: '在編輯器中試用',
    labels: ['橫式封面', '正方形貼文', '限時動態'],
    tips: [
      '上方裁掉 29 像素的天空，下方裁掉 15 像素的水面。左右各只裁掉 8 像素，能保留兩側山稜。',
      '從左側往右 104 像素、頂端往下 40 像素開始裁切。方框略偏右，底部的石頭也留在畫面中。',
      '從 X = 136 開始，擷取山谷中央寬 135 像素的區域。沿著溪水的倒影往上看，視線正好落在晚霞上。',
    ],
  },
  ja: {
    title: '同じ写真を3通りに切り抜く',
    alt: '夕暮れの山と松林の間を流れる小川',
    original: '元の写真', result: '切り抜き後', kept: '残る画素の割合',
    help: '元画像の左端から右に X、上端から下に Y ピクセル進んだ点が起点です。W と H はサイズ変更前の切り抜き枠の幅と高さです。',
    apply: 'エディターで試す',
    labels: ['カバー写真', '正方形の投稿', 'ストーリー'],
    tips: [
      '上の空を29 px、下の水面を15 px削ります。左右は各8 pxだけ切ると、両側の山の稜線が残ります。',
      '左から104 px、上から40 pxの位置から切り抜きます。正方形を少し右に寄せると、下の岩も枠に収まります。',
      'X = 136 から谷の中央を幅135 pxで切り抜きます。水面の反射に沿って視線が夕焼けへと向かいます。',
    ],
  },
  ko: {
    title: '같은 사진을 자르는 세 가지 방법',
    alt: '해 질 무렵 산과 소나무 숲 사이로 흐르는 개울',
    original: '원본', result: '자른 사진', kept: '남은 픽셀 비율',
    help: '원본 왼쪽에서 오른쪽으로 X픽셀, 위에서 아래로 Y픽셀 떨어진 지점이 시작점입니다. W와 H는 크기를 조절하기 전 자르기 영역의 너비와 높이입니다.',
    apply: '편집기에서 사용해 보기',
    labels: ['커버 사진', '정사각형 게시물', '스토리'],
    tips: [
      '위쪽 하늘은 29px, 아래쪽 수면은 15px 잘라 냅니다. 양옆은 8px씩만 잘라 양쪽 산등성이를 살립니다.',
      '왼쪽에서 104px, 위에서 40px 떨어진 곳에서 시작하세요. 정사각형을 오른쪽으로 조금 옮겨 아래쪽 바위까지 담습니다.',
      'X = 136에서 시작해 계곡 중앙을 너비 135px로 자릅니다. 물에 비친 빛을 따라 시선이 노을로 향합니다.',
    ],
  },
  fr: {
    title: 'Trois façons de recadrer une même photo',
    alt: 'Un ruisseau entre les pins et les montagnes au coucher du soleil',
    original: 'Original', result: 'Recadrage', kept: 'Pixels conservés',
    help: 'X se mesure depuis la gauche et Y depuis le haut, en pixels. W et H indiquent la largeur et la hauteur du cadre avant redimensionnement.',
    apply: 'Essayer dans l’éditeur',
    labels: ['Couverture', 'Publication carrée', 'Story'],
    tips: [
      'Retirez 29 px de ciel et 15 px d’eau. En ne coupant que 8 px de chaque côté, vous gardez les deux crêtes.',
      'Partez à 104 px du bord gauche et à 40 px du haut. Le carré, légèrement décalé à droite, inclut le rocher au premier plan.',
      'À partir de X = 136, gardez une bande de 135 px au centre de la vallée. Le reflet guide le regard vers le soleil couchant.',
    ],
  },
  es: {
    title: 'Tres formas de recortar una misma foto',
    alt: 'Un arroyo entre pinos y montañas al atardecer',
    original: 'Original', result: 'Recorte', kept: 'Píxeles conservados',
    help: 'Mide X desde la izquierda e Y desde arriba en píxeles. W y H indican el ancho y el alto del recorte antes de cambiar el tamaño.',
    apply: 'Probar en el editor',
    labels: ['Portada', 'Publicación cuadrada', 'Historia'],
    tips: [
      'Quita 29 px de cielo y 15 px de agua. Con solo 8 px menos a cada lado, se ven las dos crestas.',
      'Empieza a 104 px del borde izquierdo y a 40 px del superior. El cuadrado queda un poco a la derecha e incluye la roca de abajo.',
      'Desde X = 136, recorta una franja de 135 px de ancho en el centro del valle. El reflejo guía la mirada hacia el atardecer.',
    ],
  },
  pt: {
    title: 'Três formas de recortar a mesma foto',
    alt: 'Um riacho entre pinheiros e montanhas ao pôr do sol',
    original: 'Original', result: 'Recorte', kept: 'Pixels mantidos',
    help: 'Meça X a partir da esquerda e Y a partir do topo, em pixels. W e H indicam a largura e a altura do recorte antes de redimensionar.',
    apply: 'Testar no editor',
    labels: ['Foto de capa', 'Post quadrado', 'Story'],
    tips: [
      'Corte 29 px do céu e 15 px da água. Ao remover apenas 8 px de cada lado, você preserva os dois cumes.',
      'Comece a 104 px da esquerda e a 40 px do topo. O quadrado fica um pouco à direita e inclui a pedra na parte de baixo.',
      'A partir de X = 136, recorte uma faixa de 135 px de largura no centro do vale. O reflexo conduz o olhar até o pôr do sol.',
    ],
  },
  ru: {
    title: 'Три способа обрезать одно фото',
    alt: 'Ручей среди сосен и гор на закате',
    original: 'Оригинал', result: 'Результат', kept: 'Сохранено пикселей',
    help: 'X отсчитывается от левого края, Y — от верхнего, в пикселях. W и H задают ширину и высоту области обрезки до масштабирования.',
    apply: 'Попробовать в редакторе',
    labels: ['Обложка', 'Квадратный пост', 'История'],
    tips: [
      'Уберите 29 пикселей неба и 15 пикселей воды. Обрежьте всего по 8 пикселей с боков, чтобы сохранить оба горных хребта.',
      'Отступите 104 пикселя слева и 40 сверху. Квадрат сместится чуть вправо, и камень внизу останется в кадре.',
      'От X = 136 выделите полосу шириной 135 пикселей по центру долины. Отражение в ручье направляет взгляд к закату.',
    ],
  },
  hi: {
    title: 'एक ही फ़ोटो को क्रॉप करने के तीन तरीके',
    alt: 'सूर्यास्त के समय पहाड़ों और चीड़ के पेड़ों के बीच बहती धारा',
    original: 'मूल फ़ोटो', result: 'क्रॉप के बाद', kept: 'बचे हुए पिक्सेल',
    help: 'X को बाएँ किनारे से और Y को ऊपर से पिक्सेल में मापें। W और H से आकार बदलने से पहले क्रॉप की चौड़ाई और ऊँचाई पता चलती है।',
    apply: 'एडिटर में आज़माएँ',
    labels: ['कवर फ़ोटो', 'चौकोर पोस्ट', 'स्टोरी'],
    tips: [
      'ऊपर से 29 पिक्सेल आसमान और नीचे से 15 पिक्सेल पानी हटाएँ। दोनों ओर से सिर्फ़ 8 पिक्सेल हटाने पर पहाड़ों की दोनों चोटियाँ दिखती हैं।',
      'बाएँ से 104 और ऊपर से 40 पिक्सेल छोड़कर शुरू करें। चौकोर फ़्रेम थोड़ा दाईं ओर रहेगा और नीचे की चट्टान भी दिखेगी।',
      'X = 136 से शुरू करके घाटी के बीच की 135 पिक्सेल चौड़ी पट्टी रखें। पानी पर चमकती रोशनी नज़र को सूर्यास्त की ओर ले जाती है।',
    ],
  },
  id: {
    title: 'Tiga cara memotong foto yang sama',
    alt: 'Sungai kecil di antara pohon pinus dan pegunungan saat matahari terbenam',
    original: 'Foto asli', result: 'Hasil potongan', kept: 'Piksel tersisa',
    help: 'Ukur X dari kiri dan Y dari atas dalam piksel. W dan H menunjukkan lebar dan tinggi area potong sebelum ukurannya diubah.',
    apply: 'Coba di editor',
    labels: ['Foto sampul', 'Unggahan persegi', 'Cerita'],
    tips: [
      'Potong 29 piksel langit dan 15 piksel air. Pangkas hanya 8 piksel di tiap sisi agar kedua punggung gunung tetap terlihat.',
      'Mulai 104 piksel dari kiri dan 40 piksel dari atas. Bingkai persegi sedikit bergeser ke kanan sehingga batu di bawah tetap terlihat.',
      'Dari X = 136, ambil bagian tengah lembah selebar 135 piksel. Pantulan di sungai mengarahkan pandangan ke matahari terbenam.',
    ],
  },
}

function percent(value: number, total: number) {
  return (100 * value) / total + '%'
}

export default function CropExample({ lang, onApply }: { lang: LangCode; onApply: (rect: Rect) => void }) {
  const t = copy[lang]
  const [selected, setSelected] = useState(0)
  const { rect } = examples[selected]
  const { x, y, width, height } = rect
  const kept = (width * height) / (photo.width * photo.height)
  const keptLabel = new Intl.NumberFormat(lang, { style: 'percent', maximumFractionDigits: 1 }).format(kept)

  return (
    <section className={styles.example}>
      <div className={styles.guide}>
        <h2>{t.title}</h2>
        <div className={styles.choices}>
          {examples.map(({ ratio, rect: box }, index) => (
            <button
              key={ratio}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <span>{ratio}</span>
              <strong>{t.labels[index]}</strong>
              <small>{box.width} × {box.height}</small>
            </button>
          ))}
        </div>
      </div>
      <div className={styles.comparison}>
        <figure>
          <div className={styles.stage}>
            <img src={CROP_EXAMPLE_URL} width={photo.width} height={photo.height} alt={t.alt} />
            <span className={styles.frame} style={{
              left: percent(x, photo.width), top: percent(y, photo.height),
              width: percent(width, photo.width), height: percent(height, photo.height),
            }} />
          </div>
          <figcaption><strong>{t.original}</strong><span>{photo.width} × {photo.height} px</span></figcaption>
        </figure>
        <figure>
          <div className={styles.stage}>
            <div className={styles.crop} style={{
              aspectRatio: width + ' / ' + height,
              width: percent(Math.min(1, (width * photo.height) / (height * photo.width)), 1),
            }}>
              <img
                src={CROP_EXAMPLE_URL} width={photo.width} height={photo.height} alt=""
                style={{
                  left: percent(-x, width), top: percent(-y, height),
                  width: percent(photo.width, width), height: percent(photo.height, height),
                }}
              />
            </div>
          </div>
          <figcaption><strong>{t.result}</strong><span>{width} × {height} px</span></figcaption>
        </figure>
        <div className={styles.details} aria-live="polite" aria-atomic="true">
          <div className={styles.metrics}>
            <code>X {x} · Y {y} · W {width} · H {height}</code>
            <span>{t.kept} <strong>{keptLabel}</strong></span>
          </div>
          <p>{t.tips[selected]}</p>
        </div>
      </div>
      <div className={styles.actions}>
        <p>{t.help}</p>
        <button type="button" onClick={() => onApply({ ...rect })}>{t.apply}</button>
      </div>
    </section>
  )
}
