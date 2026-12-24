'use client'
import { useI18n, useLangPath } from '@/src/i18n'

export function Breadcrumbs({
  current,
  categoryId,
}: {
  current: string
  categoryId?: string
  navigate: (to: string) => void
}) {
  const { t } = useI18n()
  const lp = useLangPath()
  const homeHref = lp('/').replace(/\/$/, '') || '/'
  const toolsHref = categoryId ? lp(`/tools/${categoryId}`) : lp('/#tools')
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <a href={homeHref}>{t.breadcrumbs.home}</a>
      <span aria-hidden="true">/</span>
      <a href={toolsHref}>{t.breadcrumbs.tools}</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  )
}

