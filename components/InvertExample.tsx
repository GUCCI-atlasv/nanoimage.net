'use client'

import { useState } from 'react'
import type { LangCode } from '@/src/i18n'
import styles from './InvertExample.module.css'

export const INVERT_SAMPLE = '/assets/showcase/v2/black-and-white-image/lake-color.webp'

type Copy = {
  title: string
  original: string
  negative: string
  pick: string
  explain: string
  alpha: string
  load: string
}

const copy: Record<LangCode, Copy> = {
  en: {
    title: 'How do colors change in a photo negative?',
    original: 'Original', negative: 'Inverted',
    pick: 'Tap either photo or use the arrow keys to compare the same pixel.',
    explain: 'Subtract each red, green and blue value from 255. Pure blue turns yellow.',
    alpha: 'Inverting keeps the same opacity. Choose PNG to keep a transparent background.',
    load: 'Try this photo',
  },
  'zh-CN': {
    title: '照片反色后，颜色会怎样变化？',
    original: '原图', negative: '反色后',
    pick: '点按任意一张照片，或用方向键移动取色点，对比同一像素的颜色。',
    explain: '用 255 分别减去红、绿、蓝三个通道的数值。例如，纯蓝色反转后会变成黄色。',
    alpha: '反色不改变透明度。想保留透明背景，请选择 PNG 格式导出。',
    load: '用这张照片试试',
  },
  'zh-TW': {
    title: '照片反相後，顏色會怎麼變？',
    original: '原圖', negative: '反相後',
    pick: '點選任一張照片，或用方向鍵移動取色點，比較同一像素的顏色。',
    explain: '用 255 分別減去紅、綠、藍三個色版的數值。純藍色反相後會變成黃色。',
    alpha: '反相不會改變透明度。若要保留透明背景，請匯出為 PNG。',
    load: '用這張照片試試',
  },
  ja: {
    title: '写真の色を反転するとどうなる？',
    original: '元の写真', negative: '反転後',
    pick: 'どちらかの写真をタップするか、矢印キーで同じ位置の色を比較できます。',
    explain: '赤・緑・青の各値を 255 から引きます。例えば、純粋な青は黄色になります。',
    alpha: '透明度は変わりません。透明な背景を残すには PNG で保存してください。',
    load: 'この写真で試す',
  },
  ko: {
    title: '사진의 색을 반전하면 어떻게 될까요?',
    original: '원본', negative: '반전 후',
    pick: '사진을 누르거나 방향키를 사용해 같은 위치의 색을 비교하세요.',
    explain: '255에서 빨강, 초록, 파랑 값을 각각 뺍니다. 순수한 파란색은 노란색으로 바뀝니다.',
    alpha: '투명도는 그대로 유지됩니다. 투명한 배경은 PNG로 저장하세요.',
    load: '이 사진으로 해 보기',
  },
  fr: {
    title: 'Que deviennent les couleurs sur un négatif ?',
    original: 'Original', negative: 'Négatif',
    pick: 'Touchez une photo ou utilisez les flèches pour comparer un même pixel.',
    explain: 'Soustrayez chaque valeur rouge, verte et bleue de 255. Le bleu pur devient jaune.',
    alpha: 'L’opacité reste identique. Choisissez le PNG pour conserver un fond transparent.',
    load: 'Essayer avec cette photo',
  },
  es: {
    title: '¿Cómo cambian los colores en un negativo?',
    original: 'Original', negative: 'Negativo',
    pick: 'Toca una de las fotos o usa las flechas para comparar el mismo píxel.',
    explain: 'Resta de 255 cada valor de rojo, verde y azul. El azul puro se convierte en amarillo.',
    alpha: 'La opacidad se mantiene. Elige PNG para conservar el fondo transparente.',
    load: 'Probar con esta foto',
  },
  pt: {
    title: 'Como as cores mudam no negativo de uma foto?',
    original: 'Original', negative: 'Negativo',
    pick: 'Toque em uma foto ou use as setas para comparar o mesmo pixel.',
    explain: 'Subtraia de 255 cada valor de vermelho, verde e azul. O azul puro vira amarelo.',
    alpha: 'A opacidade não muda. Escolha PNG para manter o fundo transparente.',
    load: 'Testar com esta foto',
  },
  ru: {
    title: 'Как меняются цвета на негативе?',
    original: 'Оригинал', negative: 'Негатив',
    pick: 'Нажмите на фото или используйте стрелки, чтобы сравнить цвет одного пикселя.',
    explain: 'Вычтите из 255 значения красного, зелёного и синего каналов по отдельности. Чистый синий станет жёлтым.',
    alpha: 'Прозрачность не меняется. Чтобы сохранить прозрачный фон, выберите PNG.',
    load: 'Попробовать на этом фото',
  },
  hi: {
    title: 'फ़ोटो के नेगेटिव में रंग कैसे बदलते हैं?',
    original: 'मूल फ़ोटो', negative: 'नेगेटिव',
    pick: 'एक ही पिक्सेल का रंग देखने के लिए किसी फ़ोटो पर टैप करें या तीर वाली कुंजियों का उपयोग करें।',
    explain: 'लाल, हरे और नीले रंग का मान अलग-अलग 255 से घटाएँ। शुद्ध नीला रंग पीला हो जाता है।',
    alpha: 'पारदर्शिता नहीं बदलती। पारदर्शी बैकग्राउंड के लिए PNG चुनें।',
    load: 'इस फ़ोटो पर आज़माएँ',
  },
  id: {
    title: 'Bagaimana warna berubah pada foto negatif?',
    original: 'Asli', negative: 'Negatif',
    pick: 'Ketuk salah satu foto atau gunakan tombol panah untuk membandingkan piksel yang sama.',
    explain: 'Kurangi 255 dengan nilai merah, hijau, dan biru secara terpisah. Biru murni menjadi kuning.',
    alpha: 'Opasitas tidak berubah. Pilih PNG untuk mempertahankan latar transparan.',
    load: 'Coba foto ini',
  },
}

const width = 400
const height = 260
const center = { x: width / 2, y: height / 2 }
const hex = (rgb: number[]) => '#' + rgb.map(c => c.toString(16).padStart(2, '0')).join('').toUpperCase()

export function InvertExample({ lang, onTry }: { lang: LangCode; onTry: () => void }) {
  const w = copy[lang]
  const [point, setPoint] = useState<{ x: number; y: number; colors: string[] }>()

  function pick(image: HTMLImageElement, px: number, py: number) {
    if (!image.naturalWidth) return
    const x = Math.max(0, Math.min(width - 1, Math.floor(px)))
    const y = Math.max(0, Math.min(height - 1, Math.floor(py)))
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    const context = canvas.getContext('2d')
    if (!context) return
    // drawImage samples the original file even on the CSS-filtered view.
    context.drawImage(image, x, y, 1, 1, 0, 0, 1, 1)
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data
    setPoint({ x, y, colors: [hex([r, g, b]), hex([255 - r, 255 - g, 255 - b])] })
  }

  return (
    <section className={styles.example} aria-labelledby="invert-example-title">
      <div className={styles.guide}>
        <h2 id="invert-example-title">{w.title}</h2>
        <p>{w.explain}</p>
        <div className={styles.pair}>
          <code><i style={{ backgroundColor: '#0000FF' }} />#0000FF</code>
          <span aria-hidden="true">→</span>
          <code><i style={{ backgroundColor: '#FFFF00' }} />#FFFF00</code>
        </div>
        <p>{w.alpha}</p>
      </div>
      <div className={styles.photos}>
        {[w.original, w.negative].map((label, index) => (
          <figure key={label}>
            <button type="button" className={styles.photo} aria-label={label} aria-describedby="invert-pick-help"
              onClick={event => {
                const button = event.currentTarget
                const rect = button.getBoundingClientRect()
                const x = event.detail ? (event.clientX - rect.left) * width / rect.width : center.x
                const y = event.detail ? (event.clientY - rect.top) * height / rect.height : center.y
                pick(button.querySelector('img')!, x, y)
              }}
              onKeyDown={event => {
                const dx = Number(event.key === 'ArrowRight') - Number(event.key === 'ArrowLeft')
                const dy = Number(event.key === 'ArrowDown') - Number(event.key === 'ArrowUp')
                if (!dx && !dy) return
                event.preventDefault()
                const { x, y } = point ?? center
                pick(event.currentTarget.querySelector('img')!, x + dx, y + dy)
              }}>
              <img src={INVERT_SAMPLE} alt="" width={width} height={height} loading="lazy" draggable={false}
                className={index === 1 ? styles.negative : undefined}
                onLoad={event => { if (!index && !point) pick(event.currentTarget, center.x, center.y) }} />
              {point && <span className={styles.marker} style={{
                left: (point.x + 0.5) / width * 100 + '%', top: (point.y + 0.5) / height * 100 + '%',
              }} />}
            </button>
            <figcaption>
              <strong>{label}</strong>
              <output aria-label={label}>{point && <>
                <i style={{ backgroundColor: point.colors[index] }} />{point.colors[index]}
              </>}</output>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.actions}>
        <p id="invert-pick-help">{w.pick}</p>
        <button type="button" onClick={onTry}>{w.load}</button>
      </div>
    </section>
  )
}
