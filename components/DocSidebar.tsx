import Link from 'next/link'
import { Section, DocPage } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface DocSidebarProps {
  sections: Section[]
  docPages: DocPage[]
  activeSlug?: string
}

export default function DocSidebar({ sections, docPages, activeSlug }: DocSidebarProps) {
  if (!sections || sections.length === 0) {
    return null
  }

  return (
    <nav className="space-y-8">
      {sections.map((section) => {
        const pagesInSection = docPages.filter(
          (page) => page.metadata?.section?.id === section.id
        )

        if (pagesInSection.length === 0) {
          return null
        }

        const sectionName = getMetafieldValue(section.metadata?.name) || section.title

        return (
          <div key={section.id}>
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              {sectionName}
            </h4>
            <ul className="space-y-1 border-l border-slate-200">
              {pagesInSection.map((page) => {
                const isActive = page.slug === activeSlug
                const pageTitle = getMetafieldValue(page.metadata?.title) || page.title
                return (
                  <li key={page.id}>
                    <Link
                      href={`/docs/${page.slug}`}
                      className={`-ml-px block border-l-2 py-1 pl-4 text-sm transition-colors ${
                        isActive
                          ? 'border-brand-600 font-semibold text-brand-700'
                          : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      {pageTitle}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </nav>
  )
}