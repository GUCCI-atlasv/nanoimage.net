import { gridGuide } from '@/src/i18n/grid-guide'
import type { LangCode } from '@/src/i18n'
import './grid-examples.css'

const examples = [
  { slug: 'portrait', width: 208, height: 260, settings: '8 × 10  ·  1 px  ·  70%' },
  { slug: 'mural', width: 384, height: 256, settings: '12 × 8  ·  2 px  ·  80%' },
  { slug: 'isometric', width: 384, height: 256, settings: '±30°  ·  2 px  ·  70%' },
]

export function GridExamples({ lang }: { lang: LangCode }) {
  const copy = gridGuide[lang]
  return (
    <section className="drawing-examples" aria-labelledby="drawing-examples-title">
      <h2 id="drawing-examples-title">{copy.examplesTitle}</h2>
      <div className="drawing-pairs">
        {examples.map(({ slug, width, height, settings }, i) => {
          const [original, overlay, tip] = copy.examples[i]
          return (
            <figure key={slug}>
              <div className="drawing-pair">
                {(['before', 'after'] as const).map(side => (
                  <div key={side}>
                    <span>{copy[side]}</span>
                    <img src={`/assets/grid-maker/${slug}-${side}.webp`} alt={side === 'before' ? original : overlay}
                      width={width} height={height} loading="lazy" decoding="async" />
                  </div>
                ))}
              </div>
              <figcaption>
                <strong>{settings}</strong>
                <p>{tip}</p>
              </figcaption>
            </figure>
          )
        })}
      </div>
    </section>
  )
}
