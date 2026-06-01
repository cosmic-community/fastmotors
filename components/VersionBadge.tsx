interface VersionBadgeProps {
  version?: string
  className?: string
}

export default function VersionBadge({ version, className = '' }: VersionBadgeProps) {
  if (!version) return null
  return (
    <span
      className={`inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-200 ${className}`}
    >
      v{version}
    </span>
  )
}