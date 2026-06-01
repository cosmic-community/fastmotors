import { createBucketClient } from '@cosmicjs/sdk'
import { Section, DocPage, ChangelogEntry, hasStatus } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Safely render metafield values that may be objects in legacy data
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export async function getSections(): Promise<Section[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'sections' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    const sections = response.objects as Section[]
    return sections.sort((a, b) => {
      const ao = a.metadata?.display_order ?? 0
      const bo = b.metadata?.display_order ?? 0
      return ao - bo
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch sections')
  }
}

export async function getDocPages(): Promise<DocPage[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'doc-pages' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    const pages = response.objects as DocPage[]
    return pages.sort((a, b) => {
      const ao = a.metadata?.page_order ?? 0
      const bo = b.metadata?.page_order ?? 0
      return ao - bo
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch doc pages')
  }
}

export async function getDocPage(slug: string): Promise<DocPage | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'doc-pages', slug })
      .depth(1)
    return (response.object as DocPage) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch doc page')
  }
}

export async function getChangelogEntries(): Promise<ChangelogEntry[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'changelog-entries' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    const entries = response.objects as ChangelogEntry[]
    return entries.sort((a, b) => {
      const da = new Date(a.metadata?.release_date || '').getTime()
      const db = new Date(b.metadata?.release_date || '').getTime()
      return db - da
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch changelog entries')
  }
}