import type { LangCode } from '@/src/i18n'
import { GRID_PAPER_MM, type GridLayout, type GridMakerOptions } from '@/src/lib/grid-layout'

const copy: Record<LangCode, { paper: string; unit: string; count: string; side: string; height: string; labels: string; none: string; print: string }> = {
  en: { paper: 'Paper size', unit: 'Grid spacing', count: 'By count', side: 'Side length', height: 'Cell height', labels: 'Labels', none: 'None', print: 'Print at actual size (100%).' },
  'zh-CN': { paper: '纸张尺寸', unit: '网格间距', count: '按行列数', side: '边长', height: '单格高度', labels: '坐标标签', none: '不显示', print: '打印时选择实际大小（100%）。' },
  'zh-TW': { paper: '紙張大小', unit: '網格間距', count: '按行列數', side: '邊長', height: '單格高度', labels: '座標標籤', none: '不顯示', print: '列印時選取實際大小（100%）。' },
  ja: { paper: '用紙サイズ', unit: 'グリッド間隔', count: '行と列で指定', side: '辺の長さ', height: 'セルの高さ', labels: '座標ラベル', none: 'なし', print: '実際のサイズ（100%）で印刷します。' },
  ko: { paper: '용지 크기', unit: '격자 간격', count: '행과 열 개수', side: '변의 길이', height: '셀 높이', labels: '좌표 레이블', none: '없음', print: '실제 크기(100%)로 인쇄하세요.' },
  fr: { paper: 'Format du papier', unit: 'Espacement', count: 'Par nombre', side: 'Côté', height: 'Hauteur de case', labels: 'Coordonnées', none: 'Aucune', print: 'Imprimez à taille réelle (100 %).' },
  es: { paper: 'Tamaño del papel', unit: 'Espaciado', count: 'Por cantidad', side: 'Lado', height: 'Alto de celda', labels: 'Coordenadas', none: 'Ninguna', print: 'Imprime a tamaño real (100 %).' },
  pt: { paper: 'Tamanho do papel', unit: 'Espaçamento', count: 'Por quantidade', side: 'Lado', height: 'Altura da célula', labels: 'Coordenadas', none: 'Nenhuma', print: 'Imprima no tamanho real (100%).' },
  ru: { paper: 'Формат бумаги', unit: 'Шаг сетки', count: 'По количеству', side: 'Длина стороны', height: 'Высота ячейки', labels: 'Координаты', none: 'Нет', print: 'Печатайте в масштабе 100%.' },
  hi: { paper: 'कागज़ का आकार', unit: 'ग्रिड का अंतर', count: 'संख्या के अनुसार', side: 'भुजा की लंबाई', height: 'खाने की ऊँचाई', labels: 'निर्देशांक', none: 'कोई नहीं', print: 'वास्तविक आकार (100%) पर प्रिंट करें।' },
  id: { paper: 'Ukuran kertas', unit: 'Jarak kisi', count: 'Per jumlah', side: 'Panjang sisi', height: 'Tinggi sel', labels: 'Koordinat', none: 'Tanpa label', print: 'Cetak pada ukuran asli (100%).' },
}

export function GridPrintSettings({ lang, options, layout, photo, columns, rows, update }: {
  lang: LangCode
  options: GridMakerOptions
  layout: GridLayout
  photo: boolean
  columns: string
  rows: string
  update: (patch: Partial<GridMakerOptions>) => void
}) {
  const text = copy[lang]
  const { gridType, unit } = options
  const mm = unit === 'in' ? 25.4 : 10
  const size = (v: number) => Number((v / mm).toFixed(5))
  const displaySize = (v: number) => Number((v / mm).toFixed(2))
  const lengthInput = (key: 'sideMm' | 'heightMm', label: string) => (
    <label key={key + unit}>{label} ({unit})
      <input type="number" min={2 / mm} max={150 / mm} step="any" inputMode="decimal"
        defaultValue={size(options[key])}
        onChange={({ currentTarget: input }) => {
          if (input.validity.valid && input.value) update({ [key]: input.valueAsNumber * mm })
        }}
        onBlur={({ currentTarget: input }) => {
          if (!input.validity.valid || !input.value) input.value = String(size(options[key]))
        }}
      />
    </label>
  )
  return (
    <>
      <div className="grid-print-fields">
        <label>{text.paper}
          <select value={options.paper} onChange={e => update({ paper: e.target.value as GridMakerOptions['paper'] })}>
            {Object.keys(GRID_PAPER_MM).map(paper => <option value={paper} key={paper}>{paper === '8×10' ? '8 × 10 in' : paper}</option>)}
          </select>
        </label>
        <label>{text.unit}
          <select value={unit} onChange={e => {
            const next = e.target.value as GridMakerOptions['unit']
            const initial = next === 'in' ? 12.7 : 10
            update(unit === 'count' ? { unit: next, sideMm: initial, heightMm: initial } : { unit: next })
          }}>
            <option value="count">{text.count}</option>
            <option value="cm">cm</option>
            <option value="in">in</option>
          </select>
        </label>
      </div>
      {unit === 'count' ? (
        <>
          <label>{columns} <span>{layout.columns}</span>
            <input min="1" max="50" type="range" value={options.columns} onChange={e => update({ columns: Number(e.target.value) })} />
          </label>
          {(!photo || gridType === 'rectangular') && (
            <label>{rows} <span>{layout.rows}</span>
              <input min="1" max="50" type="range" value={options.rows} onChange={e => update({ rows: Number(e.target.value) })} />
            </label>
          )}
        </>
      ) : (
        <div className={gridType === 'rectangular' ? 'grid-print-fields' : undefined}>
          {lengthInput('sideMm', text.side)}
          {gridType === 'rectangular' && lengthInput('heightMm', text.height)}
        </div>
      )}
      {(gridType === 'square' || gridType === 'rectangular') && (
        <label>{text.labels}
          <select value={options.labels} onChange={e => update({ labels: e.target.value as GridMakerOptions['labels'] })}>
            <option value="none">{text.none}</option>
            <option value="axes">A B C / 1 2 3</option>
            <option value="cells">A1, B2, C3…</option>
          </select>
        </label>
      )}
      <p className="grid-print-info">
        {layout.columns} × {layout.rows} · {displaySize(layout.width)} × {displaySize(layout.height)} {unit === 'in' ? 'in' : 'cm'}
        <br />{text.print}
      </p>
    </>
  )
}
