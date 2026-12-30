import type { LangCode } from '@/src/i18n'
import { removalExamples, type RemovalExample } from '../lib/removalExamples'
import './removal-examples.css'

type Copy = {
  title: string
  intro: string
  labels: [string, string, string]
  action: string
  adjust: string
  cases: [string, string, string, string]
  tips: [string, string, string, string]
}

export const examplesCopy: Record<LangCode, Copy> = {
  'zh-CN': {
    title: '同样擦掉 208 个像素，为什么天线会断？',
    intro: '消除笔从选区边缘向内填色。看下面两张 400 × 260 的照片，先比较月亮和天线，再看擦掉桌上的笔时，第二笔该涂在哪里。每组都是用上方工具算出的局部放大图。',
    labels: ['原图', '涂抹范围', '处理结果'],
    action: '用原图复现', adjust: '调整原始选区',
    cases: ['天空里的月亮', '刻意遮住一截天线', '只顺着笔杆画一笔', '连笔帽和阴影一起选'],
    tips: [
      '在月亮中心点一下，半径 8 像素的圆刚好把亮边也包住了。四周都是浅蓝色，填完几乎看不到接缝。',
      '换到天线中段，选区大小不变。左右两侧的蓝天填进来，顶端便悬在空中。去掉旁边的杂物时，用橡皮擦把天线从红色选区里擦出来。',
      '沿笔杆涂一条 16 像素宽的线。笔杆淡了，横放的笔帽却断成两截，右下方还留下斜印。先检查红色边界上有没有被截断的物体。',
      '沿笔杆加宽到 20 像素，再横涂一笔盖住笔帽和边缘阴影。笔帽消失了，放大仍能看到桌面纹理变柔。要保留细纹，就别多涂空白桌面。',
    ],
  },
  en: {
    title: 'Why does the same 208-pixel mask break the antenna?',
    intro: 'The eraser fills a selection from its edges inward. Compare the moon with the antenna, then see where a second stroke helps on the desk. These close-ups come from two 400 × 260 photos processed with this tool.',
    labels: ['Original', 'Selection', 'Result'],
    action: 'Run this example', adjust: 'Edit original mask',
    cases: ['A moon in clear sky', 'A gap in the antenna', 'One stroke along the pen', 'Include the cap and its shadow'],
    tips: [
      'One tap with an 8 px radius covers the moon and its bright rim. Blue sky surrounds the circle, leaving an almost seamless patch.',
      'Move the same circle onto the antenna. Sky fills the gap from both sides and the tip floats. When removing something nearby, erase the red mask over any line you want to keep.',
      'A 16 px stroke along the shaft leaves two halves of the cap and a faint diagonal mark. Check where the red edge cuts across another object.',
      'Widen the stroke to 20 px and paint across the cap and its shadow. The cap disappears. The marble looks softer, so leave as much of the surrounding grain untouched as possible.',
    ],
  },
  'zh-TW': {
    title: '同樣擦掉 208 個像素，為什麼天線會斷？',
    intro: '消除筆從選取範圍邊緣往內填色。先比較月亮和天線，再看桌上的筆該怎麼塗。以下是兩張 400 × 260 照片的實際處理結果，已局部放大。',
    labels: ['原圖', '塗抹範圍', '處理結果'],
    action: '用原圖重做', adjust: '調整原始選取範圍',
    cases: ['天空中的月亮', '遮住一段天線', '只沿著筆桿塗抹', '連筆蓋和陰影一起選'],
    tips: ['半徑 8 像素的圓蓋住月亮和亮邊。周圍都是藍天，幾乎看不到接縫。', '同樣大小的圓蓋住天線，藍天填進空隙，頂端就懸空了。用橡皮擦讓想保留的線條露出來。', '沿筆桿塗 16 像素寬，筆蓋斷成兩截，桌面還有一條斜印。檢查紅色邊緣有沒有切到其他物件。', '筆桿加寬至 20 像素，再橫塗一筆蓋住筆蓋和陰影。桌面紋理稍微變淡，儘量別多塗空白處。'],
  },
  es: {
    title: '¿Por qué se corta la antena al borrar los mismos 208 píxeles?',
    intro: 'El relleno avanza desde los bordes hacia el centro. Compara estos recortes de dos fotos de 400 × 260 procesadas con el borrador.',
    labels: ['Original', 'Selección', 'Resultado'],
    action: 'Probar el ejemplo', adjust: 'Ajustar la selección original',
    cases: ['La luna', 'El centro de la antena', 'Solo el bolígrafo', 'También el capuchón'],
    tips: ['Un círculo de 8 px de radio cubre el halo. El cielo azul rellena el hueco casi sin dejar rastro.', 'Con el mismo círculo, el cielo interrumpe la antena. Quita la máscara roja de las líneas que quieras conservar.', 'El trazo de 16 px corta el capuchón en dos y deja una marca diagonal sobre la mesa. Antes de borrar, recorre el borde rojo y comprueba si corta algún objeto por la mitad.', 'Con 20 px y un segundo trazo sobre el capuchón y la sombra, el mármol queda algo más liso. Evita seleccionar superficie de más.'],
  },
  fr: {
    title: 'Pourquoi les mêmes 208 pixels coupent-ils l’antenne ?',
    intro: 'Le remplissage part des bords de la sélection. Voici les détails de deux photos de 400 × 260 traitées avec cet outil.',
    labels: ['Original', 'Sélection', 'Résultat'],
    action: 'Essayer cet exemple', adjust: 'Modifier le masque initial',
    cases: ['La lune', 'Le milieu de l’antenne', 'Le corps du stylo', 'Avec le capuchon'],
    tips: ['Un rayon de 8 px couvre aussi le halo. Le bleu du ciel comble presque parfaitement le vide.', 'Le même cercle interrompt l’antenne. Retirez le masque rouge des lignes à préserver.', 'Le trait de 16 px coupe le capuchon en deux et laisse une marque oblique sur la table.', 'Passez à 20 px puis couvrez le capuchon et son ombre. Le grain du marbre s’adoucit, limitez la zone peinte.'],
  },
  ja: {
    title: '同じ208画素を消しても、アンテナが途切れるのはなぜ？',
    intro: '選択範囲の縁から内側へ色を補います。400 × 260 の写真2枚を実際に処理して、一部を拡大しました。',
    labels: ['元画像', '選択範囲', '処理結果'],
    action: 'この例を試す', adjust: '元の選択範囲を調整',
    cases: ['空に浮かぶ月', 'アンテナの中央', 'ペンの軸だけ', 'キャップと影も選択'],
    tips: ['半径8 pxの円で月の光も覆います。周囲が青空なので境目がほとんど見えません。', '同じ円でアンテナを覆うと空の色で線が途切れます。残す線から赤いマスクを消してください。', '幅16 pxの線ではキャップが二つに割れ、斜めの跡も残ります。消去する前に、赤い選択範囲の境目で物が途中までしか塗られていない箇所を探してください。', '幅20 pxに広げ、キャップと影を横に塗ります。大理石の模様がぼけるので、余白は塗りすぎないようにします。'],
  },
  ko: {
    title: '같은 208픽셀을 지웠는데 왜 안테나는 끊길까요?',
    intro: '선택 영역의 가장자리에서 안쪽으로 색을 채웁니다. 이 도구로 400 × 260 사진 두 장을 처리한 뒤 일부를 확대했습니다.',
    labels: ['원본', '선택 영역', '결과'],
    action: '예시 실행', adjust: '원래 선택 영역 수정',
    cases: ['하늘의 달', '안테나 중간', '펜 몸통만 선택', '뚜껑과 그림자도 선택'],
    tips: ['반경 8px로 달과 빛나는 가장자리를 덮으면 하늘색이 자연스럽게 채워집니다.', '같은 원으로 안테나를 덮으면 하늘색으로 채워져 선이 끊깁니다. 남길 선에서 빨간 마스크를 지우세요.', '너비 16px로 칠하면 뚜껑이 둘로 나뉘고 대각선 자국이 남습니다.', '20px로 넓히고 뚜껑과 그림자도 칠하세요. 대리석 무늬가 흐려지니 필요한 부분만 칠하세요.'],
  },
  pt: {
    title: 'Por que apagar os mesmos 208 pixels corta a antena?',
    intro: 'O preenchimento avança das bordas para o centro. Veja os recortes reais de duas fotos de 400 × 260 processadas aqui.',
    labels: ['Original', 'Seleção', 'Resultado'],
    action: 'Testar este exemplo', adjust: 'Ajustar a seleção original',
    cases: ['Lua no céu', 'Meio da antena', 'Só a caneta', 'Incluindo a tampa'],
    tips: ['Um raio de 8 px cobre a lua e o halo. O azul do céu preenche o espaço quase sem deixar marcas.', 'O mesmo círculo corta a antena. Retire a máscara vermelha das linhas que deseja preservar.', 'O traço de 16 px divide a tampa em duas partes e deixa uma marca diagonal.', 'Aumente para 20 px e cubra a tampa e a sombra. O mármore fica mais liso, então selecione apenas o necessário.'],
  },
  ru: {
    title: 'Почему маска из 208 пикселей разрывает антенну?',
    intro: 'Заливка идёт от краёв выделения к центру. Ниже увеличенные фрагменты двух снимков 400 × 260 после обработки этим инструментом.',
    labels: ['Оригинал', 'Маска', 'Результат'],
    action: 'Повторить пример', adjust: 'Изменить исходную маску',
    cases: ['Луна на небе', 'Середина антенны', 'Только ручка', 'С колпачком и тенью'],
    tips: ['Радиус 8 пикселей захватывает луну и ореол. Голубое небо заполняет круг почти без шва.', 'Тот же круг разрывает антенну. Сотрите красную маску с линий, которые нужно сохранить.', 'Штрих шириной 16 пикселей разрезает колпачок и оставляет след на столе.', 'Увеличьте ширину до 20 пикселей и закрасьте колпачок с тенью. Мрамор теряет фактуру, поэтому не захватывайте лишнее.'],
  },
  hi: {
    title: 'वही 208 पिक्सेल मिटाने पर एंटीना क्यों टूटता है?',
    intro: 'चुने हुए हिस्से के किनारों से रंग भीतर की ओर भरता है। यहाँ 400 × 260 की दो तस्वीरों के नतीजे बड़े करके दिखाए गए हैं।',
    labels: ['मूल', 'चयन', 'नतीजा'],
    action: 'उदाहरण आज़माएँ', adjust: 'मूल चयन बदलें',
    cases: ['चाँद', 'एंटीना का बीच', 'केवल पेन', 'ढक्कन और परछाई भी'],
    tips: ['8 px की त्रिज्या चाँद की चमक भी ढकती है। नीला आकाश जगह भर देता है।', 'वही घेरा एंटीना की रेखा तोड़ता है। ज़रूरी रेखाओं से लाल मास्क हटाएँ।', '16 px की रेखा से ढक्कन दो हिस्सों में बँटता है और निशान बचता है।', '20 px की चौड़ाई चुनें और ढक्कन व परछाई ढकें। मेज़ की बनावट बचाने के लिए कम हिस्सा चुनें।'],
  },
  id: {
    title: 'Mengapa menghapus 208 piksel yang sama memutus antena?',
    intro: 'Warna diisi dari tepi ke tengah. Berikut potongan dua foto 400 × 260 yang diproses dengan alat ini.',
    labels: ['Asli', 'Seleksi', 'Hasil'],
    action: 'Coba contoh ini', adjust: 'Ubah seleksi awal',
    cases: ['Bulan di langit', 'Bagian tengah antena', 'Hanya batang pena', 'Sertakan tutup dan bayangan'],
    tips: ['Radius 8 px menutupi bulan dan cahayanya. Langit biru mengisi celah dengan mulus.', 'Lingkaran yang sama memutus antena. Hapus masker merah dari garis yang ingin dipertahankan.', 'Sapuan selebar 16 px membelah tutup pena dan meninggalkan bekas diagonal.', 'Perlebar ke 20 px dan sapu tutup serta bayangannya. Tekstur marmer menjadi samar, jadi batasi area yang dipilih.'],
  },
}

export function RemovalExamples({ lang, onTry, busy }: {
  lang: LangCode
  onTry: (example: RemovalExample) => void
  busy: boolean
}) {
  const copy = examplesCopy[lang]
  return (
    <section className="removal-examples" aria-labelledby="removal-cases-title">
      <h2 id="removal-cases-title">{copy.title}</h2>
      <p>{copy.intro}</p>
      <div className="removal-studies">
        {removalExamples.map((sample, i) => (
          <article key={sample.id}>
            <h3>{copy.cases[i]} <small>{sample.selected} px · {(sample.selected / 1040).toFixed(2)}%</small></h3>
            <figure>
              <img src={'/assets/removal/' + sample.id + '.png'} width={sample.crop[2] * 3} height={sample.crop[3]}
                loading="lazy" alt={copy.cases[i] + ' · ' + copy.labels.join(' / ')} />
              <figcaption>{copy.labels.map(label => <span key={label}>{label}</span>)}</figcaption>
            </figure>
            <p>{copy.tips[i]}</p>
            <button type="button" className="btn btn-secondary" disabled={busy} onClick={() => onTry(sample)}
              aria-label={copy.action + ' · ' + copy.cases[i]}>{copy.action}<span aria-hidden="true">→</span></button>
          </article>
        ))}
      </div>
    </section>
  )
}
