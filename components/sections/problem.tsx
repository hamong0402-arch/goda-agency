import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const symptoms = [
  { title: '검색에서 발견되지 않는 블로그', desc: '고객이 실제로 검색하는 질문과 발행하는 글의 주제가 어긋나 있다면, 발행량만 늘려서는 문제를 해결하기 어렵습니다.' },
  { title: '조회수는 있지만 문의가 없는 블로그', desc: '방문자가 필요한 정보를 얻었더라도 우리를 선택할 이유와 다음 행동이 보이지 않을 수 있습니다.' },
  { title: '대행을 맡겨도 무엇이 달라졌는지 모르는 블로그', desc: '한 달에 몇 편을 썼는지만으로는 운영의 방향을 판단하기 어렵습니다. 유입 키워드와 실제 반응을 함께 확인해야 합니다.' },
]

export function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-title" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <SectionLabel index="01" label="The Real Problem" />
          <h2 id="problem-title" className="mt-5 text-[1.75rem] leading-snug font-bold tracking-tight md:text-[2.75rem] md:leading-[1.3]">
            블로그의 문제는 <span className="text-brand">글이 부족해서가</span><br className="hidden sm:block" /> 아닐 수도 있습니다.
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            글을 계속 쓰면 언젠가 고객이 찾아올까요? 먼저 지금 어디에서 막히고 있는지 확인해야 합니다. 같은 블로그 문제처럼 보여도 원인은 다를 수 있습니다.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
          {symptoms.map((s, i) => (
            <Reveal key={s.title} delay={i*80} className="border-t-2 border-ink pt-6">
              <p className="text-sm font-bold text-brand">0{i+1}</p>
              <h3 className="mt-4 text-xl font-bold md:text-2xl">{s.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{s.desc}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-12 text-lg font-semibold text-ink">고다 에이전시는 검색 유입부터 고객의 선택까지, 어디에서 막히는지 먼저 확인합니다.</p>
      </div>
    </section>
  )
}
