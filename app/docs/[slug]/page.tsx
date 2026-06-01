// app/docs/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getDocPage, getDocPages, getSections, getMetafieldValue } from '@/lib/cosmic'
import DocSidebar from '@/components/DocSidebar'
import VersionBadge from '@/components/VersionBadge'

export const revalidate = 60

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function DocPageView({ params }: PageProps) {
  const { slug } = await params

  const [page, docPages, sections] = await Promise.all([
    getDocPage(slug),
    getDocPages(),
    getSections(),
  ])

  if (!page) {
    notFound()
  }

  const title = getMetafieldValue(page.metadata?.title) || page.title
  const version = getMetafieldValue(page.metadata?.version)
  const content = getMetafieldValue(page.metadata?.content) || page.content || ''
  const sectionName = getMetafieldValue(page.metadata?.section?.metadata?.name)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-4">
        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-24">
            <DocSidebar sections={sections} docPages={docPages} activeSlug={slug} />
          </div>
        </aside>

        <article className="lg:col-span-3">
          <div className="mb-6">
            {sectionName && (
              <p className="text-sm font-medium uppercase tracking-wide text-brand-600">
                {sectionName}
              </p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">{title}</h1>
              <VersionBadge version={version} />
            </div>
          </div>

          <div
            className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-brand-600"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </article>
      </div>
    </div>
  )
}