import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionLabel index="06" label="About GODA" />
            <h2 id="about-title" className="mt-5 text-[1.75rem] leading-snug font-bold tracking-tight md:text-[2.75rem] md:leading-[1.3]">
              마케팅은 <span className="text-brand">내 가게를 알리기 위해</span><br /> 시작했습니다.
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-8 max-w-xl space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>마케팅 전공자도, 대행사 출신도 아닙니다. 그저 내 가게를 알리고 싶어 마케팅을 시작했습니다.</p>
            <p>광고비를 써도 손님이 늘지 않을 때가 있었습니다. 블로그에 글을 쓰고 키워드를 바꿔보며 무엇이 문제인지 직접 부딪혔습니다. 그 과정에서 한 가지를 배웠습니다. 글이 검색 결과에 노출되는 것과 고객이 우리 가게를 선택하는 것은 다른 문제라는 사실입니다. 고객은 어떤 정보를 찾고 있을까? 그 질문에 답하는 콘텐츠를 고민하기 시작했습니다.</p>
            <p>지금은 그 경험을 바탕으로 변호사와 법무법인 등 전문직 브랜드의 콘텐츠를 기획하고 운영합니다. 일반 사업자의 블로그 마케팅도 함께 다루고 있습니다.</p>
            <p className="font-semibold text-ink">사업자의 고민을 이해하는 사람으로서, 고객이 선택할 이유를 콘텐츠로 만들겠습니다.</p>
          </Reveal>
        </div>
        <Reveal delay={120} className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden bg-border lg:aspect-[4/5]">
            <Image src="/images/goda-photo.JPG" alt="노트와 노트북이 놓인 작업 공간. 실제 대표 사진으로 추후 교체 예정" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
