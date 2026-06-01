// app/sections/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { cosmic, getDocPages, getMetafieldValue } from '@/lib/cosmic'
import { Section } from '@/types'
import { hasStatus } from '@/types'
import VersionBadge from '@/components/VersionBadge'

export const revalidate = 60

interface PageProps {
  params: Promise<{ slug: string }>
}

async function getSection(slug: string): Promise<Section | null> {
  try {
    const response = await cosmic.objects.findOne({ type: 'sections', slug }).depth(1)
    return (response.object as Section) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch section')
  }
}

export default async function SectionDetailPage({ params }: PageProps) {
  const { slug } = await params

  const [section, docPages] = await Promise.all([getSection(slug), getDocPages()])

  if (!section) {
    notFound()
  }

  const name = getMetafieldValue(section.metadata?.name) || section.title
  const description = getMetafieldValue(section.metadata?.description)
  const pagesInSection = docPages.filter((p) => p.metadata?.section?.id === section.id)

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/sections" className="text-sm font-medium text-brand-600 hover:text-brand-700">
        ← All sections
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">{name}</h1>
      {description && <p className="mt-2 text-lg text-slate-600">{description}</p>}

      <h2 className="mt-10 text-xl font-bold text-slate-900">Pages in this section</h2>
      {pagesInSection.length === 0 ? (
        <p className="mt-4 text-slate-500">No pages in this section yet.</p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
          {pagesInSection.map((page) => {
            const title = getMetafieldValue(page.metadata?.title) || page.title
            const version = getMetafieldValue(page.metadata?.version)
            return (
              <li key={page.id}>
                <Link
                  href={`/docs/${page.slug}`}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-slate-50"
                >
                  <span className="font-medium text-slate-900">{title}</span>
                  <VersionBadge version={version} />
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}