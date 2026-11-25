import { ArrowRight } from 'lucide-react'

const capabilities = ['브랜드 블로그', '콘텐츠 전략', '검색 마케팅', '성과 분석']

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 pt-28 pb-10 md:px-8 md:pt-40 md:pb-14">
        <p className="text-sm font-semibold text-brand md:text-[15px]">
          브랜드 콘텐츠 마케팅 에이전시 · GODA AGENCY
        </p>
        <h1
          id="hero-title"
          className="mt-5 text-[1.75rem] leading-[1.35] font-extrabold tracking-[-0.03em] text-balance text-ink sm:text-[2.625rem] md:mt-7 md:text-[3.25rem] md:leading-[1.25] lg:text-[3.875rem] lg:leading-[1.22]"
        >
          블로그에 시간과 돈을 쓰는데,
          <br />
          <span className="text-brand">왜 고객은 늘지 않을까요?</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:mt-8 md:text-xl">
          글을 꾸준히 발행하는데 기대했던 성과가 보이지 않습니다.<br /><br /> '우리 블로그는 도대체 무엇이 문제일까?'<br /><br /> 글이 부족한 걸까요? 검색 노출이 안 되는 걸까요?<br /> 아니면 고객이 우리를 선택할 이유가 안 보이는 걸까요?<br /><br /> 고다 에이전시는 글을 더 쓰기 전에, 지금 무엇이 문제인지부터 봅니다.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row md:mt-12">
          <a
            href="#process"
            className="inline-flex min-h-13 items-center justify-center gap-2 bg-brand px-7 text-[15px] font-semibold text-white transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            블로그 진단 알아보기
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#services"
            className="inline-flex min-h-13 items-center justify-center border border-ink bg-white px-7 text-[15px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            서비스 살펴보기
          </a>
        </div>

        <ul
          aria-label="주요 서비스 분야"
          className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-sm font-medium text-muted-foreground md:mt-16"
        >
          {capabilities.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
