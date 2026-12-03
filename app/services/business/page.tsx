import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { siteConfig } from "@/lib/site-config"
import { Faq } from "@/components/faq"

const faq = [
  {
    q: "어떤 상품을 골라야 할지 모르겠어요.",
    a: "신청서에서 '아직 결정 못함'을 선택해 주세요. 신청 내용을 검토해 가게 상황에 맞는 상품을 안내해 드립니다. 신청서 검토는 무료입니다.",
  },
  {
    q: "가격에 부가세가 포함되어 있나요?",
    a: "표시된 가격은 부가세 별도입니다.",
  },
  {
    q: "직접 만나서 컨설팅하나요?",
    a: "컨설팅과 코칭은 비대면으로 진행합니다. 1개월 운영 코칭은 4주간 카카오톡으로 함께합니다.",
  },
  {
    q: "글을 대신 써 주지는 않나요?",
    a: "사업자 컨설팅은 사장님이 직접 운영할 수 있도록 방향을 잡아 드리는 서비스입니다. 블로그 대행이 필요하시면 카카오톡이나 신청서로 따로 문의해 주세요. 업종과 상황을 보고 가능 여부를 안내해 드립니다.",
  },
  {
    q: "컨설팅을 받으면 손님이 바로 늘어나나요?",
    a: "결과를 보장하지는 않습니다. 블로그는 글이 쌓이면서 효과가 나타나기 때문에, 혼자서도 꾸준히 운영할 수 있는 구조를 잡아 드리는 데 집중합니다.",
  },
]

export const metadata: Metadata = {
  title: "사업자 블로그 컨설팅",
  description:
    "직접 가게를 운영해 본 고다 에이전시가 사장님의 블로그 방향을 잡아 드립니다. 대행 없이 직접 운영하고 싶은 사업자를 위한 블로그 컨설팅입니다.",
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

const products = [
  {
    name: "블로그 · 플레이스 진단 리포트",
    price: "15만 원",
    forWhom: "무엇이 문제인지부터 알고 싶은 사장님",
    sample: true,
    items: [
      "블로그와 네이버 플레이스 현재 상태 점검",
      "키워드 구조 방향과 경쟁 업체 비교",
      "맞춤 제목 개선 예시와 30일 개선 계획",
      "접수 후 영업일 기준 7일 이내 전달",
    ],
  },
  {
    name: "진단 + 1:1 컨설팅",
    price: "50만 원",
    forWhom: "방향만 잡아 주면 직접 해 보겠다는 사장님",
    items: [
      "진단 리포트 포함",
      "2시간 1:1 컨설팅으로 진단 결과 함께 검토",
      "검색량을 조사한 키워드 발굴",
      "우리 가게 키워드와 먼저 써야 할 글 주제 확정",
      "플레이스 소개글 · 사진 개선 방향 정리",
    ],
  },
  {
    name: "블로그 설계 + 1개월 운영 코칭",
    price: "100만 원",
    forWhom: "혼자서도 굴러가는 블로그를 만들고 싶은 사장님",
    featured: true,
    items: [
      "진단 + 1:1 컨설팅 포함",
      "키워드 구조와 한 달 발행 계획 설계",
      "4주간 카카오톡 운영 코칭",
      "사장님이 쓴 글 8편 직접 첨삭",
      "4주차 점검으로 다음 달 방향 재설계",
    ],
  },
]

const steps = [
  { title: "컨설팅 신청", description: "가게 정보와 블로그 주소, 고민을 남겨 주세요." },
  { title: "상품 안내", description: "신청 내용을 검토해 가게에 맞는 상품을 안내해 드립니다." },
  { title: "블로그 진단", description: "현재 블로그와 플레이스, 경쟁 가게를 함께 살펴봅니다." },
  { title: "컨설팅 · 코칭", description: "진단 결과를 바탕으로 키워드와 글쓰기 방향을 함께 정리합니다." },
]

const cases = [
  { title: "동네 상권 요식업", channels: "네이버 플레이스 3년 10개월", result: "리뷰 5,000개", own: true },
  { title: "지역 요식업", channels: "플레이스 콘텐츠", result: "플레이스 유입 731 → 2,895" },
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
            <span className="text-brand">방향은 고다 에이전시가 잡아 드립니다.</span>
          </h1>

          <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              고다 에이전시는 직접 음식점을 운영하며 블로그 마케팅을 시작했습니다. 광고비를 써도 손님이 늘지 않던
              시기를 겪으며, 글이 노출되는 것과 손님이 가게를 선택하는 것은 다른 문제라는 걸 배웠습니다.
            </p>
            <p className="font-semibold text-ink">
              그 경험으로, 사장님이 혼자서도 손님이 찾아오는 블로그를 운영할 수 있게 방향을 잡아 드립니다.
            </p>
          </div>

          <div className="mt-10 max-w-3xl border-t-2 border-ink pt-6">
            <p className="text-sm text-muted-foreground">번화가가 아닌 동네 매장에서, 네이버 플레이스 3년 10개월</p>
            <p className="mt-1 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">리뷰 5,000개</p>
            <p className="mt-2 text-[15px] text-ink">고다 에이전시가 지금도 직접 운영하고 있는 매장입니다.</p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={siteConfig.businessContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center bg-brand px-7 py-4 font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              사업자 블로그 컨설팅 신청 →
            </a>
            <a
              href="#cases"
              className="inline-flex justify-center border border-ink px-7 py-4 font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              운영 사례 보기
            </a>
          </div>
        </section>

        <section className="bg-secondary py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-bold leading-tight text-ink md:text-5xl">이런 사장님을 위한 컨설팅입니다</h2>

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

        <section className="bg-ink py-20 text-white md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
              저도 매달 임대료와 인건비를 내는
              <br />
              <span className="text-brand">사장입니다.</span>
            </h2>
            <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-white/75">
              <p>
                광고비를 쓰고도 손님이 늘지 않는 답답함을 압니다. 매출이 떨어지면 어디서부터 손을 대야 할지 막막한
                마음도 압니다.
              </p>
              <p className="font-semibold text-white">
                그래서 조회수만 올리는 방법은 알려 드리지 않습니다. 동네 매장에서 리뷰 5,000개를 만들기까지 직접 겪은
                시행착오로, 사장님이 혼자서도 계속할 수 있는 구조를 잡아 드립니다.
              </p>
            </div>
            <p className="mt-8 text-sm text-white/60">고다 에이전시 대표 {siteConfig.company.representative}</p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <h2 className="text-3xl font-bold leading-tight text-ink md:text-5xl">손님이 찾아오는 블로그의<br />네 가지 기준을 점검합니다</h2>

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
            <h2 className="text-3xl font-bold leading-tight text-ink md:text-5xl">
              필요한 만큼만,
              <br />
              <span className="text-brand">세 가지 중에 고르시면 됩니다.</span>
            </h2>

            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {products.map((p) => (
                <article
                  key={p.name}
                  className={`flex flex-col bg-white p-7 ${p.featured ? "border-2 border-brand" : "border border-border"}`}
                >
                  {p.featured && <p className="mb-3 text-sm font-bold text-brand">추천</p>}
                  <h3 className="text-xl font-bold leading-snug text-ink">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.forWhom}</p>
                  <p className="mt-6 text-3xl font-extrabold tracking-tight text-ink">{p.price}</p>
                  <ul className="mt-6 space-y-2 border-t border-border pt-6 text-[15px] leading-relaxed text-ink">
                    {p.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-brand">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {p.sample && (
                    <a
                      href="/services/business/report-sample"
                      className="mt-6 inline-flex self-start text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-brand"
                    >
                      리포트 샘플 보기 →
                    </a>
                  )}
                </article>
              ))}
            </div>
            <div className="mt-6 space-y-1 text-[15px] leading-relaxed text-ink">
              <p>
                <strong>신청서 검토는 무료</strong>이며, 진단 리포트부터 유료로 진행됩니다. (부가세 별도)
              </p>
              <p className="text-muted-foreground">
                신청서에서 원하는 상품을 선택해 주세요. 아직 정하지 못하셨다면 &lsquo;아직 결정 못함&rsquo;을 고르시면 맞는
                상품을 안내해 드립니다.
              </p>
            </div>

            <h3 className="mt-20 text-2xl font-bold text-ink md:text-3xl">신청부터 코칭까지, 이렇게 진행됩니다</h3>
            <ol className="mt-8 grid gap-4 md:grid-cols-4">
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

        <section id="cases" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
          <h2 className="text-3xl font-bold leading-tight text-ink md:text-5xl">현장에서 만든 결과</h2>

          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {cases.map((c) => (
              <li
                key={c.title}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border border-border px-6 py-5"
              >
                <span>
                  {"own" in c && c.own && (
                    <span className="mr-2 bg-brand px-2 py-0.5 align-middle text-xs font-bold text-white">직접 운영</span>
                  )}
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

        <Faq items={faq} className="bg-secondary" />

        <section className="bg-ink py-20 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-bold leading-tight md:text-5xl">
              손님이 찾아오는 가게에는,
              <br />
              <span className="text-brand">설계된 블로그가 있습니다.</span>
            </h2>
            <p className="mt-7 max-w-2xl leading-relaxed text-white/70">
              가게 정보와 지금 블로그의 고민을 알려 주세요. 신청 내용을 검토해 맞는 상품을 안내해 드립니다.
            </p>
            <p className="mt-5 text-sm text-white/60">신청서 검토 무료 · 영업일 기준 7일 이내 회신</p>
            <a
              href={siteConfig.businessContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex bg-brand px-7 py-4 font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              사업자 블로그 컨설팅 신청 →
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
