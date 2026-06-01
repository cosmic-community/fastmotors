import { getSections, getDocPages } from '@/lib/cosmic'
import DocSidebar from '@/components/DocSidebar'
import Link from 'next/link'
import VersionBadge from '@/components/VersionBadge'
import { getMetafieldValue } from '@/lib/cosmic'

export const revalidate = 60

export default async function DocsIndexPage() {
  const [sections, docPages] = await Promise.all([getSections(), getDocPages()])

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-4">
        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-24">
            <DocSidebar sections={sections} docPages={docPages} />
          </div>
        </aside>

        <div className="lg:col-span-3">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Documentation</h1>
          <p className="mt-2 text-slate-600">
            Browse all FastMotors documentation pages, organized by section.
          </p>

          {docPages.length === 0 ? (
            <p className="mt-8 text-slate-500">No documentation pages found.</p>
          ) : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {docPages.map((page) => {
                const title = getMetafieldValue(page.metadata?.title) || page.title
                const version = getMetafieldValue(page.metadata?.version)
                const sectionName = getMetafieldValue(page.metadata?.section?.metadata?.name)
                return (
                  <Link
                    key={page.id}
                    href={`/docs/${page.slug}`}
                    className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-brand-300 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-slate-900 group-hover:text-brand-700">
                        {title}
                      </h3>
                      <VersionBadge version={version} />
                    </div>
                    {sectionName && (
                      <p className="mt-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                        {sectionName}
                      </p>
                    )}
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}