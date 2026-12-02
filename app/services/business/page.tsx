import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "사업자 블로그 컨설팅",
  description:
    "직접 가게를 운영해 본 고다가 사장님의 블로그 방향을 잡아 드립니다. 대행 없이 직접 운영하고 싶은 사업자를 위한 블로그 컨설팅입니다.",
}

const forWhom = [
  {
    title: "대행비가 부담스러운 사장님",
    description: "매달 고정 비용을 쓰기보다, 방향을 제대로 잡고 직접 운영하고 싶은 분",
  },
  {
    title: "써봤는데 효과가 없었던 사장님",
    description: "글은 꾸준히 올렸는데 손님도 문의도 늘지 않아, 무엇이 문제인지 알고 싶은 분",
  },
  {
    title: "내 가게는 내가 제일 잘 안다는 사장님",
    description: "가게의 강점은 분명한데, 그걸 손님이 찾는 글로 바꾸는 방법을 알고 싶은 분",
  },
]

const topics = [
  {
    number: "01",
    title: "지금 블로그 진단",
    description: "어디서 막혀 있는지부터 봅니다. 검색에 안 걸리는지, 들어와도 선택할 이유가 안 보이는지 확인합니다.",
  },
  {
    number: "02",
    title: "우리 가게 키워드 정하기",
    description: "상권과 업종에 맞춰, 손님이 실제로 검색하는 키워드와 먼저 써야 할 주제를 정리해 드립니다.",
  },
  {
    number: "03",
    title: "선택받는 글의 구조",
    description: "'맛있다, 친절하다' 대신 우리 가게만의 이유가 보이는 글을 쓰는 방법을 알려 드립니다.",
  },
  {
    number: "04",
    title: "네이버 플레이스 점검",
    description: "플레이스 정보와 사진, 소개 문구를 점검하고 블로그와 함께 노출되도록 개선할 부분을 짚어 드립니다.",
  },
]

const steps = [
  { title: "컨설팅 신청", description: "가게 정보와 블로그 주소, 고민을 남겨 주세요." },
  { title: "블로그 진단", description: "현재 블로그와 경쟁 가게를 함께 살펴봅니다." },
  { title: "대면 컨설팅", description: "직접 만나 진단 결과와 키워드, 글쓰기 방향을 함께 정리합니다." },
  { title: "기간 내 점검", description: "컨설팅 기간 동안 사장님의 운영 상황을 함께 보며 방향을 다듬습니다." },
]

const cases = [
  { title: "고다가 직접 운영하는 동네 음식점", channels: "네이버 플레이스 3년 10개월", result: "리뷰 5,000개" },
  { title: "지역 음식점", channels: "플레이스 콘텐츠", result: "유입 지표 731 → 2,895" },
  { title: "수도권 돌사진 스튜디오", channels: "블로그 + 인스타그램", result: "예약 건수 월 5배" },
]

export default function BusinessServicePage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-white pt-16 md:pt-[4.5rem]">
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-20 md:px-8 md:pt-28">
          <p className="text-sm font-semibold text-brand">사업자 블로그 컨설팅</p>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-6xl">
            블로그는 사장님이 직접.
            <br />
            <span className="text-brand">방향은 고다가 잡아 드립니다.</span>
          </h1>

          <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              고다는 직접 음식점을 운영하며 블로그 마케팅을 시작했습니다. 광고비를 써도 손님이 늘지 않던
              시기를 겪으며, 글이 노출되는 것과 손님이 가게를 선택하는 것은 다른 문제라는 걸 배웠습니다.
            </p>
            <p className="font-semibold text-ink">
              그 경험으로, 사장님이 혼자서도 손님이 찾아오는 블로그를 운영할 수 있게 방향을 잡아 드립니다.
            </p>
          </div>

          <div className="mt-10 max-w-3xl border-t-2 border-ink pt-6">
            <p className="text-sm text-muted-foreground">번화가가 아닌 동네 매장에서, 네이버 플레이스 3년 10개월</p>
            <p className="mt-1 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">리뷰 5,000개</p>
            <p className="mt-2 text-[15px] text-ink">고다가 지금도 직접 운영하고 있는 매장입니다.</p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={siteConfig.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center bg-brand px-7 py-4 font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              사업자 블로그 컨설팅 신청하기 →
            </a>
            <a
              href={siteConfig.kakaoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center border border-ink px-7 py-4 font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              카카오톡으로 문의하기
            </a>
          </div>
        </section>

        <section className="bg-secondary py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="text-sm font-semibold text-brand">FOR WHOM</p>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-ink md:text-5xl">이런 사장님께 맞습니다</h2>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {forWhom.map((item) => (
                <article key={item.title} className="border-t-2 border-ink pt-7">
                  <h3 className="text-xl font-bold leading-snug text-ink">{item.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="text-sm font-semibold text-brand">WHAT WE COVER</p>
          <h2 className="mt-5 text-3xl font-bold leading-tight text-ink md:text-5xl">컨설팅에서 다루는 것</h2>

          <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {topics.map((item) => (
              <article key={item.number} className="border-t border-ink pt-7">
                <p className="text-sm font-bold text-brand">{item.number}</p>
                <h3 className="mt-3 text-2xl font-bold text-ink">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-secondary py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="text-sm font-semibold text-brand">HOW IT WORKS</p>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-ink md:text-5xl">진행 방식</h2>
            <p className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
              <span className="bg-ink px-3 py-1.5 text-white">기간제</span>
              <span className="bg-ink px-3 py-1.5 text-white">대면 진행</span>
            </p>

            <ol className="mt-12 grid gap-4 md:grid-cols-4">
              {steps.map((step, i) => (
                <li key={step.title} className="bg-white p-6">
                  <p className="text-sm font-bold text-brand">STEP {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-lg font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="text-sm font-semibold text-brand">CASES</p>
          <h2 className="mt-5 text-3xl font-bold leading-tight text-ink md:text-5xl">사업자 운영 사례</h2>

          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {cases.map((c) => (
              <li
                key={c.title}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border border-border px-6 py-5"
              >
                <span>
                  <span className="text-lg font-semibold text-ink">{c.title}</span>
                  <span className="ml-2 text-sm text-muted-foreground">{c.channels}</span>
                </span>
                <span className="text-lg font-bold text-ink">{c.result}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 border-l-4 border-brand bg-secondary px-6 py-5">
            <p className="font-semibold text-ink">직접 운영할 시간이 없으신가요?</p>
            <p className="mt-1 leading-relaxed text-muted-foreground">
              블로그 대행이 필요한 사업자분은 카카오톡이나 상담 신청서로 별도 문의해 주세요. 업종과 상황을 보고
              가능 여부를 안내해 드립니다.
            </p>
          </div>
        </section>

        <section className="bg-ink py-20 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-bold leading-tight md:text-5xl">
              우리 가게 블로그,
              <br />
              <span className="text-brand">어디서부터 바꿔야 할까요?</span>
            </h2>
            <p className="mt-7 max-w-2xl leading-relaxed text-white/70">
              가게 정보와 지금 블로그의 고민을 알려 주세요. 진단 후 컨설팅 방향을 안내해 드립니다.
            </p>
            <p className="mt-5 text-sm text-white/60">최초 진단 무료 · 영업일 기준 7일 이내 회신</p>
            <a
              href={siteConfig.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex bg-brand px-7 py-4 font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              사업자 블로그 컨설팅 신청하기 →
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
