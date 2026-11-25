import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const strengths = [
  {
    title: '실제 사업 운영 경험',
    desc: '직접 가게를 운영하며 마케팅에 시간과 비용을 써봤습니다. 고객을 기다리는 사업자가 어떤 고민을 하는지 알고 있습니다.',
  },
  {
    title: '전문직 콘텐츠 운영 경험',
    desc: '변호사·법무법인 등 전문적인 내용을 고객의 질문에 맞춰 풀어 쓰는 콘텐츠를 실제로 기획하고 운영해 왔습니다.',
  },
  {
    title: '노출과 선택을 구분하는 기준',
    desc: '조회수도 확인합니다. 동시에 어떤 검색으로 유입됐는지, 독자가 선택할 근거를 찾을 수 있는지 함께 살핍니다.',
  },
  {
    title: '발행 이후까지 확인하는 운영',
    desc: '키워드 선정부터 제작과 분석까지 연결합니다. 잘된 글과 아쉬운 글을 구분하고 다음 달 운영 방향에 반영합니다.',
  },
]

export function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <SectionLabel index="03" label="Why GODA" />
          <h2
            id="why-title"
            className="mt-5 text-[1.75rem] leading-snug font-bold tracking-tight text-balance md:text-[2.75rem] md:leading-[1.3]"
          >
            글을 잘 쓰는 대행사는 많습니다.
            <br className="hidden sm:block" /> <span className="text-brand">하지만 사업을 이해하는 것은 다른 문제입니다.</span>
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-x-12 md:mt-16 md:grid-cols-2">
          {strengths.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 70}
              className="border-t border-ink/15 py-8 md:py-10"
            >
              <span className="text-4xl font-extrabold tracking-tight text-ink/15 md:text-5xl">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-xl font-bold md:text-2xl">{s.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{s.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
