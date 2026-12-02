import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const highlights = [
  { value: '30편', label: '첫 달 발행' },
  { value: '월 20편', label: '2개월차부터' },
  { value: '3개월', label: '최소 운영 기간' },
  { value: '카카오톡', label: '초안 검토·소통' },
]

const steps = [
  {
    when: '상담 신청',
    title: '무료 블로그 진단',
    goda: '현재 블로그를 진단하고, 영업일 기준 7일 안에 개선 방향을 회신합니다.',
    client: '블로그 주소와 고민을 남겨 주세요.',
  },
  {
    when: '계약 후',
    title: '자료 요청서 전달',
    goda: '업무 분야와 강점, 주요 고객층을 정리할 수 있는 자료 요청서를 보내 드립니다. 별도 인터뷰는 없습니다.',
    client: '요청서를 채워서 보내 주세요.',
  },
  {
    when: '촬영일',
    title: '사진 촬영',
    goda: '콘텐츠에 사용할 사진을 촬영합니다.',
    client: '촬영 일정만 맞춰 주세요.',
  },
  {
    when: '촬영 다음 날 ~ 1개월차',
    title: '발행 시작 · 첫 달 30편',
    goda: '촬영 다음 날부터 바로 발행합니다. 첫 달은 30편을 발행해 검색 접점을 빠르게 만듭니다.',
    client: '카카오톡으로 초안을 확인하고 의견을 주세요. 검토 횟수 제한은 없습니다.',
  },
  {
    when: '2개월차 ~',
    title: '월 20편 운영 · 방향 조정',
    goda: '매달 20편을 발행하고, 유입 키워드와 콘텐츠별 반응을 확인해 다음 달 주제를 조정합니다.',
    client: '카카오톡으로 필요한 내용만 확인해 주세요.',
  },
  {
    when: '2~3개월차 ~',
    title: '노출·문의 변화 확인',
    goda: '검색 노출과 문의 변화가 나타나기 시작하는 시점입니다. 반응이 좋은 글을 중심으로 운영을 다듬습니다.',
    client: '사업에 집중하시면 됩니다.',
  },
]

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <SectionLabel index="03" label="Work Process" />
          <h2
            id="process-title"
            className="mt-5 text-[1.75rem] leading-snug font-bold tracking-tight md:text-[2.75rem] md:leading-[1.3]"
          >
            대행을 맡기시면,
            <br />
            <span className="text-brand">이렇게 진행됩니다.</span>
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground md:text-lg">
            무엇을 언제 하는지, 대표님이 하실 일은 무엇인지 미리 알려 드립니다.
            <span className="mt-1 block text-sm">전문직 블로그 대행 기준</span>
          </p>
        </Reveal>

        <dl className="mt-10 grid grid-cols-2 border-t-2 border-ink md:mt-12 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="border-b border-border py-5 pr-4 lg:border-b-0">
              <dt className="text-sm text-muted-foreground">{h.label}</dt>
              <dd className="mt-1 text-2xl font-extrabold tracking-tight text-ink md:text-3xl">{h.value}</dd>
            </div>
          ))}
        </dl>

        <ol className="mt-10 md:mt-14">
          {steps.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i * 60}
              className="grid gap-3 border-t border-border py-7 md:grid-cols-[11rem_1fr_1fr] md:gap-8"
            >
              <div>
                <p className="text-sm font-bold text-brand">STEP {String(i + 1).padStart(2, '0')}</p>
                <p className="mt-1 text-sm font-semibold text-ink">{step.when}</p>
              </div>
              <div>
                <h3 className="text-lg leading-snug font-bold md:text-xl">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{step.goda}</p>
              </div>
              <div className="bg-white px-5 py-4 md:self-start">
                <p className="text-xs font-semibold text-muted-foreground">대표님이 하실 일</p>
                <p className="mt-1 text-[15px] leading-relaxed font-medium text-ink">{step.client}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-6 border-t-2 border-ink pt-8">
          <h3 className="text-xl font-bold text-ink">왜 최소 3개월인가요?</h3>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
            블로그 글은 발행 즉시가 아니라, 쌓이면서 검색 결과에 자리를 잡습니다.
            노출과 문의 변화는 보통 2~3개월 이후부터 확인되기 때문에, 성과를 판단할 수 있도록 최소 운영 기간을
            3개월로 두고 있습니다. 실제로 지방 신규 개업 변호사님은 블로그 개설 3개월 만에 월 수임 문의
            15건을 만들었습니다.
          </p>
        </div>
      </div>
    </section>
  )
}
