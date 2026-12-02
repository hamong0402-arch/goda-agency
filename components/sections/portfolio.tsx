import { Reveal } from '@/components/reveal'

type Case = {
  field: string
  title: string
  channels: string
  result: string
  resultNote: string
  start: string
  work: string
}

const professionalCases: Case[] = [
  {
    field: '법률 · 개업 초기',
    title: '지방 신규 개업 변호사',
    channels: '블로그 + 플레이스',
    result: '0 → 15건',
    resultNote: '블로그 개설 3개월 만에 월 수임 문의',
    start: '플레이스와 홈페이지는 갖췄지만, 블로그로 들어오는 문의가 없던 개업 초기',
    work: '지역+사건 단위의 세부 키워드, 승소 사례를 의뢰인의 이야기로 다시 쓰기, 플레이스 예약·톡톡 연동',
  },
  {
    field: '법률 · 이혼',
    title: '이혼 전문 변호사',
    channels: '블로그 단독',
    result: '수임 5건',
    resultNote: '영상 없이 블로그 하나로',
    start: '2026년 1월 운영 시작. 영상·SNS 없이 블로그에만 집중',
    work: '재산분할·협의이혼 등 사건 키워드와 변호사의 철학·일하는 방식을 함께 쌓기. 2월 조회수 3,201, 3월부터 상담 전화',
  },
  {
    field: '법률 · 형사',
    title: '형사 전문 법무법인',
    channels: '블로그 + 유튜브',
    result: '이름 검색',
    resultNote: '네이버 유입의 대부분이 변호사 이름 검색',
    start: '형사 사건 의뢰인에게 변호사 개인의 신뢰를 보여줘야 하는 상황',
    work: '블로그와 유튜브를 함께 운영해, 키워드보다 변호사 이름을 찾아 들어오는 흐름 만들기',
  },
  {
    field: '법률 · 지역',
    title: '지역 소재 법률사무소',
    channels: '블로그 + 카페',
    result: '수임 발생',
    resultNote: '지역 검색에서 상담·선임까지',
    start: '지역 검색에서 의뢰인과 만날 접점이 없던 상태',
    work: '블로그·카페 콘텐츠를 기획·운영해 상담과 선택으로 이어지는 흐름 설계',
  },
  {
    field: '법률 · 수도권',
    title: '수도권 소재 법무법인',
    channels: '블로그 + 유튜브',
    result: '수임 발생',
    resultNote: '전문성을 검색 고객에게 전달',
    start: '전문성은 있지만 검색 고객에게 전달되지 않던 상태',
    work: '브랜드 블로그 운영 방향을 정리하고 유튜브 콘텐츠로 확장',
  },
]

const businessCases = [
  { title: '동네 상권 요식업', channels: '플레이스 3년 10개월', result: '리뷰 5,000개', own: true },
  { title: '지역 요식업', channels: '플레이스 콘텐츠', result: '플레이스 유입 731 → 2,895' },
  { title: '수도권 돌사진 스튜디오', channels: '블로그 + 인스타그램', result: '예약 건수 월 5배' },
]

export function Portfolio() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <h2
            id="portfolio-title"
            className="text-[1.75rem] leading-snug font-bold tracking-tight md:text-[2.75rem] md:leading-[1.3]"
          >
            설명보다,
            <br />
            <span className="text-brand">결과로 증명합니다.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            고다 에이전시가 설계하고 운영한 전문직 고객사의 실제 성과입니다. 고객사 보호를 위해 이름은 공개하지
            않습니다.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {professionalCases.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 60} className="flex flex-col border border-border p-6 md:p-7">
              <p className="text-sm font-semibold text-brand">
                CASE {String(i + 1).padStart(2, '0')} · {c.field}
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-tight">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.channels}</p>

              <div className="mt-6 border-t-2 border-ink pt-5">
                <p className="text-3xl font-extrabold tracking-tight text-ink">{c.result}</p>
                <p className="mt-1 text-sm font-medium text-ink">{c.resultNote}</p>
              </div>

              <dl className="mt-6 space-y-3 text-[15px] leading-relaxed">
                <div>
                  <dt className="text-xs font-semibold text-muted-foreground">시작점</dt>
                  <dd className="mt-0.5 text-ink">{c.start}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-muted-foreground">고다 에이전시의 설계</dt>
                  <dd className="mt-0.5 text-ink">{c.work}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-14 border-t border-border pt-8">
          <h3 className="text-lg font-bold">사업자 성과</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {businessCases.map((c) => (
              <li
                key={c.title}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 bg-secondary px-5 py-4"
              >
                <span>
                  {'own' in c && c.own && (
                    <span className="mr-2 bg-brand px-2 py-0.5 align-middle text-xs font-bold text-white">직접 운영</span>
                  )}
                  <span className="font-semibold text-ink">{c.title}</span>
                  <span className="ml-2 text-sm text-muted-foreground">{c.channels}</span>
                </span>
                <span className="font-bold text-ink">{c.result}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
