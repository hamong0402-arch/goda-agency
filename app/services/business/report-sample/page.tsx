import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: '진단 리포트 샘플',
  description:
    '사업자 블로그·플레이스 진단 리포트(15만 원)를 받으면 어떤 내용을 받게 되는지, 가상의 인테리어 업체로 만든 예시입니다.',
}

type Level = '시급' | '보완'

const levelStyle: Record<Level, string> = {
  시급: 'bg-brand text-white',
  보완: 'border border-ink text-ink',
}

const profile = [
  ['사업 지역', '수원 · 용인 · 화성'],
  ['운영 기간', '7년'],
  ['주요 서비스', '아파트 전체 리모델링'],
  ['주요 고객', '구축 아파트 매매 및 입주 예정자'],
  ['블로그 누적 게시글', '186편'],
  ['최근 3개월 발행', '24편'],
  ['월평균 블로그 방문', '1,200회'],
  ['월평균 블로그 상담 문의', '2건'],
]

const summary: { area: string; level: Level; line: string }[] = [
  { area: '검색 노출', level: '보완', line: '시공 사례 중심의 제목이라 새 고객과 만날 검색어가 부족합니다.' },
  { area: '키워드 전략', level: '시급', line: "'지역 + 인테리어' 같은 대형 키워드에만 집중되어 있습니다." },
  { area: '콘텐츠 설득력', level: '시급', line: '완성된 공간은 보이지만 시공 과정과 업체의 판단 기준이 보이지 않습니다.' },
  { area: '업체 차별화', level: '시급', line: '경쟁 업체와 구분되는 전문성과 강점이 드러나지 않습니다.' },
  { area: '상담 전환', level: '시급', line: '견적 문의 전 고객이 느끼는 불안을 풀어 주지 못합니다.' },
  { area: '네이버 플레이스', level: '보완', line: '시공 분야와 상담 절차 안내가 구체적이지 않습니다.' },
]

const currentTitles = [
  '수원 인테리어 시공 후기',
  '영통구 32평 아파트 인테리어',
  '화이트톤 인테리어 시공 사례',
  '수원 아파트 리모델링 완료',
  '깔끔한 모던 인테리어',
]

const keywordStages = [
  { stage: '1단계 · 정보 탐색', main: '아파트 인테리어', subs: ['30평대 인테리어 비용', '구축 아파트 리모델링 순서'] },
  {
    stage: '2단계 · 구체적인 고민',
    main: '32평 구축 아파트 리모델링 비용',
    subs: ['샷시 교체 없이 인테리어', '인테리어 추가 비용 발생 이유'],
  },
  {
    stage: '3단계 · 업체 비교',
    main: '수원 구축 아파트 인테리어',
    subs: ['영통 32평 아파트 리모델링', '수원 인테리어 업체 선택 기준'],
  },
  {
    stage: '4단계 · 상담 및 계약',
    main: '수원 아파트 인테리어 견적',
    subs: ['수원 인테리어 상담', '인테리어 계약 전 확인사항'],
  },
]

const worries = [
  '견적을 받은 뒤에 추가 비용이 생기지 않을까?',
  '공사 기간이 길어지면 어떻게 하지?',
  '사진은 예쁜데, 실제 마감도 꼼꼼할까?',
  '문제가 생기면 A/S를 받을 수 있을까?',
  '내가 원하는 예산으로 공사할 수 있을까?',
]

const titleFixes = [
  ['수원 32평 아파트 인테리어 후기', '수원 32평 아파트 인테리어, 예산을 줄여도 포기하지 말아야 할 3가지'],
  ['구축 아파트 리모델링 사례', '구축 아파트 리모델링, 철거 후 추가 비용이 발생하는 이유'],
  ['화이트톤 주방 인테리어', '30평대 주방 인테리어, 예쁜 디자인보다 먼저 고려해야 할 동선'],
  ['샷시 시공 완료', '아파트 인테리어 비용이 부담된다면? 샷시 교체가 필요한 경우와 아닌 경우'],
  ['수원 인테리어 업체 소개', '수원 인테리어 업체 선택 전, 견적서에서 반드시 비교해야 할 항목'],
  ['욕실 리모델링 후기', '욕실 리모델링, 타일 디자인보다 방수 공사가 중요한 이유'],
]

const competitors = {
  head: ['분석 항목', '진단 업체', 'A업체', 'B업체', 'C업체'],
  rows: [
    ['월평균 발행량', '8편', '12편', '6편', '15편'],
    ['시공 사례', '충분', '충분', '충분', '충분'],
    ['고객 고민 해결형 글', '부족', '충분', '보통', '충분'],
    ['비용 관련 콘텐츠', '없음', '있음', '있음', '있음'],
    ['시공 과정 설명', '부족', '충분', '충분', '보통'],
    ['A/S 안내', '없음', '있음', '있음', '있음'],
    ['대표자 철학', '없음', '있음', '없음', '있음'],
    ['상담 절차 안내', '부족', '충분', '보통', '충분'],
  ],
}

const plan = [
  {
    week: '1주',
    title: '기본 구조 정비',
    items: ['블로그 프로필 · 업체 소개 수정', '주요 시공 분야 명확하게 표시', '견적 문의 · 상담 절차 정리', '플레이스 대표사진 · 소개글 점검'],
  },
  {
    week: '2주',
    title: '검색 키워드 개선',
    items: ['지역 · 평수 · 시공 유형별 키워드 분류', '기존 블로그 제목 점검', '고객 고민 중심의 새 글 발행'],
  },
  {
    week: '3주',
    title: '업체 차별화',
    items: ['대표자의 시공 철학 글 작성', '견적 · 추가 비용 관련 글 발행', '시공 과정과 문제 해결 사례 발행', 'A/S 기준 안내'],
  },
  {
    week: '4주',
    title: '성과 분석',
    items: ['검색 유입 키워드 확인', '글별 방문자 수 확인', '견적 문의 유입 경로 확인', '다음 달 운영 방향 설정'],
  },
]

function Badge({ level }: { level: Level }) {
  return <span className={`shrink-0 px-2 py-0.5 text-xs font-bold ${levelStyle[level]}`}>{level}</span>
}

function SectionTitle({ no, children }: { no: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-3 border-t-2 border-ink pt-8">
      <span className="text-sm font-bold text-brand">{no}</span>
      <h2 className="text-xl font-bold text-ink md:text-2xl">{children}</h2>
    </div>
  )
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-sm leading-relaxed text-muted-foreground">※ {children}</p>
}

export default function ReportSamplePage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-secondary pt-16 md:pt-[4.5rem]">
        <div className="mx-auto max-w-3xl px-5 pb-24 pt-12 md:px-8 md:pt-20">
          <p className="border-l-4 border-brand bg-white px-5 py-4 text-[15px] leading-relaxed text-ink">
            <strong>예시 리포트입니다.</strong> 업체 정보와 수치는 모두 이해를 돕기 위한 가상 설정입니다. 실제
            리포트는 사장님 업체의 블로그와 플레이스를 직접 살펴보고 작성합니다.
          </p>

          <article className="mt-6 space-y-14 bg-white px-6 py-10 md:px-12 md:py-14">
            {/* 표지 */}
            <header>
              <p className="text-xs font-bold tracking-widest text-muted-foreground">GODA AGENCY · SAMPLE REPORT</p>
              <p className="mt-6 text-sm font-semibold text-brand">블로그 · 플레이스 진단 리포트</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">수원 ○○인테리어</h1>
              <p className="mt-2 text-sm text-muted-foreground">가상 업체 · 주거공간 인테리어 전문</p>

              <dl className="mt-8 divide-y divide-border border-y-2 border-ink text-[15px]">
                {profile.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="text-right font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 bg-secondary px-5 py-4">
                <p className="text-sm font-semibold text-muted-foreground">대표님의 고민</p>
                <p className="mt-2 leading-relaxed text-ink">
                  “시공 사진도 꾸준히 올리고 블로그도 운영하는데, 견적 문의가 거의 들어오지 않습니다. 다른 업체와
                  비교해서 시공 실력이 부족하다고 생각하지는 않습니다.”
                </p>
              </div>
            </header>

            {/* 01 한 줄 진단 */}
            <section>
              <SectionTitle no="01">한 줄 진단</SectionTitle>
              <p className="mt-5 text-lg font-bold leading-relaxed text-ink md:text-xl">
                시공 실력은 보여주고 있지만,{' '}
                <span className="text-brand">고객이 이 업체를 선택해야 하는 이유는 보여주지 못하고 있습니다.</span>
              </p>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {summary.map((s) => (
                  <li key={s.area} className="flex items-start gap-3 py-3">
                    <Badge level={s.level} />
                    <p className="text-[15px] leading-relaxed text-ink">
                      <strong>{s.area}</strong>
                      <span className="text-muted-foreground"> · {s.line}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            {/* 02 키워드 진단 */}
            <section>
              <SectionTitle no="02">키워드 진단</SectionTitle>
              <h3 className="mt-6 text-sm font-semibold text-muted-foreground">지금 블로그 제목</h3>
              <ul className="mt-2 space-y-1 text-[15px] text-ink">
                {currentTitles.map((t) => (
                  <li key={t}>· {t}</li>
                ))}
              </ul>
              <p className="mt-4 leading-relaxed text-ink">
                틀린 제목은 아닙니다. 다만 모두 <strong>시공 결과</strong>를 보여주는 데 집중되어 있습니다. 고객이 업체를
                알아보기 전부터 검색하는 말까지 넓혀야 합니다.
              </p>

              <h3 className="mt-8 text-sm font-semibold text-brand">고객의 검색 단계별 키워드 구조</h3>
              <ol className="mt-3 grid gap-3 sm:grid-cols-2">
                {keywordStages.map((k) => (
                  <li key={k.stage} className="border border-border p-5">
                    <p className="text-xs font-bold text-brand">{k.stage}</p>
                    <p className="mt-2 font-bold text-ink">{k.main}</p>
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      {k.subs.map((s) => (
                        <li key={s}>└ {s}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
              <Note>실제 검색량을 조사한 키워드가 아니라, 고객의 검색 의도를 설명하기 위한 예시입니다.</Note>
            </section>

            {/* 03 콘텐츠 설득력 */}
            <section>
              <SectionTitle no="03">콘텐츠 설득력 진단</SectionTitle>
              <h3 className="mt-6 text-sm font-semibold text-muted-foreground">지금 상태</h3>
              <p className="mt-2 leading-relaxed text-ink">
                시공 전후 사진은 충분합니다. 하지만 고객이 왜 이 업체에 공사를 맡겨야 하는지 판단할 정보가 부족합니다.
              </p>

              <div className="mt-5 bg-secondary px-5 py-4">
                <h3 className="text-sm font-semibold text-muted-foreground">고객의 속마음</h3>
                <ul className="mt-2 space-y-1 text-[15px] font-medium leading-relaxed text-ink">
                  {worries.map((w) => (
                    <li key={w}>“{w}”</li>
                  ))}
                </ul>
              </div>

              <h3 className="mt-5 text-sm font-semibold text-brand">개선 방향</h3>
              <p className="mt-2 leading-relaxed text-ink">
                완성된 공간만 보여주지 말고, 시공 중 어떤 문제가 있었는지, 어떤 기준으로 자재를 골랐는지, 고객의 예산에
                맞춰 무엇을 조정했는지 설명해야 합니다.
              </p>
              <p className="mt-4 border-l-4 border-brand pl-4 font-bold leading-relaxed text-ink">
                사진은 시공 결과를 보여주지만, 글은 업체의 실력과 판단 기준을 보여줍니다.
              </p>
            </section>

            {/* 04 제목 개선 */}
            <section>
              <SectionTitle no="04">블로그 제목 개선 전후</SectionTitle>
              <ul className="mt-6 space-y-3">
                {titleFixes.map(([before, after]) => (
                  <li key={before} className="border border-border p-4">
                    <p className="text-sm text-muted-foreground line-through decoration-muted-foreground/50">{before}</p>
                    <p className="mt-1.5 flex gap-2 font-semibold leading-snug text-ink">
                      <span className="text-brand">→</span>
                      <span>{after}</span>
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 leading-relaxed text-ink">
                키워드를 넣는 데서 끝나지 않고, <strong>고객이 이 글을 읽을 이유</strong>를 제목에서 만들어 줍니다.
              </p>
            </section>

            {/* 05 경쟁 업체 비교 */}
            <section>
              <SectionTitle no="05">경쟁 업체 비교 진단</SectionTitle>
              <div className="mt-6">
                <table className="w-full table-fixed border-collapse text-[13px] sm:text-sm">
                  <colgroup>
                    <col className="w-[34%]" />
                  </colgroup>
                  <thead>
                    <tr className="border-b-2 border-ink">
                      {competitors.head.map((h, i) => (
                        <th
                          key={h}
                          className={`py-2 pr-1 align-bottom font-semibold leading-tight ${i === 0 ? 'text-left' : 'text-center'} ${i === 1 ? 'text-brand' : 'text-ink'}`}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {competitors.rows.map((r) => (
                      <tr key={r[0]} className="border-b border-border">
                        {r.map((c, i) => (
                          <td
                            key={i}
                            className={`py-2 pr-1 leading-snug ${i === 0 ? 'text-muted-foreground' : 'text-center'} ${
                              i === 1 ? `font-bold ${['없음', '부족'].includes(c) ? 'text-brand' : 'text-ink'}` : 'text-ink'
                            }`}
                          >
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Note>가상의 경쟁 업체 3곳과 비교한 예시입니다.</Note>

              <div className="mt-5 bg-secondary px-5 py-4">
                <p className="text-sm font-semibold text-muted-foreground">고다의 분석 의견</p>
                <p className="mt-2 leading-relaxed text-ink">
                  발행량은 경쟁사보다 크게 부족하지 않습니다. 글을 무작정 늘리기보다, 고객의 선택에 영향을 주는 글을
                  먼저 채우는 것이 우선입니다.
                </p>
              </div>
            </section>

            {/* 06 30일 개선 계획 */}
            <section>
              <SectionTitle no="06">30일 개선 계획</SectionTitle>
              <ol className="mt-6 grid gap-3 sm:grid-cols-2">
                {plan.map((p) => (
                  <li key={p.week} className="border border-border p-5">
                    <p className="text-sm font-bold text-brand">{p.week}</p>
                    <p className="mt-1 text-lg font-bold text-ink">{p.title}</p>
                    <ul className="mt-3 space-y-1 text-[15px] leading-relaxed text-ink">
                      {p.items.map((it) => (
                        <li key={it}>· {it}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>

            {/* 07 종합 의견 */}
            <section>
              <SectionTitle no="07">고다 대표의 종합 진단 의견</SectionTitle>
              <div className="mt-6 space-y-4 leading-relaxed text-ink">
                <p className="text-lg font-bold">지금 블로그의 가장 큰 문제는 글의 개수가 아닙니다.</p>
                <p>
                  이미 충분한 시공 경험이 있고, 보여줄 결과물도 있습니다. 다만 그 경험이 고객을 설득하는 글로 만들어지지
                  않고 있습니다.
                </p>
                <p>
                  인테리어를 알아보는 고객은 예쁜 공간만 찾지 않습니다. 적지 않은 비용을 내야 하는 만큼, 믿고 맡길 수
                  있는 업체를 찾습니다. 견적은 투명한지, 공사 중 문제가 생기면 어떻게 대응하는지, 공사가 끝난 뒤에도
                  책임을 지는지 궁금해합니다. 그런데 지금 블로그에는 이 질문들에 대한 답이 없습니다.
                </p>
                <p>
                  필요한 것은 시공 사진을 더 올리는 일이 아닙니다. 고객이 검색하는 질문을 찾고, 그 질문에 대표님의 경험과
                  전문성으로 답하는 글을 쌓는 것입니다.
                </p>
                <p className="border-l-4 border-brand pl-4 font-bold">
                  검색에서 발견되고, 글을 읽으며 신뢰가 쌓이고, 결국 상담을 신청하는 구조.
                  <br />
                  고다 에이전시가 제안하는 개선 방향입니다.
                </p>
                <p className="pt-2 text-right text-sm text-muted-foreground">
                  고다 에이전시 대표 {siteConfig.company.representative}
                </p>
              </div>
            </section>
          </article>

          <div className="mt-6 bg-white px-6 py-6 md:px-12">
            <p className="font-semibold text-ink">15만 원 진단 리포트에 포함되는 것</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              현재 상태 진단, 키워드 구조 방향, 맞춤 제목 개선 예시, 경쟁 업체 비교, 30일 개선 계획, 대표 종합 의견.
            </p>
            <p className="mt-4 font-semibold text-ink">진단 + 1:1 컨설팅(50만 원)에서 더 하는 것</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              검색량을 조사한 본격적인 키워드 발굴, 우리 업체 키워드와 먼저 써야 할 글 주제 확정, 2시간 1:1 컨설팅.
            </p>
          </div>

          <div className="mt-10 text-center">
            <p className="text-[15px] text-ink">진단 리포트 15만 원 (부가세 별도) · 접수 후 영업일 기준 7일 이내 전달</p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={siteConfig.businessContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center bg-brand px-7 py-4 font-semibold text-white transition-colors hover:bg-brand-strong"
              >
                사업자 블로그 컨설팅 신청 →
              </a>
              <a
                href="/services/business"
                className="inline-flex justify-center border border-ink bg-white px-7 py-4 font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
              >
                상품 다시 보기
              </a>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
