import Link from 'next/link'
import { getSections, getDocPages, getChangelogEntries, getMetafieldValue } from '@/lib/cosmic'
import VersionBadge from '@/components/VersionBadge'
import ChangeTypeBadge from '@/components/ChangeTypeBadge'

export const revalidate = 60

export default async function HomePage() {
  const [sections, docPages, changelog] = await Promise.all([
    getSections(),
    getDocPages(),
    getChangelogEntries(),
  ])

  const recentDocs = docPages.slice(0, 6)
  const recentChangelog = changelog.slice(0, 4)

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700 ring-1 ring-inset ring-brand-200">
              🏎️ FastMotors Documentation
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Everything you need to build with FastMotors
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Browse the docs by section, check the latest changelog, and stay
              up to date with every version of the FastMotors platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/docs"
                className="rounded-md bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
              >
                Read the Docs
              </Link>
              <Link
                href="/changelog"
                className="rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-inset ring-slate-200 transition-colors hover:bg-slate-50"
              >
                View Changelog
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Sections */}
        <div className="mb-16">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-2xl font-bold text-slate-900">Browse by Section</h2>
            <Link href="/sections" className="text-sm font-medium text-brand-600 hover:text-brand-700">
              View all →
            </Link>
          </div>
          {sections.length === 0 ? (
            <p className="text-slate-500">No sections found.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sections.map((section) => {
                const name = getMetafieldValue(section.metadata?.name) || section.title
                const description = getMetafieldValue(section.metadata?.description)
                const count = docPages.filter(
                  (p) => p.metadata?.section?.id === section.id
                ).length
                return (
                  <Link
                    key={section.id}
                    href={`/sections/${section.slug}`}
                    className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-brand-300 hover:shadow-md"
                  >
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-brand-700">
                      {name}
                    </h3>
                    {description && (
                      <p className="mt-2 line-clamp-2 text-sm text-slate-600">{description}</p>
                    )}
                    <p className="mt-4 text-xs font-medium text-slate-400">
                      {count} {count === 1 ? 'page' : 'pages'}
                    </p>
                  </Link>
                )
              })}
            </div>
          )}
        </div>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Recent docs */}
          <div className="lg:col-span-2">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">Latest Docs</h2>
            {recentDocs.length === 0 ? (
              <p className="text-slate-500">No documentation pages yet.</p>
            ) : (
              <ul className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
                {recentDocs.map((page) => {
                  const title = getMetafieldValue(page.metadata?.title) || page.title
                  const version = getMetafieldValue(page.metadata?.version)
                  const sectionName = getMetafieldValue(page.metadata?.section?.metadata?.name)
                  return (
                    <li key={page.id}>
                      <Link
                        href={`/docs/${page.slug}`}
                        className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-slate-50"
                      >
                        <div>
                          <p className="font-medium text-slate-900">{title}</p>
                          {sectionName && (
                            <p className="mt-0.5 text-xs text-slate-400">{sectionName}</p>
                          )}
                        </div>
                        <VersionBadge version={version} />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          {/* Recent changelog */}
          <div>
            <h2 className="mb-6 text-2xl font-bold text-slate-900">Recent Updates</h2>
            {recentChangelog.length === 0 ? (
              <p className="text-slate-500">No changelog entries yet.</p>
            ) : (
              <ul className="space-y-4">
                {recentChangelog.map((entry) => {
                  const version = getMetafieldValue(entry.metadata?.version)
                  const date = getMetafieldValue(entry.metadata?.release_date)
                  return (
                    <li
                      key={entry.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <VersionBadge version={version} />
                        <ChangeTypeBadge changeType={entry.metadata?.change_type} />
                      </div>
                      {date && (
                        <p className="mt-2 text-xs text-slate-400">
                          {new Date(date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
            <Link
              href="/changelog"
              className="mt-4 inline-block text-sm font-medium text-brand-600 hover:text-brand-700"
            >
              View full changelog →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}