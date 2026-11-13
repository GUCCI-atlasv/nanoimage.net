'use client'
import { categories, tools, blogPosts } from '@/src/data'
import { useI18n, useLangPath, type LangCode } from '@/src/i18n'
import { LANG_TO_URL } from '@/lib/i18n-utils'
import { isBlogLangAvailable } from '@/lib/blog-langs'
import { isStaticToolSlug } from '@/src/app-pages/static-tools/content'
import { Breadcrumbs } from '@/src/shared/breadcrumbs'

const SITEMAP_COPY: Partial<
  Record<
    LangCode,
    {
      crumb: string
      title: string
      subtitle: string
      coreTitle: string
      toolsTitle: string
      categoriesTitle: string
      blogsTitle: string
      langsTitle: string
    }
  >
> = {
  en: {
    crumb: 'HTML Sitemap',
    title: 'NanoImage Complete HTML Sitemap',
    subtitle:
      'Direct crawlable index of all client-side image tools, category hubs, technical documentation, and optimization guides on NanoImage.net.',
    coreTitle: 'Core Pages & Developer Docs',
    toolsTitle: 'All Browser Image Tools',
    categoriesTitle: 'Category Hubs',
    blogsTitle: 'All Tutorials, Benchmarks & Guides',
    langsTitle: 'Indexed Language Editions',
  },
  'zh-CN': {
    crumb: '网站地图',
    title: 'NanoImage 全站静态网站地图 (HTML Sitemap)',
    subtitle: '汇总 NanoImage.net 全部浏览器本地图片工具、功能分类页、CLI 文档与深度优化教程的直达链接索引。',
    coreTitle: '核心频道与开发者文档',
    toolsTitle: '全部在线图片处理工具',
    categoriesTitle: '工具分类聚合页',
    blogsTitle: '全部图文教程与评测文章',
    langsTitle: '核心多语言站点',
  },
  ko: {
    crumb: '사이트맵',
    title: 'NanoImage 전체 HTML 사이트맵',
    subtitle: 'NanoImage.net의 모든 로컬 브라우저 이미지 도구, 카테고리 허브 및 최적화 가이드 전체 목록입니다.',
    coreTitle: '주요 페이지 및 문서',
    toolsTitle: '전체 이미지 도구',
    categoriesTitle: '카테고리 허브',
    blogsTitle: '전체 가이드 및 튜토리얼',
    langsTitle: '지원 언어 에디션',
  },
  ru: {
    crumb: 'Карта сайта',
    title: 'Полная HTML-карта сайта NanoImage',
    subtitle: 'Прямые ссылки на все локальные браузерные инструменты, категории, документацию CLI и руководства NanoImage.net.',
    coreTitle: 'Основные разделы и документация',
    toolsTitle: 'Все инструменты для работы с изображениями',
    categoriesTitle: 'Категории инструментов',
    blogsTitle: 'Все статьи и руководства',
    langsTitle: 'Языковые версии',
  },
}

export function HtmlSitemapPage({ navigate }: { navigate: (to: string) => void }) {
  const { t, lang } = useI18n()
  const lp = useLangPath()
  const urlLang = LANG_TO_URL[lang] ?? 'en'
  const copy = SITEMAP_COPY[lang] ?? SITEMAP_COPY.en!
  const toolsData = t.toolsData as Record<string, { name?: string; description?: string }>
  const catI18n = t.categories as Record<string, { title?: string }>
  const activeTools = tools.filter((tool) => !tool.deprecated)
  const sortedPosts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date))

  const resolveToolHref = (slug: string) => {
    if (isStaticToolSlug(slug) && urlLang !== 'en' && urlLang !== 'zh') {
      return `/${slug}`
    }
    return lp(`/${slug}`)
  }

  return (
    <section className="page tools-directory-page">
      <Breadcrumbs current={copy.crumb} navigate={navigate} />

      <header className="tools-directory-hero">
        <h1>{copy.title}</h1>
        <p>{copy.subtitle}</p>
      </header>

      <section className="tools-directory-section" aria-labelledby="sm-core">
        <h2 id="sm-core">{copy.coreTitle}</h2>
        <div className="tools-directory-grid">
          <a href={lp('/')} className="tools-directory-card">
            <strong>{t.breadcrumbs?.home ?? 'Home'} — NanoImage.net</strong>
          </a>
          <a href={lp('/tools')} className="tools-directory-card">
            <strong>{t.nav?.tools ?? 'All Tools Directory'} (/tools)</strong>
          </a>
          <a href={lp('/blog')} className="tools-directory-card">
            <strong>{t.nav?.blog ?? 'Blog & Guides'} (/blog)</strong>
          </a>
          <a href={lp('/how-it-works')} className="tools-directory-card">
            <strong>{t.nav?.howItWorks ?? 'How It Works'} (/how-it-works)</strong>
          </a>
          <a href="/cli" className="tools-directory-card">
            <strong>NanoImage CLI (/cli)</strong>
          </a>
          <a href="/docs/cli" className="tools-directory-card">
            <strong>CLI Command Reference (/docs/cli)</strong>
          </a>
          <a href="/sitemap.xml" className="tools-directory-card">
            <strong>XML Sitemap (/sitemap.xml)</strong>
          </a>
        </div>
      </section>

      <section className="tools-directory-section" aria-labelledby="sm-tools">
        <h2 id="sm-tools">
          {copy.toolsTitle} ({activeTools.length})
        </h2>
        {categories.map((cat) => {
          const catTools = activeTools.filter((tool) => tool.category === cat.id)
          if (!catTools.length) return null
          const catTitle = catI18n?.[cat.id]?.title ?? cat.title
          return (
            <div key={cat.id} className="tools-directory-cat-block">
              <div className="tools-directory-cat-head">
                <h3>
                  <a href={lp(`/tools/${cat.id}`)}>{catTitle}</a>
                </h3>
              </div>
              <div className="tools-directory-grid">
                {catTools.map((tool) => {
                  const name = toolsData?.[tool.slug]?.name ?? tool.name
                  const desc = toolsData?.[tool.slug]?.description ?? tool.description
                  return (
                    <a key={tool.slug} href={resolveToolHref(tool.slug)} className="tools-directory-card">
                      <strong>{name}</strong>
                      <p>{desc}</p>
                    </a>
                  )
                })}
              </div>
            </div>
          )
        })}
      </section>

      <section className="tools-directory-section" aria-labelledby="sm-cats">
        <h2 id="sm-cats">
          {copy.categoriesTitle} ({categories.length})
        </h2>
        <div className="tools-directory-grid">
          {categories.map((cat) => (
            <a key={cat.id} href={lp(`/tools/${cat.id}`)} className="tools-directory-card">
              <strong>{catI18n?.[cat.id]?.title ?? cat.title}</strong>
              <p>{cat.description}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="tools-directory-section" aria-labelledby="sm-blogs">
        <h2 id="sm-blogs">
          {copy.blogsTitle} ({sortedPosts.length})
        </h2>
        <div className="tools-directory-grid">
          {sortedPosts.map((post) => {
            const href = isBlogLangAvailable(post.slug, urlLang)
              ? lp(`/blog/${post.slug}`)
              : `/blog/${post.slug}`
            return (
              <a key={post.slug} href={href} className="tools-directory-card">
                <strong>{post.title}</strong>
                <p>{post.date} · {post.readTime}</p>
              </a>
            )
          })}
        </div>
      </section>

      <section className="tools-directory-section" aria-labelledby="sm-langs">
        <h2 id="sm-langs">{copy.langsTitle}</h2>
        <div className="tools-directory-grid">
          <a href="/sitemap" className="tools-directory-card">
            <strong>English Sitemap (/sitemap)</strong>
          </a>
          <a href="/zh/sitemap" className="tools-directory-card">
            <strong>简体中文网站地图 (/zh/sitemap)</strong>
          </a>
          <a href="/ko/sitemap" className="tools-directory-card">
            <strong>한국어 사이트맵 (/ko/sitemap)</strong>
          </a>
          <a href="/ru/sitemap" className="tools-directory-card">
            <strong>Карта сайта на русском (/ru/sitemap)</strong>
          </a>
        </div>
      </section>
    </section>
  )
}
