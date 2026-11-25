import { cn } from '@/lib/utils'

export function SectionLabel({
  index,
  label,
  className,
}: {
  index: string
  label: string
  className?: string
}) {
  return (
    <p
      className={cn(
        'flex items-center gap-2 text-[13px] font-semibold tracking-wide text-muted-foreground uppercase',
        className,
      )}
    >
      <span className="text-ink">{index}</span>
      <span aria-hidden="true">/</span>
      <span>{label}</span>
    </p>
  )
}
