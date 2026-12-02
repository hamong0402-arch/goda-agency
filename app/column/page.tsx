import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ColumnCard } from '@/components/column-card'
import { getColumns } from '@/lib/columns'

export const metadata: Metadata = {
  title: '칼럼',
  description: '고다 에이전시가 블로그를 설계하고 운영하며 확인한 기준을 매주 기록합니다.',
}

export default function ColumnPage() {
  const columns = getColumns()

  return (
    <>
      <SiteHeader />

      <main className="bg-white pt-16 md:pt-[4.5rem]">
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-20 md:px-8 md:pb-28 md:pt-28">
          <p className="text-sm font-semibold text-brand">칼럼</p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink md:text-6xl">
            블로그를 설계하며
            <br />
            <span className="text-brand">확인한 기준을 기록합니다.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            매주 한 편, 전문직과 사업자의 블로그를 운영하며 직접 확인한 내용을 씁니다.
          </p>

          {columns.length > 0 ? (
            <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {columns.map((c) => (
                <ColumnCard key={c.slug} column={c} />
              ))}
            </div>
          ) : (
            <div className="mt-14 border-y border-border py-20 text-center">
              <p className="text-xl font-bold text-ink">첫 번째 칼럼을 준비하고 있습니다.</p>
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
