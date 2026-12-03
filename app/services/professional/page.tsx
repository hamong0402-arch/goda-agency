import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { siteConfig } from "@/lib/site-config"
import { Process } from "@/components/sections/process"
import { Faq } from "@/components/faq"
import { ProDiagnosisTiers } from "@/components/pro-diagnosis-tiers"

const faq = [
  {
    q: "무료 진단에서는 무엇을 받나요?",
    a: "최근 게시글 20편 분석, 핵심 문제점 3가지, 기존 키워드 활용 진단, 제목 개선 예시 3개, 개선 방향, 그리고 대표님께 맞는 운영 방식을 안내해 드립니다. 경쟁 분석, 맞춤 키워드 발굴, 검색량 · 경쟁도 분석은 따로 리포트로 드리지 않고, 계약 후 운영하면서 바로 반영합니다. 블로그를 처음 시작하시는 경우에는 진단할 글이 없으니, 계약 후 블로그 개설과 기본 세팅(프로필 · 카테고리 · 상담 안내)부터 함께 진행합니다.",
  },
  {
    q: "비용은 얼마인가요?",
    a: "분야와 지역, 함께 운영할 채널에 따라 달라져 상담 때 안내해 드립니다. 최초 블로그 진단은 무료입니다.",
  },
  {
    q: "최소 계약 기간이 있나요?",
    a: "최소 3개월입니다. 블로그 글은 쌓이면서 검색 결과에 자리를 잡기 때문에, 노출과 문의 변화는 보통 2~3개월 이후부터 확인됩니다.",
  },
  {
    q: "대표님이 따로 시간을 많이 내야 하나요?",
    a: "별도 인터뷰는 없습니다. 계약 후 보내 드리는 자료 요청서를 채워 주시고, 사진 촬영 일정만 맞춰 주시면 됩니다. 운영 초기에 첫 초안만 확인해 주시면, 이후에는 맞춘 방향대로 발행합니다.",
  },
  {
    q: "글 내용이 마음에 들지 않으면 수정할 수 있나요?",
    a: "운영 초기에 첫 초안을 카카오톡으로 보내 드리며, 수정은 3회까지 가능합니다. 이렇게 맞춘 톤과 방향으로 이후 글을 발행합니다.",
  },
  {
    q: "변호사·의료 광고 규정은 괜찮나요?",
    a: "직역별 광고 규정을 확인하며 작성합니다.",
  },
  {
    q: "성과를 보장하나요?",
    a: "성과를 보장하지는 않습니다. 대신 매달 월간 리포트로 유입 키워드와 글별 반응을 공유하고, 결과를 보고 다음 달 운영 방향을 다시 설계합니다.",
  },
  {
    q: "블로그 말고 플레이스도 봐 주나요?",
    a: "운영 시작 시 네이버 플레이스를 한 번 점검해, 블로그와 함께 상담으로 이어지도록 개선할 부분을 정리해 드립니다.",
  },
]

export const metadata: Metadata = {
  title: "전문직 마케팅 대행",
  description:
    "15년차 제품 설계자 출신이 변호사·법무법인·병원 등 전문직의 블로그를 밑바닥부터 설계하고, 유튜브·스레드까지 함께 운영합니다.",
}

const fields = [
  {
    name: "변호사 · 법무법인",
    who: "사건 유형과 지역으로 변호사를 찾는 의뢰인",
    example: "수원 이혼 재산분할 · 음주운전 초범 처벌",
  },
  {
    name: "병원 · 한의원",
    who: "증상과 치료 방법으로 병원을 고르는 환자",
    example: "허리디스크 비수술 치료 · 교통사고 한의원",
  },
  {
    name: "세무사",
    who: "세금 문제가 생겨 믿을 만한 세무사를 찾는 대표님",
    example: "종합소득세 경정청구 · 개인사업자 법인 전환",
  },
  {
    name: "노무사",
    who: "해고·임금 문제로 급하게 상담처를 찾는 근로자와 사업주",
    example: "부당해고 구제신청 · 체불임금 진정",
  },
]

const channels = [
  {
    name: "블로그",
    badge: "기본 · 월 20편",
    description:
      "검색에서 발견되고 상담으로 이어지는 기반입니다. 키워드 구조부터 설계해 첫 달 30편, 이후 매달 20편을 발행합니다.",
  },
  {
    name: "유튜브",
    badge: "함께 운영 가능",
    description:
      "블로그에서 반응이 확인된 주제를 영상으로 넓힙니다. 대표님의 얼굴과 말투가 보이면, 상담 전에 신뢰가 먼저 생깁니다.",
  },
  {
    name: "스레드",
    badge: "함께 운영 가능",
    description:
      "짧은 글로 대표님의 관점과 이름을 자주 노출합니다. 검색하기 전부터 기억에 남는 전문가가 되도록 돕습니다.",
  },
]

const roadmap = [
  {
    when: "1개월차",
    title: "기반 설계",
    items: ["경쟁 전문가 분석", "분야별 키워드 구조 설계", "강점과 차별점 정리", "첫 달 30편 발행"],
  },
  {
    when: "2~3개월차",
    title: "검색 접점 확대",
    items: ["유입 키워드 분석", "세부 분야 키워드 확장", "상담까지의 동선 점검"],
  },
  {
    when: "4~6개월차",
    title: "상담 전환 개선",
    items: ["반응 좋은 주제 강화", "전문성 · 사례 콘텐츠 축적", "들어온 문의 유형 분석"],
  },
  {
    when: "7~12개월차",
    title: "이름이 검색되는 브랜드",
    items: ["대표님 이름 검색 확대", "핵심 분야 집중", "기존 글 개선 · 채널 확장"],
  },
]

const problems = [
  {
    number: "01",
    title: "비슷한 설명이 반복되고 있습니다.",
    description:
      "법률·의료·세무 정보를 성실하게 전달하지만, 정작 이 전문가를 선택해야 하는 이유는 잘 드러나지 않는 경우가 많습니다.",
  },
  {
    number: "02",
    title: "조회수는 있지만 상담으로 이어지지 않습니다.",
    description:
      "정보를 찾는 방문자와 실제 상담을 고민하는 고객은 다를 수 있습니다. 검색 의도와 콘텐츠 구성을 함께 살펴야 합니다.",
  },
  {
    number: "03",
    title: "전문성이 글에서 충분히 느껴지지 않습니다.",
    description:
      "경력과 업무 분야를 나열하는 것만으로는 문제를 바라보는 관점과 실제 일하는 방식을 전달하기 어렵습니다.",
  },
]

const process = [
  {
    number: "01",
    title: "강점 설계",
    description:
      "전문 분야, 주요 고객, 상담 과정을 검토해 수많은 전문가 중 이 사람을 선택해야 하는 이유를 먼저 정의합니다.",
  },
  {
    number: "02",
    title: "키워드 구조 설계",
    description:
      "'지역 + 분야 + 세부 고민'처럼 고객이 실제로 검색하는 단위로 키워드를 쪼개고, 발행 순서를 짭니다.",
  },
  {
    number: "03",
    title: "신뢰의 동선 설계",
    description:
      "전문 용어 나열 대신 고객이 겪는 상황으로, 판단 기준과 일하는 방식이 보이도록 쓰고 상담 창구까지 연결합니다. 직역별 광고 규정도 지킵니다.",
  },
  {
    number: "04",
    title: "발행 후 재설계",
    description:
      "검색 유입과 글별 반응을 보고, 잘된 구조는 키우고 아쉬운 구조는 다음 달에 다시 짭니다.",
  },
]

export default function ProfessionalServicePage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-white pt-16 md:pt-[4.5rem]">
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-20 md:px-8 md:pt-28">
          <p className="text-sm font-semibold text-brand">
            변호사 · 법무법인 · 병원 · 한의원 · 세무 · 노무
          </p>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-6xl">
            전문성은 이미 갖추고 있습니다.
            <br />
            <span className="text-brand">
              문제는 어떻게 전달하느냐입니다.
            </span>
          </h1>

          <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              의뢰인도, 환자도, 대표님도 문제가 생기면 먼저 검색합니다.
              그리고 여러 전문가의 글을 읽으며 누구에게
              상담을 요청할지 고민합니다.
            </p>
            <p>
              이때 필요한 것은 어려운 용어를 많이 사용한 글이 아닙니다.
              자신의 문제를 이해하고 있다는 확신,
              그리고 믿고 상담할 수 있겠다는 신뢰입니다.
            </p>
            <p className="font-semibold text-ink">
              고다 에이전시는 전문 지식뿐 아니라 전문가의 판단 기준과
              일하는 방식이 전달되는 블로그를 지향합니다.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={siteConfig.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center bg-brand px-7 py-4 font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              전문직 블로그 진단 신청 →
            </Link>
            <Link
              href="/#portfolio"
              className="inline-flex justify-center border border-ink px-7 py-4 font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              운영 사례 보기
            </Link>
          </div>
        </section>

        <section className="border-t border-border bg-white py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-bold leading-tight text-ink md:text-5xl">
              분야는 달라도,
              <br />
              <span className="text-brand">검색에서 선택받는 구조는 같습니다.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              고객이 어떤 말로 검색하는지부터 다릅니다. 분야마다 검색어와 고민을 따로 설계합니다.
            </p>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {fields.map((f) => (
                <article key={f.name} className="flex flex-col border-t-2 border-ink pt-6">
                  <h3 className="text-xl font-bold text-ink">{f.name}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{f.who}</p>
                  <p className="mt-auto pt-5 text-sm">
                    <span className="block font-semibold text-brand">이런 검색어로 찾습니다</span>
                    <span className="mt-1 block text-ink">{f.example}</span>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f3f4f6] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="mt-5 text-3xl font-bold leading-tight text-ink md:text-5xl">
              좋은 정보를 발행하는데,
              <br />
              <span className="text-brand">
                왜 선택받지 못할까요?
              </span>
            </h2>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {problems.map((item) => (
                <article
                  key={item.number}
                  className="border-t border-ink pt-7"
                >
                  <p className="text-sm font-bold text-brand">
                    {item.number}
                  </p>
                  <h3 className="mt-5 text-xl font-bold leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-5 leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <h2 className="mt-5 text-3xl font-bold leading-tight text-ink md:text-5xl">
            15년차 제품 설계자가,
            <br />
            <span className="text-brand">
              블로그를 밑바닥부터 설계합니다.
            </span>
          </h2>

          <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              제품 설계에서 배운 건, 겉모습보다 구조가 먼저라는 것입니다.
              블로그도 같습니다. 글을 더 쓰기 전에 키워드 구조와 글의 순서,
              고객이 상담까지 움직이는 길을 먼저 설계해야 합니다.
            </p>
            <p>
              실제로 지방 신규 개업 변호사님은 글을 늘린 것이 아니라
              키워드와 글의 구조를 다시 설계해, 블로그 개설 3개월 만에
              월 수임 문의 0건에서 15건이 되었습니다.
            </p>
            <p className="font-semibold text-ink">
              검색에서 발견되고, 읽는 과정에서 신뢰가 쌓이고,
              상담으로 이어지는 구조. 고다 에이전시가 설계하는 블로그입니다.
            </p>
          </div>

          <Link
            href="/#portfolio"
            className="mt-8 inline-flex font-semibold text-ink underline underline-offset-4 hover:text-brand"
          >
            전문직 운영 사례 5건 보기 →
          </Link>
        </section>

        <section className="border-t border-border bg-white py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-bold leading-tight text-ink md:text-5xl">
              블로그만으로도 충분합니다.
              <br />
              <span className="text-brand">원하시면 영상과 숏폼까지 함께합니다.</span>
            </h2>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {channels.map((c) => (
                <article key={c.name} className="border border-border p-7">
                  <p className="text-sm font-semibold text-brand">{c.badge}</p>
                  <h3 className="mt-2 text-2xl font-bold text-ink">{c.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{c.description}</p>
                </article>
              ))}
            </div>

            <p className="mt-8 max-w-3xl leading-relaxed text-ink">
              실제로 블로그와 유튜브를 함께 운영한 형사 전문 법무법인은, 네이버 유입의 대부분이 변호사 이름 검색에서
              들어옵니다. 유튜브 · 스레드의 운영 범위와 비용은 상담 때 따로 안내해 드립니다.
            </p>
          </div>
        </section>

        <section className="bg-[#f3f4f6] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="mt-5 text-3xl font-bold text-ink md:text-5xl">
              고다 에이전시의 블로그 설계 과정
            </h2>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {process.map((item) => (
                <article
                  key={item.number}
                  className="border-t border-ink pt-7"
                >
                  <p className="text-sm font-bold text-brand">
                    {item.number}
                  </p>
                  <h3 className="mt-5 text-xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-5 leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-bold leading-tight text-ink md:text-5xl">
              계약을 권하기 전에,
              <br />
              <span className="text-brand">블로그부터 살펴봅니다.</span>
            </h2>
            <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                모든 전문직에게 블로그 대행이 필요한 것은 아닙니다. 이미 좋은 글이 쌓여 있지만 키워드 방향이 잘못된 경우도
                있고, 검색에는 보이지만 상담으로 이어지는 구조가 부족한 경우도 있습니다.
              </p>
              <p>
                고다 에이전시는 계약을 제안하기 전에 현재 블로그의 문제점과 개선 방향을 먼저 살펴봅니다. 글을 얼마나 많이
                쓸지보다, 어떤 고객을 만나기 위해 어떤 글을 써야 하는지부터 고민합니다.
              </p>
              <p className="font-semibold text-ink">고다 에이전시가 전문직 블로그를 어떻게 분석하고 설계하는지 확인해 보세요.</p>
            </div>

            <div className="mt-12 bg-secondary p-4 md:p-6">
              <ProDiagnosisTiers />
            </div>

            <a
              href={siteConfig.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex justify-center bg-brand px-7 py-4 font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              전문직 블로그 사전 진단 신청 →
            </a>
          </div>
        </section>

        <Process />

        <section className="bg-[#f3f4f6] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-bold leading-tight text-ink md:text-5xl">
              3개월은 시작입니다.
              <br />
              <span className="text-brand">1년을 보고 설계합니다.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              글을 써 주는 대행사가 아니라, 대표님의 이름이 검색되는 날까지 함께 가는 파트너가 되겠습니다.
            </p>

            <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {roadmap.map((r) => (
                <li key={r.when} className="bg-white p-6">
                  <p className="text-sm font-bold text-brand">{r.when}</p>
                  <h3 className="mt-2 text-xl font-bold text-ink">{r.title}</h3>
                  <ul className="mt-4 space-y-1.5 text-[15px] leading-relaxed text-muted-foreground">
                    {r.items.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <p className="mt-6 text-sm text-muted-foreground">
              성과를 보장하는 일정이 아니라, 단계별 운영 목표와 방향입니다.
            </p>
          </div>
        </section>

        <Faq items={faq} className="bg-white" />

        <section className="bg-[#191919] py-20 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-bold leading-tight md:text-5xl">
              나의 전문성이 고객에게
              <br />
              <span className="text-brand">
                제대로 전달되고 있나요?
              </span>
            </h2>

            <p className="mt-7 max-w-2xl leading-relaxed text-white/70">
              현재 운영 상황과 고민을 남겨주세요.
              전문 분야와 강점을 살펴보고 고다 에이전시가 도움을 드릴 수
              있는 범위를 검토하겠습니다.
            </p>

            <p className="mt-5 text-sm text-white/60">
              최초 진단 무료 · 영업일 기준 7일 이내 회신
            </p>

            <Link
              href={siteConfig.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex bg-brand px-7 py-4 font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              전문직 블로그 진단 신청 →
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
