'use client'
import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Header,
  Footer,
  HomePage,
  HowItWorksPage,
  BlogPage,
  BlogPostPage,
  LegalPage,
  NotFoundPage,
  CategoryPage,
  CliPage,
  DocsCliPage,
} from '@/src/App'
import { ToolPage } from '@/src/app-pages/tool-page'
import { GuideProvider } from '@/src/content/markets/context'
import type { MarketGuide } from '@/src/content/markets/types'
import { ToolsDirectoryPage } from '@/src/components/ToolsDirectoryPage'
import { HtmlSitemapPage } from '@/src/components/HtmlSitemapPage'
import { tools, blogPosts } from '@/src/data'
import { privacyPolicy, termsOfUse } from '@/src/legal'
import { useLangPath } from '@/src/i18n'
import {
  consumeWorkflowFiles,
  peekWorkflowFiles,
  queueWorkflowFiles,
  subscribeWorkflowFiles,
} from '@/src/lib/workflow-chain'

type PendingUpload = { id: number; files: File[] }

export type AppShellProps =
  | { page: 'home' }
  | { page: 'tool'; toolSlug: string; market?: MarketGuide }
  | { page: 'tools-index' }
  | { page: 'sitemap' }
  | { page: 'blog-list' }
  | { page: 'blog-post'; blogSlug: string }
  | { page: 'how-it-works' }
  | { page: 'category'; categoryId: string }
  | { page: 'privacy-policy' }
  | { page: 'terms-of-use' }
  | { page: 'cli' }
  | { page: 'docs-cli' }
  | { page: 'not-found' }

export default function AppShell(props: AppShellProps) {
  const router = useRouter()
  const lp = useLangPath()
  const currentToolSlug = props.page === 'tool' ? props.toolSlug : undefined
  const [pendingUpload, setPendingUpload] = useState<PendingUpload | null>(() => {
    const handoff = peekWorkflowFiles(currentToolSlug)
    return handoff ? { id: handoff.id, files: handoff.files } : null
  })

  useEffect(() => {
    const sync = () => {
      const handoff = peekWorkflowFiles(currentToolSlug)
      setPendingUpload(handoff ? { id: handoff.id, files: handoff.files } : null)
    }
    sync()
    return subscribeWorkflowFiles(sync)
  }, [currentToolSlug])

  const navigate = useCallback((to: string) => {
    const dest = to.startsWith('http') ? to : lp(to)
    router.push(dest)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [router, lp])

  const openCompressWithFiles = useCallback((files: File[]) => {
    if (!files.length) return
    queueWorkflowFiles(files, 'compress-image', 'home')
    router.push(lp('/compress-image'))
  }, [router, lp])

  const clearPendingUpload = useCallback(() => {
    consumeWorkflowFiles(currentToolSlug)
    setPendingUpload(null)
  }, [currentToolSlug])

  const activeTool = props.page === 'tool'
    ? tools.find(t => t.slug === props.toolSlug)
    : undefined

  const blogPost = props.page === 'blog-post'
    ? blogPosts.find(p => p.slug === props.blogSlug)
    : undefined

  return (
    <div className="site-shell">
      <Header navigate={navigate} />
      <main>
        {props.page === 'home' && (
          <HomePage navigate={navigate} onCompressUpload={openCompressWithFiles} />
        )}
        {props.page === 'tool' && activeTool && (
          <GuideProvider value={props.market}>
            <ToolPage
              key={activeTool.slug}
              tool={activeTool}
              navigate={navigate}
              pendingUpload={pendingUpload}
              onPendingUploadConsumed={clearPendingUpload}
            />
          </GuideProvider>
        )}
        {props.page === 'tools-index' && <ToolsDirectoryPage navigate={navigate} />}
        {props.page === 'sitemap' && <HtmlSitemapPage navigate={navigate} />}
        {props.page === 'how-it-works' && <HowItWorksPage navigate={navigate} />}
        {props.page === 'blog-list' && <BlogPage navigate={navigate} />}
        {props.page === 'blog-post' && blogPost && (
          <BlogPostPage navigate={navigate} slug={blogPost.slug} />
        )}
        {props.page === 'category' && (
          <CategoryPage categoryId={props.categoryId} />
        )}
        {props.page === 'privacy-policy' && <LegalPage markdown={privacyPolicy} />}
        {props.page === 'terms-of-use' && <LegalPage markdown={termsOfUse} />}
        {props.page === 'cli' && <CliPage navigate={navigate} />}
        {props.page === 'docs-cli' && <DocsCliPage navigate={navigate} />}
        {props.page === 'not-found' && <NotFoundPage navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
    </div>
  )
}
