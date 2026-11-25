
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const problems = [
  {
    number: "01",
    title: "비슷한 설명이 반복되고 있습니다.",
    description:
      "법률이나 전문 정보를 전달하지만, 정작 해당 전문가를 선택해야 하는 이유는 잘 드러나지 않는 경우가 있습니다.",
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
      "경력과 업무 분야를 나열하는 것만으로는 사건을 바라보는 관점과 실제 일하는 방식을 전달하기 어렵습니다.",
  },
]

const process = [
  {
    number: "01",
    title: "전문 분야와 강점을 파악합니다.",
    description:
      "업무 분야, 주요 고객, 상담 과정, 기존 콘텐츠를 검토하고 차별화할 요소를 찾습니다.",
  },
  {
    number: "02",
    title: "고객의 질문에서 콘텐츠를 기획합니다.",
    description:
      "잠재 고객이 실제로 궁금해하는 문제를 중심으로 주제와 검색 키워드를 정리합니다.",
  },
  {
    number: "03",
    title: "전문성과 신뢰가 드러나도록 작성합니다.",
    description:
      "정보만 나열하지 않고 판단 기준, 검토 과정, 상담 전 확인할 사항 등을 콘텐츠에 담습니다.",
  },
  {
    number: "04",
    title: "운영 결과를 점검하고 보완합니다.",
    description:
      "발행 이후 검색 유입과 콘텐츠 반응을 살펴보고 다음 운영 방향에 반영합니다.",
  },
]

export default function ProfessionalServicePage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-white pt-16 md:pt-[4.5rem]">
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-20 md:px-8 md:pt-28">
          <p className="text-sm font-semibold text-brand">
            PROFESSIONAL BLOG MARKETING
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
              고객은 전문적인 문제를 해결하기 위해 검색합니다.
              그리고 여러 전문가의 글을 읽으며 누구에게
              상담을 요청할지 고민합니다.
            </p>
            <p>
              이때 필요한 것은 어려운 용어를 많이 사용한 글이 아닙니다.
              자신의 문제를 이해하고 있다는 확신,
              그리고 믿고 상담할 수 있겠다는 신뢰입니다.
            </p>
            <p className="font-semibold text-ink">
              고다는 전문 지식뿐 아니라 전문가의 판단 기준과
              일하는 방식이 전달되는 블로그를 지향합니다.
            </p>
          </div>

          <Link
            href="https://naver.me/GZ6BF43a"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex bg-brand px-7 py-4 font-semibold text-white"
          >
            전문직 블로그 상담 신청하기 →
          </Link>
        </section>

        <section className="bg-[#f3f4f6] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="text-sm font-semibold text-brand">
              THE REAL PROBLEM
            </p>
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
          <p className="text-sm font-semibold text-brand">
            WHY GODA
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-tight text-ink md:text-5xl">
            정보를 설명하는 것을 넘어,
            <br />
            <span className="text-brand">
              전문가의 관점을 전달합니다.
            </span>
          </h2>

          <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              같은 사건이나 문제를 다루더라도 전문가마다
              중요하게 살펴보는 부분은 다릅니다.
            </p>
            <p>
              고다는 변호사와 법무법인 블로그를 운영하며
              법률 정보의 정확성뿐 아니라 상담을 고민하는
              독자의 질문에 답하는 일이 중요하다는 점을
              확인해 왔습니다.
            </p>
            <p>
              전문 분야와 실제 업무 경험을 바탕으로
              해당 전문가만의 관점이 드러나는 콘텐츠를
              기획합니다.
            </p>
            <p className="font-semibold text-ink">
              검색에서 발견되고, 읽는 과정에서 신뢰가
              쌓이는 블로그를 만드는 것이 목표입니다.
            </p>
          </div>
        </section>

        <section className="bg-[#f3f4f6] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="text-sm font-semibold text-brand">
              HOW WE WORK
            </p>
            <h2 className="mt-5 text-3xl font-bold text-ink md:text-5xl">
              전문직 블로그 운영 과정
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
              전문 분야와 강점을 살펴보고 고다가 도움을 드릴 수
              있는 범위를 검토하겠습니다.
            </p>

            <p className="mt-5 text-sm text-white/60">
              최초 검토 무료 · 영업일 기준 7일 이내 회신
            </p>

            <Link
              href="https://naver.me/GZ6BF43a"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex bg-brand px-7 py-4 font-semibold text-white"
            >
              전문직 블로그 상담 신청하기 →
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
