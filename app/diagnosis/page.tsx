
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const checks = [
  {
    number: "01",
    title: "검색에서 발견되고 있나요?",
    description:
      "고객이 실제로 검색하는 키워드와 현재 발행하는 콘텐츠가 일치하는지 확인합니다.",
  },
  {
    number: "02",
    title: "고객이 선택할 이유가 보이나요?",
    description:
      "다른 업체와 구별되는 사업의 강점과 신뢰할 만한 근거가 콘텐츠에 드러나는지 살펴봅니다.",
  },
  {
    number: "03",
    title: "읽은 다음 행동으로 이어지나요?",
    description:
      "방문자가 필요한 정보를 얻은 뒤 문의나 상담으로 이어질 수 있는 구조인지 확인합니다.",
  },
  {
    number: "04",
    title: "운영 성과를 판단할 수 있나요?",
    description:
      "발행량뿐 아니라 검색 유입, 콘텐츠별 반응, 운영 방향을 함께 살펴봅니다.",
  },
]

export default function DiagnosisPage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-white pt-16 md:pt-[4.5rem]">
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-20 md:px-8 md:pt-28">
          <p className="text-sm font-semibold text-brand">
            BLOG DIAGNOSIS & STRATEGY
          </p>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-6xl">
            글을 더 쓰기 전에,
            <br />
            <span className="text-brand">
              지금 무엇이 문제인지
            </span>
            <br />
            확인해야 합니다.
          </h1>

          <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              블로그에 글은 쌓이는데 고객은 늘지 않습니다.
              검색 노출이 부족한 것인지, 글의 방향이 잘못된 것인지
              판단하기도 어렵습니다.
            </p>
            <p>
              그런데 문제를 확인하지 않은 채 글을 더 발행하면
              같은 시행착오가 반복될 수 있습니다.
            </p>
            <p className="font-semibold text-ink">
              고다는 글의 개수를 늘리기 전에,
              현재 어디에서 막히고 있는지부터 살펴봅니다.
            </p>
          </div>

          <Link
            href="https://naver.me/GZ6BF43a" target="_blank" rel="noopener noreferrer"
            className="mt-10 inline-flex bg-brand px-7 py-4 font-semibold text-white"
          >
            블로그 진단·상담 신청하기 →
          </Link>
        </section>

        <section className="bg-[#f3f4f6] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="text-sm font-semibold text-brand">
              WHAT WE CHECK
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-ink md:text-5xl">
              블로그 진단에서
              <br />
              확인하는 네 가지
            </h2>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {checks.map((item) => (
                <article
                  key={item.number}
                  className="border-t border-ink pt-7"
                >
                  <p className="text-sm font-bold text-brand">
                    {item.number}
                  </p>
                  <h3 className="mt-5 text-2xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="text-sm font-semibold text-brand">
            OUR APPROACH
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-tight text-ink md:text-5xl">
            진단의 목적은
            <br />
            <span className="text-brand">
              문제를 지적하는 것이 아닙니다.
            </span>
          </h2>

          <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              모든 블로그에 같은 해결 방법이 필요한 것은 아닙니다.
              어떤 곳은 검색 키워드부터 다시 살펴야 하고,
              어떤 곳은 브랜드의 강점을 전달하는 방식부터
              바꿔야 합니다.
            </p>
            <p>
              고다는 현재 상황에서 우선순위가 높은 문제를
              찾고, 실행 가능한 개선 방향을 제안합니다.
            </p>
            <p className="font-semibold text-ink">
              당장 대행을 맡기는 것보다,
              무엇을 바꿔야 하는지 아는 것이 먼저입니다.
            </p>
          </div>
        </section>

        <section className="bg-ink py-20 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-bold leading-tight md:text-5xl">
              지금 내 블로그,
              <br />
              <span className="text-brand">
                무엇부터 바꿔야 할까요?
              </span>
            </h2>
            <p className="mt-7 max-w-2xl leading-relaxed text-white/70">
              현재 블로그와 고민을 알려주세요.
              제출하신 내용을 바탕으로 개선 방향과
              고다가 도움을 드릴 수 있는 범위를 검토합니다.
            </p>
            <p className="mt-5 text-sm text-white/60">
              최초 검토 무료 · 영업일 기준 7일 이내 회신
            </p>
            <Link
              href="https://naver.me/GZ6BF43a" target="_blank" rel="noopener noreferrer"
              className="mt-8 inline-flex bg-brand px-7 py-4 font-semibold text-white"
            >
              블로그 진단·상담 신청하기 →
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
