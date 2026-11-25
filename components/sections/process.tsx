import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const steps = [
  { title: '브랜드 및 사업 현황 분석', desc: '현재 블로그의 상태와 사업 목표, 고객이 선택할 만한 강점을 확인합니다.' },
  { title: '검색 키워드와 검색 의도 분석', desc: '고객이 어떤 고민을 안고 검색하는지, 어떤 키워드가 실제 서비스와 연결되는지 살핍니다.' },
  { title: '콘텐츠 전략 설계', desc: '무엇을 먼저 설명하고 어떤 근거를 보여줄지, 콘텐츠의 순서와 구조를 설계합니다.' },
  { title: '콘텐츠 제작 및 채널 운영', desc: '합의된 업무 범위에 따라 콘텐츠를 제작하고 필요한 채널을 운영합니다.' },
  { title: '데이터 분석과 개선', desc: '유입 키워드와 조회수, 콘텐츠별 반응을 검토해 다음 운영 방향을 조정합니다.' },
]

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <SectionLabel index="04" label="Work Process" />
          <h2
            id="process-title"
            className="mt-5 text-[1.75rem] leading-snug font-bold tracking-tight md:text-[2.75rem] md:leading-[1.3]"
          >
            상담부터 운영까지,
            <br />
            <span className="text-brand">다섯 단계</span>로 진행합니다.
          </h2>
        </Reveal>

        <ol className="mt-12 grid md:mt-16 lg:grid-cols-5">
          {steps.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i * 80}
              className="grid grid-cols-[4.5rem_1fr] gap-2 border-t border-border py-6 first:border-t-2 first:border-t-ink lg:block lg:border-t-2 lg:border-t-ink lg:py-0 lg:pt-6 lg:pr-6"
            >
              <p className="text-sm font-bold text-ink">STEP {String(i + 1).padStart(2, '0')}</p>
              <div>
                <h3 className="text-lg leading-snug font-bold lg:mt-4 lg:text-xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:text-[15px]">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

<div className="mt-12 border-t border-gray-200 pt-8">
  <h3 className="text-xl font-bold text-ink">
    대표님은 사업에 집중하세요.
  </h3>

  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
    고다 에이전시는 콘텐츠 기획부터 제작과 운영, 성과 분석까지
    합의한 업무를 맡아 진행합니다.
    <br />
    다만 정확한 콘텐츠 제작을 위해 필요한 자료 확인과
    최종 검토는 함께 진행합니다.
  </p>
</div>

      </div>
    </section>
  )
}
