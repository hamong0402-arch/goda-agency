"use client"

import { useRef } from "react"
import { Reveal } from "@/components/reveal"
import { SectionLabel } from "@/components/section-label"

const portfolioItems = [
  {
    id: "01",
    category: "브랜드 콘텐츠 운영",
    title: "지역 소재 법률사무소",
    summary: "지역 검색에서 고객과 만날 접점을 만들고, 실제 상담과 선택으로 이어질 수 있는 콘텐츠 흐름을 설계했습니다.",
    point1: "시작점 | 지역 검색에서 고객과 만날 접점 확보",
    point2: "접근 | 블로그·카페 콘텐츠 기획 및 운영",
    point3: "변화 | 실제 수임 발생 확인",
  },
  {
    id: "02",
    category: "브랜드 콘텐츠 운영",
    title: "수도권 소재 법무법인",
    summary: "전문성을 검색 고객에게 효과적으로 전달할 수 있도록 브랜드 블로그 운영 방향과 유입 흐름을 함께 정리했습니다.",
    point1: "시작점 | 전문성을 검색 고객에게 효과적으로 전달할 콘텐츠 운영 방향 수립",
    point2: "접근 | 브랜드 블로그 운영 및 유튜브 콘텐츠 확장",
    point3: "변화 | 실제 수임 발생 확인",
  },
  {
    id: "03",
    category: "오프라인 사업장",
    title: "지역 음식점 마케팅",
    summary: "지역 내 검색 유입과 고객 접점을 함께 관리하면서, 매장을 발견하는 흐름을 꾸준히 넓혀갔습니다.",
    point1: "시작점 | 지역 내 검색 유입 확대",
    point2: "접근 | 플레이스 콘텐츠와 고객 접점 관리",
    point3: "변화 | 유입 지표 731 → 2,895",
  },
  {
    id: "04",
    category: "지역 소형 스튜디오",
    title: "수도권 소재 돌사진 스튜디오",
    summary: "아이 촬영을 찾는 잠재 고객에게 서비스의 강점과 선택 이유가 보이도록 콘텐츠 흐름을 정리했습니다.",
    point1: "시작점 | 스튜디오를 찾는 잠재 고객에게 서비스를 알리고, 선택할 이유를 전달하는 콘텐츠 구축",
    point2: "접근 | 브랜드 블로그 운영 및 인스타 콘텐츠 확장",
    point3: "변화 | 예약 건수 월 5배 상승",
  },
]

export function Portfolio() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({
      left: -380,
      behavior: "smooth",
    })
  }

  const scrollRight = () => {
    scrollRef.current?.scrollBy({
      left: 380,
      behavior: "smooth",
    })
  }

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex items-end justify-between gap-6">
          <div className="max-w-3xl">
            <SectionLabel index="05" label="Portfolio" />
            <h2
              id="portfolio-title"
              className="mt-5 text-[1.75rem] font-bold leading-snug tracking-tight md:text-[2.75rem] md:leading-[1.3]"
            >
              말보다,
              <br />
              <span className="text-brand">직접 해온 일</span>을 보여드립니다.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
              고객이 어떤 이유로 선택하지 않았는지 살피고,
              무엇을 바꿨는지 실제 운영 사례로 설명합니다.
            </p>
          </div>

          <div className="hidden gap-3 md:flex">
            <button
              type="button"
              onClick={scrollLeft}
              className="inline-flex h-12 w-12 items-center justify-center border border-ink text-lg font-semibold transition hover:bg-black hover:text-white"
            >
              ←
            </button>
            <button
              type="button"
              onClick={scrollRight}
              className="inline-flex h-12 w-12 items-center justify-center border border-ink text-lg font-semibold transition hover:bg-black hover:text-white"
            >
              →
            </button>
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-12">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {portfolioItems.map((item) => (
              <article
                key={item.id}
                className="min-w-[320px] max-w-[320px] shrink-0 border border-border bg-white p-7 md:min-w-[360px] md:max-w-[360px]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold tracking-wide text-brand">
                      CASE {item.id} / {item.category}
                    </p>
                    <h3 className="mt-3 text-[1.7rem] font-bold leading-snug tracking-tight text-ink">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="mt-8 border-t border-border pt-6">
                  <p className="text-[15px] leading-7 text-muted-foreground">
                    {item.summary}
                  </p>

                  <div className="mt-7 space-y-3 text-[15px] leading-7 text-ink">
                    <p>{item.point1}</p>
                    <p>{item.point2}</p>
                    <p>{item.point3}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex gap-3 md:hidden">
            <button
              type="button"
              onClick={scrollLeft}
              className="inline-flex h-11 items-center justify-center border border-ink px-5 text-sm font-semibold transition hover:bg-black hover:text-white"
            >
              이전
            </button>
            <button
              type="button"
              onClick={scrollRight}
              className="inline-flex h-11 items-center justify-center border border-ink px-5 text-sm font-semibold transition hover:bg-black hover:text-white"
            >
              다음
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}