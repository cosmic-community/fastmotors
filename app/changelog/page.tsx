import { getChangelogEntries, getMetafieldValue } from '@/lib/cosmic'
import VersionBadge from '@/components/VersionBadge'
import ChangeTypeBadge from '@/components/ChangeTypeBadge'

export const revalidate = 60

export default async function ChangelogPage() {
  const entries = await getChangelogEntries()

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Changelog</h1>
      <p className="mt-2 text-slate-600">All releases and updates to FastMotors.</p>

      {entries.length === 0 ? (
        <p className="mt-8 text-slate-500">No changelog entries yet.</p>
      ) : (
        <div className="mt-10 space-y-8 border-l border-slate-200 pl-6">
          {entries.map((entry) => {
            const version = getMetafieldValue(entry.metadata?.version)
            const date = getMetafieldValue(entry.metadata?.release_date)
            const details = getMetafieldValue(entry.metadata?.details)
            return (
              <div key={entry.id} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-brand-500 ring-4 ring-brand-100" />
                <div className="flex flex-wrap items-center gap-3">
                  <VersionBadge version={version} />
                  <ChangeTypeBadge changeType={entry.metadata?.change_type} />
                  {date && (
                    <span className="text-sm text-slate-400">
                      {new Date(date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  )}
                </div>
                {details && (
                  <div
                    className="prose prose-sm prose-slate mt-3 max-w-none"
                    dangerouslySetInnerHTML={{ __html: details }}
                  />
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}