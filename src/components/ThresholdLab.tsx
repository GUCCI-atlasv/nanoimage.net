'use client'
import { useRef, useState } from 'react'
import type { LangCode } from '@/src/i18n'
import { tone, thresholdRange } from '@/src/lib/threshold'
import samples from '@/src/lib/threshold-data.json'
import './threshold-lab.css'

type Copy = {
  title: string; method: string; dots: string; paper: string; test: string
  pick: string; ink: string; blank: string; range: string; fail: string; apply: string; opaque: string
}
const words: Record<LangCode, Copy> = {
  'zh-CN': {
    title: '一张简历，七个圆点。阈值调到多少才看得清？',
    method: '对比同一张 400 × 260 照片的局部。每个圆点取 5 × 5 像素，至少 3 个变黑就算保留。另取一块 40 × 40 的空白纸面，统计误变黑的像素。160 在这三档里表现最好，换张照片要重新测。',
    dots: '保留圆点', paper: '纸面黑点', test: '用原图试这一档', pick: '在原图上依次点一下最浅的笔画和最暗的空白纸面。结果只对这两个点有效。',
    ink: '笔画', blank: '纸面', range: '可用阈值', fail: '当前滑块没有能分开这两点的阈值。试试灰度模式，或避开阴影重拍。', apply: '应用', opaque: '请选取不透明的像素。',
  },
  'zh-TW': {
    title: '同一張履歷，哪個閾值能保住七個圓點？', method: '比較同一張 400 × 260 照片的局部。每個圓點取 5 × 5 像素，至少 3 個變黑就算保留。另取 40 × 40 空白紙面計算黑點。這三檔以 160 最適合這張照片。',
    dots: '保留圓點', paper: '紙面黑點', test: '用原圖試試', pick: '在原圖依序點選最淡的筆畫和最暗的空白紙面。結果只適用於這兩點。', ink: '筆畫', blank: '紙面', range: '可用閾值', fail: '沒有能分開這兩點的閾值。請用灰階或避開陰影重拍。', apply: '套用', opaque: '請選不透明的像素。',
  },
  en: {
    title: 'Which threshold keeps all seven bullets on this résumé?',
    method: 'Three crops from one 400 × 260 photo. A bullet counts if at least 3 pixels in its 5 × 5 box turn black. We also count black pixels on a blank 40 × 40 patch of paper. Of these three settings, 160 works best for this shot.',
    dots: 'Bullets kept', paper: 'Black pixels on paper', test: 'Try on the full photo', pick: 'Tap the faintest ink, then the darkest blank paper on the original. This range applies only to those two pixels.', ink: 'Ink', blank: 'Paper', range: 'Threshold range', fail: 'No slider setting separates these pixels. Try grayscale or retake the photo in even light.', apply: 'Apply', opaque: 'Choose an opaque pixel.',
  },
  ja: {
    title: '履歴書の黒丸を7つ残せるしきい値は？', method: '同じ400 × 260の写真の一部です。各丸の5 × 5画素のうち3画素以上が黒なら残ったと判定し、白紙の40 × 40画素内の黒点も数えました。この写真では3段階のうち160が最適です。',
    dots: '残った丸', paper: '白紙の黒画素', test: '元の写真で試す', pick: '薄い文字、次に暗い余白をタップします。範囲は選んだ2点にのみ有効です。', ink: '文字', blank: '余白', range: 'しきい値の範囲', fail: 'この2点は分離できません。グレースケールを使うか、影を避けて撮り直してください。', apply: '適用', opaque: '不透明な画素を選んでください。',
  },
  ko: {
    title: '이력서의 점 7개가 모두 보이는 임곗값은?', method: '같은 400 × 260 사진의 일부입니다. 각 점의 5 × 5 영역에서 검은 픽셀이 3개 이상이면 유지된 것으로 보고, 빈 종이 40 × 40 영역의 검은 픽셀도 셌습니다. 이 사진에서는 세 값 중 160이 가장 적합합니다.',
    dots: '남은 점', paper: '종이의 검은 픽셀', test: '원본으로 시도', pick: '가장 흐린 글자와 가장 어두운 여백을 차례로 누르세요. 결과는 이 두 점에만 적용됩니다.', ink: '글자', blank: '종이', range: '임곗값 범위', fail: '두 점을 구분할 수 없습니다. 회색조를 쓰거나 그림자를 피해서 다시 찍으세요.', apply: '적용', opaque: '불투명한 픽셀을 선택하세요.',
  },
  fr: {
    title: 'Quel seuil préserve les sept puces de ce CV ?', method: 'Trois détails de la même photo de 400 × 260 pixels. Une puce compte si 3 pixels au moins sur 5 × 5 deviennent noirs. On mesure aussi le noir dans un carré de papier vierge de 40 × 40 pixels. Ici, 160 donne le meilleur des trois résultats.',
    dots: 'Puces conservées', paper: 'Pixels noirs sur le papier', test: 'Essayer sur la photo', pick: 'Touchez un trait pâle puis une zone de papier sombre et vierge. Seuls ces deux points sont évalués.', ink: 'Encre', blank: 'Papier', range: 'Seuils possibles', fail: 'Impossible de séparer ces points. Essayez les niveaux de gris ou une lumière uniforme.', apply: 'Appliquer', opaque: 'Choisissez un pixel opaque.',
  },
  es: {
    title: '¿Qué umbral conserva las siete viñetas del currículum?', method: 'Tres recortes de la misma foto de 400 × 260. Contamos cada viñeta si hay al menos 3 píxeles negros en su cuadro de 5 × 5. También contamos los píxeles negros en 40 × 40 de papel en blanco. Aquí, 160 da el mejor resultado de los tres.',
    dots: 'Viñetas visibles', paper: 'Píxeles negros en el papel', test: 'Probar con la foto', pick: 'Toca un trazo claro y luego la parte más oscura del papel en blanco. El intervalo solo vale para estos dos puntos.', ink: 'Tinta', blank: 'Papel', range: 'Umbrales posibles', fail: 'No se pueden separar esos puntos. Prueba la escala de grises o repite la foto sin sombras.', apply: 'Aplicar', opaque: 'Elige un píxel opaco.',
  },
  pt: {
    title: 'Qual limiar preserva os sete marcadores deste currículo?', method: 'Três recortes da mesma foto de 400 × 260. Contamos cada marcador com pelo menos 3 pixels pretos na área de 5 × 5 e os pixels pretos em 40 × 40 de papel em branco. Nesta foto, 160 funciona melhor entre os três valores.',
    dots: 'Marcadores visíveis', paper: 'Pixels pretos no papel', test: 'Testar na foto', pick: 'Toque no traço mais claro e na parte mais escura do papel em branco. O intervalo vale apenas para os dois pontos.', ink: 'Tinta', blank: 'Papel', range: 'Limiares possíveis', fail: 'Nenhum valor separa os pontos. Use tons de cinza ou fotografe sem sombras.', apply: 'Aplicar', opaque: 'Escolha um pixel opaco.',
  },
  ru: {
    title: 'При каком пороге сохранятся все семь маркеров в резюме?', method: 'Три фрагмента одного снимка 400 × 260. Засчитываем маркер, если в квадрате 5 × 5 есть хотя бы 3 чёрных пикселя. Отдельно считаем чёрные пиксели на чистом участке бумаги 40 × 40. Для этого снимка лучшее из трёх значений — 160.',
    dots: 'Маркеры', paper: 'Чёрные пиксели на бумаге', test: 'Проверить на фото', pick: 'Нажмите на бледный штрих, затем на самый тёмный участок чистой бумаги. Расчёт только для этих двух точек.', ink: 'Текст', blank: 'Бумага', range: 'Диапазон порога', fail: 'Точки не разделить. Попробуйте оттенки серого или переснимите без тени.', apply: 'Применить', opaque: 'Выберите непрозрачный пиксель.',
  },
  hi: {
    title: 'किस सीमा पर बायोडाटा के सातों बिंदु दिखते हैं?', method: 'एक ही 400 × 260 फोटो के तीन हिस्सों की तुलना करें। हर बिंदु के 5 × 5 क्षेत्र में कम से कम 3 काले पिक्सेल होने पर उसे गिना गया। खाली कागज़ के 40 × 40 क्षेत्र में भी काले पिक्सेल गिने गए। इन तीन मानों में 160 इस फोटो के लिए सबसे अच्छा है।',
    dots: 'बचे बिंदु', paper: 'कागज़ पर काले पिक्सेल', test: 'पूरी फोटो पर आज़माएँ', pick: 'पहले हल्की स्याही पर और फिर खाली कागज़ की सबसे गहरी छाया पर टैप करें। नतीजा सिर्फ़ इन दो बिंदुओं के लिए है।', ink: 'स्याही', blank: 'कागज़', range: 'सीमा', fail: 'इन बिंदुओं को अलग करना संभव नहीं है। ग्रेस्केल आज़माएँ या बिना छाया के फोटो लें।', apply: 'लागू करें', opaque: 'अपारदर्शी पिक्सेल चुनें।',
  },
  id: {
    title: 'Ambang mana yang menjaga tujuh titik di CV ini?', method: 'Tiga cuplikan dari foto 400 × 260 yang sama. Titik dihitung jika minimal 3 piksel dalam kotak 5 × 5 menjadi hitam. Kami juga menghitung piksel hitam pada kertas kosong 40 × 40. Dari tiga nilai ini, 160 paling cocok untuk foto ini.',
    dots: 'Titik tersisa', paper: 'Piksel hitam pada kertas', test: 'Coba pada foto utuh', pick: 'Ketuk tinta paling samar lalu bagian tergelap kertas kosong. Rentang hanya berlaku untuk dua titik ini.', ink: 'Tinta', blank: 'Kertas', range: 'Rentang ambang', fail: 'Kedua titik tidak dapat dipisahkan. Coba skala abu-abu atau foto ulang tanpa bayangan.', apply: 'Terapkan', opaque: 'Pilih piksel buram.',
  },
}

type Point = { x: number; y: number; value: number }
type Props = { lang: LangCode; onApply: (threshold: number) => void }
export function ToneProbe({ src, lang, onApply }: Props & {src: string}) {
  const w = words[lang]
  const ref = useRef<HTMLImageElement>(null)
  const [active, setActive] = useState(0)
  const [points, setPoints] = useState<(Point | null)[]>([null,null])
  const [invalid, setInvalid] = useState(false)
  const [ink,paper] = points
  const range = ink && paper && thresholdRange(ink.value, paper.value)
  function read(x: number, y: number) {
    const img = ref.current
    if (!img?.naturalWidth) return
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const u = Math.max(0, Math.min(img.naturalWidth - 1, Math.floor(x * img.naturalWidth)))
    const v = Math.max(0, Math.min(img.naturalHeight - 1, Math.floor(y * img.naturalHeight)))
    ctx.drawImage(img,u,v,1,1,0,0,1,1)
    const [r,g,b,a] = ctx.getImageData(0,0,1,1).data
    setInvalid(a !== 255)
    if (a !== 255) return
    setPoints(prev => prev.map((p,index)=> index === active ? { x:(u+.5)/img.naturalWidth, y:(v+.5)/img.naturalHeight, value:tone(r,g,b) } : p))
    setActive(1-active)
  }
  return <section className="tone-probe">
    <p>{w.pick}</p>
    <div className="tone-targets">
      {[w.ink,w.blank].map((name,i)=><button key={name} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}>{i+1} · {name} {points[i]?.value ?? '—'}</button>)}
    </div>
    <div className="tone-photo">
      <img ref={ref} src={src} alt={w.pick} draggable={false} onClick={event=>{
        const rect = event.currentTarget.getBoundingClientRect()
        read((event.clientX-rect.left)/rect.width, (event.clientY-rect.top)/rect.height)
      }} />
      {points.map((point,i)=>point && <b key={i} style={{left:point.x*100+'%',top:point.y*100+'%'}}>{i+1}</b>)}
    </div>
    <div role="status">
      {invalid ? w.opaque : range ? <>{w.range} <strong>{range.low}–{range.high}</strong> <button type="button" onClick={()=>onApply(range.middle)}>{w.apply} {range.middle}</button></> : ink && paper ? w.fail : null}
    </div>
  </section>
}

export function ThresholdLab({ lang, thresholdLabel, onTry }: {lang: LangCode; thresholdLabel:string; onTry:(threshold:number)=>void}) {
  const w = words[lang]
  return <section className="threshold-lab">
    <h2>{w.title}</h2>
    <p>{w.method}</p>
    <div className="threshold-grid">
      <figure>
        <div className="threshold-source">
          <img src="/assets/threshold/desk.png" alt={w.title} width="400" height="260" loading="lazy" />
          <svg viewBox="0 0 400 260" aria-hidden="true" fill="none">
            <rect x="44" y="94" width="136" height="136" stroke="#7047df" strokeDasharray="4 3" />
            {samples.dots.map(([x,y])=><rect key={x} x={x-2} y={y-2} width="5" height="5" stroke="#6324ce" />)}
            <rect x="125" y="131" width="40" height="40" stroke="#13765f" strokeWidth="2" />
          </svg>
        </div>
        <figcaption>{w.dots} · 7 × (5 × 5)<br/>{w.paper} · 40 × 40</figcaption>
      </figure>
      {samples.rows.map(row=><figure key={row.threshold}>
        <strong>{thresholdLabel} {row.threshold}</strong>
        <img src={'/assets/threshold/'+row.threshold+'.png'} alt={thresholdLabel+' '+row.threshold} width="136" height="136" loading="lazy" />
        <figcaption>{w.dots} <b>{row.visible}/7</b><br/>{w.paper} <b>{row.paper.toLocaleString('en-US')}/1,600</b></figcaption>
        <button type="button" onClick={()=>onTry(row.threshold)}>{w.test} · {row.threshold}</button>
      </figure>)}
    </div>
  </section>
}
