import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { siteConfig } from "@/lib/site-config"
import { Faq } from "@/components/faq"

export const metadata: Metadata = {
  title: "사업자 블로그 컨설팅",
  description:
    "직접 사업을 운영하며 블로그로 고객을 만든 고다 에이전시가, 대표님이 직접 운영하는 블로그를 진단하고 설계합니다. 인테리어·학원·필라테스·스튜디오 등 지역 사업자를 위한 블로그 컨설팅입니다.",
}

const industries = "인테리어 · 건축 · 청소 · 학원 · 필라테스 · 스튜디오"

const forWhom = [
  {
    title: "대행비가 부담스러운 대표님",
    description: "매달 고정 비용을 쓰기보다, 방향을 제대로 잡고 블로그를 직접 운영하고 싶은 분",
  },
  {
    title: "써 봤는데 효과가 없었던 대표님",
    description: "글은 꾸준히 올렸는데 상담 문의가 늘지 않아, 무엇이 문제인지 알고 싶은 분",
  },
  {
    title: "우리 업체는 내가 제일 잘 안다는 대표님",
    description: "실력과 강점은 분명한데, 그걸 고객이 찾아 읽는 글로 바꾸는 방법을 알고 싶은 분",
  },
]

const topics = [
  {
    number: "01",
    title: "검색에서 발견되는가",
    description: "업체 이름을 모르는 고객이 검색했을 때, 우리 블로그를 만날 수 있는지 확인합니다.",
  },
  {
    number: "02",
    title: "고객이 찾는 말을 쓰는가",
    description: "지역과 업종에 맞춰, 고객이 실제로 검색하는 말과 블로그에 쓰고 있는 말이 같은지 봅니다.",
  },
  {
    number: "03",
    title: "선택할 이유가 보이는가",
    description: "'꼼꼼하다, 친절하다' 대신 우리 업체만의 판단 기준과 일하는 방식이 글에 드러나는지 봅니다.",
  },
  {
    number: "04",
    title: "상담 문의로 이어지는가",
    description: "블로그와 네이버 플레이스를 읽은 고객이 망설임 없이 문의할 수 있는 동선인지 점검합니다.",
  },
]

const products = [
  {
    stage: "진단",
    stageNote: "문제 발견",
    name: "진단 리포트",
    price: "15만 원",
    forWhom: "무엇이 문제인지부터 정확히 알고 싶은 대표님",
    result: "진단 리포트 1부 (접수 후 영업일 기준 7일 이내 전달)",
    sample: true,
    items: [
      "블로그 및 네이버 플레이스 진단",
      "경쟁 업체 3곳 비교 분석",
      "기존 키워드 및 콘텐츠 분석",
      "고객 선택 및 상담 전환 구조 진단",
      "블로그 제목 개선 예시 3개",
      "개선 우선순위 및 30일 기본 실천 계획",
      "대표자 종합 진단 의견",
    ],
  },
  {
    stage: "설계",
    stageNote: "전략 설계",
    name: "진단 + 1:1 컨설팅",
    price: "50만 원",
    forWhom: "방향과 전략을 세워 직접 운영하고 싶은 대표님",
    result: "진단 리포트 + 키워드 · 콘텐츠 설계안 + 맞춤 제목 20개",
    items: [
      "15만 원 진단 리포트 전체 포함",
      "2시간 1:1 컨설팅",
      "업체별 맞춤 키워드 발굴",
      "대형 키워드에서 파생되는 중소형 키워드 분석",
      "검색량 및 경쟁도 분석",
      "블로그 카테고리 및 콘텐츠 구조 설계",
      "경쟁 업체와의 차별화 전략",
      "맞춤 블로그 제목 20개",
      "한 달 콘텐츠 발행 계획 설계",
    ],
  },
  {
    stage: "실행 및 검증",
    stageNote: "1개월 코칭",
    name: "블로그 설계 + 1개월 운영 코칭",
    price: "100만 원",
    forWhom: "설계한 대로 실행하고, 결과까지 함께 확인하고 싶은 대표님",
    result: "설계안 + 4주 코칭 + 첨삭 8편 + 다음 달 운영 방향",
    featured: true,
    items: [
      "50만 원 컨설팅 전체 포함",
      "4주간 블로그 운영 코칭",
      "블로그 글 8편 첨삭",
      "제목 · 키워드 · 본문 · 상담 유도 문구 피드백",
      "발행 콘텐츠 반응 및 유입 분석",
      "운영 중 키워드 및 콘텐츠 전략 재조정",
      "코칭 종료 후 다음 달 운영 방향 제안",
    ],
  },
]

/** 상품 비교표: [항목, 진단, 컨설팅, 코칭] */
const compare: [string, boolean, boolean, boolean][] = [
  ["블로그 · 플레이스 진단", true, true, true],
  ["경쟁 업체 3곳 분석", true, true, true],
  ["기존 키워드 분석", true, true, true],
  ["개선 우선순위", true, true, true],
  ["제목 개선 예시 3개", true, true, true],
  ["30일 기본 실천 계획", true, true, true],
  ["맞춤 키워드 발굴", false, true, true],
  ["검색량 및 경쟁도 분석", false, true, true],
  ["블로그 카테고리 설계", false, true, true],
  ["업체 차별화 전략", false, true, true],
  ["한 달 콘텐츠 발행 계획", false, true, true],
  ["맞춤 블로그 제목 20개", false, true, true],
  ["2시간 1:1 컨설팅", false, true, true],
  ["4주간 운영 피드백", false, false, true],
  ["블로그 글 8편 첨삭", false, false, true],
  ["발행 후 반응 분석", false, false, true],
  ["키워드 및 콘텐츠 전략 재조정", false, false, true],
  ["다음 달 운영 방향 제안", false, false, true],
]

const steps = [
  { title: "컨설팅 신청", description: "업종과 블로그 주소, 지금의 고민을 남겨 주세요." },
  { title: "상품 안내", description: "신청 내용을 검토해 업체 상황에 맞는 상품을 안내해 드립니다." },
  { title: "블로그 진단", description: "블로그와 네이버 플레이스, 경쟁 업체 3곳을 함께 살펴봅니다." },
  { title: "컨설팅 · 코칭", description: "상품별 결과물을 전달하고, 진단 결과를 바탕으로 함께 실행합니다." },
]

const cases = [
  { title: "동네 상권 요식업", channels: "네이버 플레이스 3년 10개월", result: "리뷰 5,000개", own: true },
  { title: "지역 요식업", channels: "플레이스 콘텐츠", result: "플레이스 유입 731 → 2,895" },
  { title: "수도권 돌사진 스튜디오", channels: "블로그 + 인스타그램", result: "예약 건수 월 5배" },
]

const faq = [
  {
    q: "제 업종도 가능한가요?",
    a: "인테리어, 학원, 필라테스, 스튜디오처럼 고객이 검색하고 비교한 뒤 문의하는 업종이라면 같은 기준으로 진단합니다. 신청서에 업종을 적어 주시면 검토 후 가능 여부를 안내해 드립니다.",
  },
  {
    q: "어떤 상품을 골라야 할지 모르겠어요.",
    a: "신청서에서 '아직 결정 못함'을 선택해 주세요. 신청 내용을 검토해 업체 상황에 맞는 상품을 안내해 드립니다. 신청서 검토는 무료입니다.",
  },
  {
    q: "가격에 부가세가 포함되어 있나요?",
    a: "표시된 가격은 모두 부가세 별도입니다.",
  },
  {
    q: "직접 만나서 컨설팅하나요?",
    a: "컨설팅과 코칭은 비대면으로 진행합니다. 1개월 운영 코칭은 4주간 카카오톡으로 함께합니다.",
  },
  {
    q: "글을 대신 써 주지는 않나요?",
    a: "사업자 컨설팅은 대표님이 블로그를 직접 운영할 수 있도록 방향을 잡아 드리는 서비스입니다. 블로그 대행이 필요하시면 카카오톡이나 신청서로 따로 문의해 주세요. 업종과 상황을 보고 가능 여부를 안내해 드립니다.",
  },
  {
    q: "컨설팅을 받으면 상담 문의가 바로 늘어나나요?",
    a: "결과를 보장하지는 않습니다. 블로그는 글이 쌓이면서 효과가 나타나기 때문에, 대표님이 혼자서도 꾸준히 운영할 수 있는 구조를 잡아 드리는 데 집중합니다.",
  },
]

function Mark({ on }: { on: boolean }) {
  return on ? (
    <span className="font-bold text-brand" aria-label="포함">
      ●
    </span>
  ) : (
    <span className="text-muted-foreground/50" aria-label="미포함">
      —
    </span>
  )
}

export default function BusinessServicePage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-white pt-16 md:pt-[4.5rem]">
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-20 md:px-8 md:pt-28">
          <p className="text-sm font-semibold text-brand">사업자 블로그 컨설팅 · {industries}</p>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-6xl">
            블로그는 대표님이 직접.
            <br />
            <span className="text-brand">방향은 고다 에이전시가 잡아 드립니다.</span>
          </h1>

          <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              고다 에이전시는 직접 음식점을 운영하며 블로그 마케팅을 시작했습니다. 광고비를 써도 손님이 늘지 않던
              시기를 겪으며, 글이 노출되는 것과 고객이 업체를 선택하는 것은 다른 문제라는 걸 배웠습니다.
            </p>
            <p className="font-semibold text-ink">
              그 경험으로, 대표님이 혼자서도 상담 문의가 들어오는 블로그를 운영할 수 있게 방향을 잡아 드립니다.
            </p>
          </div>

          <div className="mt-10 max-w-3xl border-t-2 border-ink pt-6">
            <p className="text-sm text-muted-foreground">번화가가 아닌 동네 매장에서, 네이버 플레이스 3년 10개월</p>
            <p className="mt-1 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">리뷰 5,000개</p>
            <p className="mt-2 text-[15px] text-ink">고다 에이전시 대표가 지금도 직접 운영하고 있는 매장입니다.</p>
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
            <h2 className="text-3xl font-bold leading-tight text-ink md:text-5xl">이런 대표님을 위한 컨설팅입니다</h2>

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
              <span className="text-brand">사업자입니다.</span>
            </h2>
            <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-white/75">
              <p>
                광고비를 쓰고도 문의가 늘지 않는 답답함을 압니다. 매출이 떨어지면 어디서부터 손을 대야 할지 막막한
                마음도 압니다.
              </p>
              <p className="font-semibold text-white">
                그래서 조회수만 올리는 방법은 알려 드리지 않습니다. 동네 매장에서 리뷰 5,000개를 만들기까지 직접 겪은
                시행착오로, 대표님이 혼자서도 계속할 수 있는 구조를 잡아 드립니다.
              </p>
            </div>
            <p className="mt-8 text-sm text-white/60">고다 에이전시 대표 {siteConfig.company.representative}</p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <h2 className="text-3xl font-bold leading-tight text-ink md:text-5xl">
            상담 문의가 들어오는 블로그의
            <br />
            네 가지 기준을 점검합니다
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            업종은 달라도, 고객이 검색하고 비교한 뒤 문의하는 과정은 같습니다.
          </p>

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
              진단 → 설계 → 실행,
              <br />
              <span className="text-brand">필요한 단계까지만 고르시면 됩니다.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              진단으로 문제를 찾고, 컨설팅으로 전략을 세우고, 코칭으로 실행하며 검증합니다. 위 단계는 아래 단계를 모두
              포함합니다.
            </p>

            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {products.map((p, i) => (
                <article
                  key={p.name}
                  className={`flex flex-col bg-white p-7 ${p.featured ? "border-2 border-brand" : "border border-border"}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-bold text-brand">
                      STEP {i + 1} · {p.stage}
                    </p>
                    {p.featured && <span className="bg-brand px-2 py-0.5 text-xs font-bold text-white">추천</span>}
                  </div>
                  <h3 className="mt-3 text-xl font-bold leading-snug text-ink">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.forWhom}</p>
                  <p className="mt-6 text-3xl font-extrabold tracking-tight text-ink">
                    {p.price}
                    <span className="ml-1.5 text-sm font-medium text-muted-foreground">부가세 별도</span>
                  </p>
                  <ul className="mt-6 space-y-2 border-t border-border pt-6 text-[15px] leading-relaxed text-ink">
                    {p.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-brand">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <div className="bg-secondary px-4 py-3">
                      <p className="text-xs font-semibold text-muted-foreground">받으시는 결과물</p>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-ink">{p.result}</p>
                    </div>
                    {p.sample && (
                      <a
                        href="/services/business/report-sample"
                        className="mt-4 inline-flex text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-brand"
                      >
                        진단 리포트 샘플 보기 →
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <h3 className="mt-16 text-2xl font-bold text-ink md:text-3xl">상품별 제공 항목 한눈에 보기</h3>
            <div className="mt-6 bg-white p-4 md:p-8">
              <table className="w-full table-fixed border-collapse text-[13px] sm:text-[15px]">
                <colgroup>
                  <col className="w-[46%] sm:w-[52%]" />
                </colgroup>
                <thead>
                  <tr className="border-b-2 border-ink">
                    <th className="py-3 pr-2 text-left font-semibold text-ink">제공 항목</th>
                    {products.map((p) => (
                      <th key={p.stage} className="px-1 py-3 text-center align-bottom font-semibold leading-tight text-ink">
                        <span className="block text-brand">{p.stage}</span>
                        <span className="mt-0.5 block text-xs font-medium text-muted-foreground">{p.price}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compare.map(([label, a, b, c], i) => (
                    <tr
                      key={label}
                      className={`border-b ${i === 5 || i === 12 ? "border-ink/40" : "border-border"}`}
                    >
                      <td className="py-2.5 pr-2 leading-snug text-ink">{label}</td>
                      <td className="text-center">
                        <Mark on={a} />
                      </td>
                      <td className="text-center">
                        <Mark on={b} />
                      </td>
                      <td className="text-center">
                        <Mark on={c} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 space-y-1 text-[15px] leading-relaxed text-ink">
              <p>
                <strong>신청서 검토는 무료</strong>이며, 진단 리포트부터 유료로 진행됩니다. 모든 가격은 부가세 별도입니다.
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
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            고다 에이전시 대표가 직접 운영하거나 함께 운영한 사업자의 실제 성과입니다.
          </p>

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
              고객이 먼저 찾는 업체에는,
              <br />
              <span className="text-brand">설계된 블로그가 있습니다.</span>
            </h2>
            <p className="mt-7 max-w-2xl leading-relaxed text-white/70">
              업종과 지금 블로그의 고민을 알려 주세요. 신청 내용을 검토해 맞는 상품을 안내해 드립니다.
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
