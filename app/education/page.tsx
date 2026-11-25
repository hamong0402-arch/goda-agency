
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const programs = [
  {
    number: "01",
    category: "BUSINESS BLOG",
    title: "내 사업을 위한 블로그",
    description:
      "대행사에 의존하지 않고 직접 사업을 알리고 싶은 분들을 위한 교육입니다.",
    topics: [
      "내 사업의 강점과 고객 분석",
      "네이버 검색 키워드와 콘텐츠 기획",
      "신뢰를 만드는 글쓰기",
      "방문과 문의로 연결하는 블로그 운영",
    ],
  },
  {
    number: "02",
    category: "BLOG MONETIZATION",
    title: "수익화를 위한 블로그",
    description:
      "블로그를 처음 시작하거나 콘텐츠를 통한 수익화를 고민하는 분들을 위한 교육입니다.",
    topics: [
      "블로그 개설과 운영 방향 설정",
      "검색 유입과 콘텐츠 기획",
      "애드포스트 등 수익화 구조 이해",
      "운영 데이터를 바탕으로 개선하기",
    ],
  },
]

export default function EducationPage() {
  return (
    <>
      <SiteHeader />

      <main className="min-h-screen bg-[#f3f4f6] pt-16 md:pt-[4.5rem]">
        <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="text-sm font-semibold text-brand">
            EDUCATION PROGRAMS
          </p>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink md:text-6xl">
            준비하고 있는 교육
          </h1>

          <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-10">
            {programs.map((program) => (
              <article
                key={program.number}
                className="border-t border-ink pt-7"
              >
                <p className="text-sm font-semibold text-brand">
                  {program.number} / {program.category}
                </p>

                <h2 className="mt-8 text-2xl font-bold text-ink md:text-3xl">
                  {program.title}
                </h2>

                <p className="mt-7 leading-relaxed text-muted-foreground">
                  {program.description}
                </p>

                <ul className="mt-10 space-y-4">
                  {program.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex gap-4 border-b border-border pb-5 text-ink"
                    >
                      <span className="font-bold text-brand">
                        +
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
