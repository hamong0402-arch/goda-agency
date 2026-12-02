import Link from 'next/link'
import { ColumnCard } from '@/components/column-card'
import { Reveal } from '@/components/reveal'
import { getColumns } from '@/lib/columns'

/** 홈에 최신 칼럼 3편을 보여 줍니다. 칼럼이 하나도 없으면 섹션 자체를 숨깁니다. */
export function LatestColumns() {
  const columns = getColumns().slice(0, 3)
  if (columns.length === 0) return null

  return (
    <section id="column" aria-labelledby="column-title" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="column-title"
            className="text-[1.75rem] leading-snug font-bold tracking-tight md:text-[2.75rem] md:leading-[1.3]"
          >
            매주 한 편,
            <br />
            <span className="text-brand">설계의 기준을 기록합니다.</span>
          </h2>
          <Link href="/column" className="font-semibold text-ink hover:text-brand">
            칼럼 전체 보기 →
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {columns.map((c) => (
            <ColumnCard key={c.slug} column={c} />
          ))}
        </div>
      </div>
    </section>
  )
}
