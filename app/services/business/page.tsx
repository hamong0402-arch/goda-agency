
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const problems = [
  {
    number: "01",
    title: "글은 꾸준히 발행하는데 고객이 늘지 않습니다.",
    description:
      "발행량은 늘었지만 실제 고객이 무엇을 검색하고 어떤 정보를 필요로 하는지는 확인하지 못하는 경우가 있습니다.",
  },
  {
    number: "02",
    title: "우리 가게만의 장점이 잘 전달되지 않습니다.",
    description:
      "맛있다, 친절하다, 좋다는 말만으로는 다른 업체와의 차이를 보여주기 어렵습니다.",
  },
  {
    number: "03",
    title: "대행을 맡겨도 무엇이 달라졌는지 모르겠습니다.",
    description:
      "몇 개의 글을 발행했는지뿐 아니라, 어떤 콘텐츠가 반응을 얻고 있는지 확인할 필요가 있습니다.",
  },
]

const approach = [
  {
    number: "01",
    title: "사업과 고객부터 이해합니다.",
    description:
      "업종, 상권, 고객의 선택 기준, 실제 사업의 강점을 파악합니다.",
  },
  {
    number: "02",
    title: "검색과 브랜드를 함께 설계합니다.",
    description:
      "고객이 찾는 정보와 사업자가 전하고 싶은 이야기를 연결해 콘텐츠 방향을 정합니다.",
  },
  {
    number: "03",
    title: "꾸준히 발행하고 점검합니다.",
    description:
      "계획에 따라 콘텐츠를 제작하고, 공개된 지표와 반응을 살펴 운영 방향을 조정합니다.",
  },
]

export default function BusinessServicePage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-white pt-16 md:pt-[4.5rem]">
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-20 md:px-8 md:pt-28">
          <p className="text-sm font-semibold text-brand">
            BUSINESS BLOG MARKETING
          </p>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-6xl">
            사장님은 사업에 집중하세요.
            <br />
            <span className="text-brand">
              블로그 운영은 고다가 고민하겠습니다.
            </span>
          </h1>

          <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              장사를 하다 보면 블로그에 글 한 편을 쓰는 일조차
              쉽지 않습니다. 그렇다고 아무 글이나 발행할 수는 없습니다.
            </p>
            <p>
              고객은 여러 업체를 비교하고, 자신에게 맞는 곳을
              선택하기 위해 정보를 찾습니다.
            </p>
            <p className="font-semibold text-ink">
              중요한 것은 글의 개수가 아니라,
              고객에게 선택할 이유를 전달하는 것입니다.
            </p>
          </div>

          <Link
            href="https://naver.me/GZ6BF43a"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex bg-brand px-7 py-4 font-semibold text-white"
          >
            블로그 운영 상담 신청하기 →
          </Link>
        </section>

        <section className="bg-[#f3f4f6] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="text-sm font-semibold text-brand">
              THE REAL PROBLEM
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-ink md:text-5xl">
              블로그를 운영하는데,
              <br />
              <span className="text-brand">왜 결과가 보이지 않을까요?</span>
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
            고다는 직접
            <br />
            <span className="text-brand">
              사업을 운영해 본 사람의 시선으로
            </span>
            <br />
            블로그를 바라봅니다.
          </h2>

          <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              고다의 블로그 마케팅은 직접 운영하는 음식점을
              알리기 위한 고민에서 시작됐습니다.
            </p>
            <p>
              매장을 운영하면서 알게 됐습니다.
              사장님에게 중요한 것은 단순한 조회수가 아니라
              고객이 가게를 발견하고, 비교하고, 방문을
              결정하는 과정이라는 것을요.
            </p>
            <p className="font-semibold text-ink">
              그 경험을 바탕으로 사업의 장점을 고객의 언어로
              전달하는 콘텐츠를 만듭니다.
            </p>
          </div>
        </section>

        <section className="bg-[#f3f4f6] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="text-sm font-semibold text-brand">
              HOW WE WORK
            </p>
            <h2 className="mt-5 text-3xl font-bold text-ink md:text-5xl">
              고다는 이렇게 운영합니다.
            </h2>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {approach.map((item) => (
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
              지금 우리 사업에 필요한 것은
              <br />
              <span className="text-brand">
                어떤 블로그일까요?
              </span>
            </h2>
            <p className="mt-7 max-w-2xl leading-relaxed text-white/70">
              현재 상황과 고민을 알려주세요.
              사업의 특성과 운영 목적을 살펴보고
              고다가 도움을 드릴 수 있는 범위를 안내하겠습니다.
            </p>
            <Link
              href="https://naver.me/GZ6BF43a"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex bg-brand px-7 py-4 font-semibold text-white"
            >
              블로그 운영 상담 신청하기 →
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
