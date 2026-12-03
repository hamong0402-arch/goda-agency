import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

const targets = ['변호사', '법무법인', '병원', '한의원', '세무', '노무']

const proofs = [
  { value: '0 → 15건', label: '블로그 개설 3개월 만에 월 수임 문의' },
  { value: '수임 5건', label: '블로그 하나로 만든 이혼 사건 수임' },
  { value: '이름 검색', label: '형사 법무법인 네이버 유입의 대부분' },
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 pt-28 pb-12 md:px-8 md:pt-40 md:pb-16">
        <p className="text-sm font-semibold text-brand md:text-[15px]">{targets.join(' · ')}</p>
        <h1
          id="hero-title"
          className="mt-5 text-[1.75rem] leading-[1.35] font-extrabold tracking-[-0.03em] text-balance text-ink sm:text-[2.625rem] md:mt-7 md:text-[3.25rem] md:leading-[1.25] lg:text-[3.875rem] lg:leading-[1.22]"
        >
          전문직의 상담 문의를 만드는
          <br />
          <span className="text-brand">콘텐츠 마케팅</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:mt-8 md:text-xl">
          15년차 제품 설계자 출신이, 블로그를 밑바닥부터 설계합니다.
          <br />
          블로그부터 유튜브·스레드까지, 대표님의 이름이 검색되도록.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row md:mt-12">
          <a
            href={siteConfig.contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-13 items-center justify-center gap-2 bg-brand px-7 text-[15px] font-semibold text-white transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            전문직 블로그 진단 신청
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#portfolio"
            className="inline-flex min-h-13 items-center justify-center border border-ink bg-white px-7 text-[15px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            운영 사례 보기
          </a>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          최초 진단 무료 · 영업일 7일 이내 회신 · 계약 권유 없이 진단만 받으셔도 됩니다
        </p>

        <dl className="mt-12 grid border-t-2 border-ink sm:grid-cols-3 md:mt-16">
          {proofs.map((p) => (
            <div
              key={p.label}
              className="flex items-baseline justify-between gap-4 border-b border-border py-4 sm:flex-col-reverse sm:items-start sm:justify-end sm:gap-1 sm:border-b-0 sm:py-6 sm:pr-6"
            >
              <dt className="text-sm text-muted-foreground">{p.label}</dt>
              <dd className="shrink-0 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
