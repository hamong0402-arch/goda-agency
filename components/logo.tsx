import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-baseline gap-1.5 font-extrabold tracking-tight',
        inverted ? 'text-white' : 'text-ink',
        className,
      )}
    >
      <span className="text-[1.35em] leading-none">
        G<span className="text-brand">O</span>DA
      </span>
      <span
        className={cn(
          'text-[0.7em] font-semibold tracking-[0.18em]',
          inverted ? 'text-white/60' : 'text-muted-foreground',
        )}
      >
        AGENCY
      </span>
    </span>
  )
}
