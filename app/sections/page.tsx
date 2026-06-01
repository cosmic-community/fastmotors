import Link from 'next/link'
import { getSections, getDocPages, getMetafieldValue } from '@/lib/cosmic'

export const revalidate = 60

export default async function SectionsPage() {
  const [sections, docPages] = await Promise.all([getSections(), getDocPages()])

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Sections</h1>
      <p className="mt-2 text-slate-600">All documentation sections in FastMotors.</p>

      {sections.length === 0 ? (
        <p className="mt-8 text-slate-500">No sections found.</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => {
            const name = getMetafieldValue(section.metadata?.name) || section.title
            const description = getMetafieldValue(section.metadata?.description)
            const count = docPages.filter((p) => p.metadata?.section?.id === section.id).length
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
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">{description}</p>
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
  )
}