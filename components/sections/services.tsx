import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const services = [
  {
    no: '01',
    en: 'Brand Blog',
    title: '사업자 블로그 대행',
    desc: '사업의 강점과 고객이 실제로 궁금해하는 내용을 연결합니다. 지역·서비스 키워드를 분석하고, 처음 검색하는 고객도 우리 사업을 이해할 수 있도록 콘텐츠를 기획하고 운영합니다.',
    tags: ['사업자 블로그', '지역 서비스 키워드'],
  },
  {
    no: '02',
    en: 'Content Strategy',
    title: '전문직 블로그 대행',
    desc: '변호사·법무법인·병원·한의원 등 전문직의 경험과 판단 기준을 독자가 이해할 수 있는 언어로 바꿉니다. 검색 의도와 전문 정보의 정확성을 함께 살핍니다.',
    tags: ['전문직 콘텐츠', '검색 의도 분석'],
  },
  {
    no: '03',
    en: 'Data & Insight',
    title: '블로그 진단·설계와 운영 분석',
    desc: '글의 개수보다 먼저 현재 유입과 콘텐츠 구조를 진단합니다. 운영 중에는 검색 키워드와 콘텐츠 반응을 분석해 다음 실행 방향을 조정합니다.',
    tags: ['블로그 진단', '월간 운영 리포트'],
  },
]

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-border bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="02" label="Our Services" />
            <h2
              id="services-title"
              className="mt-5 text-[1.75rem] leading-snug font-bold tracking-tight md:text-[2.75rem] md:leading-[1.3]"
            >
              같은 블로그 대행이라도,
              <br />
              <span className="text-brand">해결해야 할 문제는 다릅니다.</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            고객이 찾아오는 이유도, 선택을 결정하는 기준도 업종마다 다릅니다. 고다 에이전시는 사업의 특성과 고객의 검색 의도를 분석해 필요한 콘텐츠 전략을 설계합니다.
          </p>
        </Reveal>

        <ul className="mt-12 border-t-2 border-ink md:mt-16">
          {services.map((s, i) => (
            <Reveal
              as="li"
              key={s.no}
              delay={i * 80}
              className="group grid gap-3 border-b border-border py-8 md:grid-cols-12 md:items-baseline md:gap-6 md:py-10"
            >
              <span className="text-sm font-bold text-ink md:col-span-1">{s.no}</span>
              <div className="md:col-span-4">
                <h3 className="text-xl font-bold md:text-2xl">
                  {s.title}
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  {s.en}
                </p>
              </div>
              <p className="leading-relaxed text-muted-foreground md:col-span-4">{s.desc}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-ink md:col-span-3 md:justify-end">
                {s.tags.map((t) => (
                  <li key={t}>#{t}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
