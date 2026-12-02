import Link from 'next/link'
import { formatDate, type Column } from '@/lib/columns'

export function ColumnCard({ column }: { column: Column }) {
  return (
    <Link href={`/column/${column.slug}`} className="group flex flex-col border-t-2 border-ink pt-6">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        {column.category && <span className="font-semibold text-brand">{column.category}</span>}
        <time dateTime={column.date}>{formatDate(column.date)}</time>
      </p>
      <h3 className="mt-3 text-xl leading-snug font-bold text-ink transition-colors group-hover:text-brand md:text-2xl">
        {column.title}
      </h3>
      <p className="mt-3 line-clamp-3 leading-relaxed text-muted-foreground">{column.summary}</p>
    </Link>
  )
}
