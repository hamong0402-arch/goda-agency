import { linkProps } from '@/lib/link'
import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

type ContactButtonProps = {
  label: string
  variant?: 'primary' | 'outline'
  className?: string
  showPendingNote?: boolean
}

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-strong',
  outline: 'border border-ink bg-white text-ink hover:border-brand hover:text-brand',
}

const base =
  'inline-flex min-h-13 items-center justify-center gap-2 px-7 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand'

export function ContactButton({
  label,
  variant = 'primary',
  className,
  showPendingNote = false,
}: ContactButtonProps) {
  if (siteConfig.contactUrl) {
    return (
      <a
        href={siteConfig.contactUrl}
        className={cn(base, variants[variant], className)} {...linkProps(siteConfig.contactUrl)}>
        {label}
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </a>
    )
  }

  return (
    <span className="inline-flex flex-col items-start gap-3">
      <button
        type="button"
        disabled
        aria-describedby={showPendingNote ? 'contact-pending-note' : undefined}
        title="상담 접수 채널 준비 중"
        className={cn(
          base,
          'cursor-not-allowed border border-border bg-secondary text-muted-foreground',
          className,
        )}
      >
        {label}
        <span className="border border-current/40 px-2 py-0.5 text-[11px] leading-none font-medium">
          준비 중
        </span>
      </button>
      {showPendingNote && (
        <span id="contact-pending-note" className="text-sm text-muted-foreground">
          상담 접수 채널을 준비하고 있습니다. 곧 연결될 예정입니다.
        </span>
      )}
    </span>
  )
}
