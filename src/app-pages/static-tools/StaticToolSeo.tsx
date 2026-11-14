'use client'
import { useI18n, useLangPath } from '@/src/i18n'
import { ToolSeoContent } from '@/src/components/tool-seo'
import { STATIC_TOOL_COPY, staticCopyLang, type StaticCopyLang, type StaticToolCopy, type StaticToolSlug } from './content'
import { renderRichText } from './rich-text'

/** Resolve the copy for a static tool in the current UI language. */
export function useStaticToolCopy(slug: StaticToolSlug): { copy: StaticToolCopy; zh: boolean; copyLang: StaticCopyLang } {
  const { lang } = useI18n()
  const copyLang = staticCopyLang(lang)
  return { copy: STATIC_TOOL_COPY[copyLang][slug], zh: copyLang === 'zh', copyLang }
}

/** Hero heading + intro + badges, shared by all static tools. */
export function StaticToolHero({
  prefix,
  copy,
}: {
  prefix: 'gc' | 'wc'
  copy: StaticToolCopy
}) {
  const lp = useLangPath()
  return (
    <section className={`${prefix}-hero`}>
      <h1>{copy.h1}</h1>
      <p>{renderRichText(copy.intro, lp)}</p>
      <div className="st-badges">
        {copy.badges.map((badge) => (
          <span key={badge}>{badge}</span>
        ))}
      </div>
    </section>
  )
}

/** Visible SEO content, FAQ H2 section (matching FAQPage JSON-LD), and related tools. */
export function StaticToolSeoBlocks({
  prefix,
  copy,
  slug,
}: {
  prefix: 'gc' | 'wc'
  copy: StaticToolCopy
  slug?: StaticToolSlug
}) {
  const { t } = useI18n()
  const lp = useLangPath()
  return (
    <>
      {slug ? <ToolSeoContent slug={slug} hideRelated /> : null}
      <section className={`${prefix}-seo-block tool-faq-section`}>
        <h2 className="tool-faq-title">{t.faqs.title}</h2>
        <dl className="tool-faq-list">
          {copy.faqs.map((faq) => (
            <div key={faq.q} className="tool-faq-item">
              <dt className="tool-faq-question">{faq.q}</dt>
              <dd className="tool-faq-answer">
                <p>{renderRichText(faq.a, lp)}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className={`${prefix}-seo-block`}>
        <h2>{copy.relatedTitle}</h2>
        <p className={`${prefix}-related`}>
          {copy.related.map((item) => (
            <a href={lp(item.path)} key={item.path}>
              {item.label}
            </a>
          ))}
        </p>
        {copy.guide ? (
          <p className={`${prefix}-related-guide`}>
            {copy.guide.lead} <a href={copy.guide.path}>{copy.guide.label}</a>
          </p>
        ) : null}
      </section>
    </>
  )
}
