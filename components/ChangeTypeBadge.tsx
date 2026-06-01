import { getMetafieldValue } from '@/lib/cosmic'

interface ChangeTypeBadgeProps {
  changeType?: unknown
}

const styles: Record<string, string> = {
  Added: 'bg-green-50 text-green-700 ring-green-200',
  Changed: 'bg-blue-50 text-blue-700 ring-blue-200',
  Fixed: 'bg-amber-50 text-amber-700 ring-amber-200',
  Removed: 'bg-red-50 text-red-700 ring-red-200',
  Deprecated: 'bg-orange-50 text-orange-700 ring-orange-200',
  Security: 'bg-purple-50 text-purple-700 ring-purple-200',
}

export default function ChangeTypeBadge({ changeType }: ChangeTypeBadgeProps) {
  const value = getMetafieldValue(changeType)
  if (!value) return null
  const style = styles[value] || 'bg-slate-50 text-slate-700 ring-slate-200'
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${style}`}
    >
      {value}
    </span>
  )
}