import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { formatDate, getColumn, getColumns } from '@/lib/columns'
import { siteConfig } from '@/lib/site-config'

export const dynamicParams = false

// 정적 사이트는 글이 0편이면 빌드가 멈추므로, 그때만 빈 자리(404로 처리)를 하나 둡니다.
const EMPTY = '_empty'

export function generateStaticParams() {
  const slugs = getColumns().map((c) => ({ slug: c.slug }))
  return slugs.length > 0 ? slugs : [{ slug: EMPTY }]
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const column = getColumn((await params).slug)
  if (!column) return {}
  return {
    title: column.title,
    description: column.summary,
    openGraph: { type: 'article', title: column.title, description: column.summary, publishedTime: column.date },
  }
}

export default async function ColumnPostPage({ params }: Props) {
  const column = getColumn((await params).slug)
  if (!column) notFound()

  return (
    <>
      <SiteHeader />

      <main className="bg-white pt-16 md:pt-[4.5rem]">
        <article className="mx-auto max-w-3xl px-5 pb-20 pt-16 md:px-8 md:pt-24">
          <Link href="/column" className="text-sm font-semibold text-muted-foreground hover:text-brand">
            ← 칼럼 목록
          </Link>
          <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            {column.category && <span className="font-semibold text-brand">{column.category}</span>}
            <time dateTime={column.date}>{formatDate(column.date)}</time>
          </p>
          <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-ink md:text-5xl md:leading-[1.2]">
            {column.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{column.summary}</p>

          <div
            className="column-body mt-10 border-t-2 border-ink pt-10"
            dangerouslySetInnerHTML={{ __html: column.html }}
          />

          <p className="mt-14 text-sm text-muted-foreground">글 · 고다 에이전시 대표 {siteConfig.company.representative}</p>
        </article>

        <section className="bg-ink py-16 text-white md:py-20">
          <div className="mx-auto max-w-3xl px-5 md:px-8">
            <p className="text-2xl leading-snug font-bold md:text-3xl">
              우리 블로그에도 적용해 보고 싶다면,
              <br />
              <span className="text-brand">지금 구조부터 진단해 드립니다.</span>
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={siteConfig.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center bg-brand px-6 py-4 font-semibold text-white transition-colors hover:bg-brand-strong"
              >
                전문직 블로그 진단 신청 →
              </a>
              <a
                href={siteConfig.businessContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center border border-white/50 px-6 py-4 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
              >
                사업자 블로그 컨설팅 신청 →
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
