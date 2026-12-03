import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: '진단 리포트 샘플',
  description:
    '사업자 블로그·플레이스 진단 리포트(15만 원)를 받으면 어떤 내용을 받게 되는지, 가상의 수원 아파트 인테리어 업체로 만든 예시입니다.',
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
  ['방문 대비 상담 문의 비율', '약 0.17%'],
]

const contentMix = [
  { type: '시공 완료 후기', count: 22 },
  { type: '업체 및 서비스 소개', count: 1 },
  { type: '상담 및 견적 안내', count: 1 },
  { type: '고객 고민 해결형 콘텐츠', count: 0 },
  { type: '비용 및 공사 과정 콘텐츠', count: 0 },
]
const contentTotal = contentMix.reduce((s, c) => s + c.count, 0)

const summary: { area: string; level: Level; line: string }[] = [
  { area: '검색 노출', level: '보완', line: '업체 이름을 모르는 고객이 블로그를 만날 기회가 적습니다.' },
  { area: '키워드 활용', level: '시급', line: "'지역 + 인테리어' 같은 대형 키워드에만 집중되어 있습니다." },
  { area: '콘텐츠 설득력 · 차별화', level: '시급', line: '완성된 공간은 보이지만 업체의 판단 기준과 강점이 보이지 않습니다.' },
  { area: '상담 문의 동선', level: '시급', line: '견적 문의 전 고객의 불안을 풀어 주지 못하고, 문의 방법도 흩어져 있습니다.' },
  { area: '네이버 플레이스', level: '보완', line: '시공 분야와 상담 절차 안내가 구체적이지 않습니다.' },
]

const currentTitles = [
  '수원 인테리어 시공 후기',
  '영통구 32평 아파트 인테리어',
  '화이트톤 인테리어 시공 사례',
  '수원 아파트 리모델링 완료',
  '깔끔한 모던 인테리어',
]

const stages = [
  { stage: '1단계 · 정보 탐색', example: '30평대 인테리어 비용', has: false },
  { stage: '2단계 · 구체적인 고민', example: '인테리어 추가 비용 발생 이유', has: false },
  { stage: '3단계 · 업체 비교', example: '수원 인테리어 업체 선택 기준', has: false },
  { stage: '4단계 · 상담 및 계약', example: '수원 아파트 인테리어 견적', has: true },
]

const compareHead = ['분석 항목', '진단 업체', 'A업체', 'B업체', 'C업체']

const placeRows = [
  ['방문자 리뷰', '38건', '210건', '95건', '340건'],
  ['블로그 리뷰', '4건', '56건', '21건', '88건'],
  ['시공 사례 사진', '부족', '충분', '보통', '충분'],
  ['시공 가능 지역 안내', '없음', '있음', '있음', '있음'],
  ['상담 절차', '없음', '있음', '일부', '있음'],
  ['견적 문의 방법', '전화만', '다양', '전화만', '다양'],
  ['A/S 안내', '없음', '있음', '없음', '있음'],
  ['리뷰 답글 관리', '없음', '꾸준', '가끔', '꾸준'],
]

const weak = ['없음', '부족', '전화만']

const competitors = {
  head: compareHead,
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

const worries = [
  '견적을 받은 뒤에 추가 비용이 생기지 않을까?',
  '공사 기간이 길어지면 어떻게 하지?',
  '사진은 예쁜데, 실제 마감도 꼼꼼할까?',
  '문제가 생기면 A/S를 받을 수 있을까?',
  '내가 원하는 예산으로 공사할 수 있을까?',
]

const titleFixes = [
  {
    before: '수원 32평 아파트 인테리어 후기',
    after: '수원 32평 아파트 인테리어, 예산을 줄여도 포기하지 말아야 할 3가지',
    basis: "'지역 + 평형 + 인테리어' 조합. 평형까지 넣어 검색하는 고객은 공사를 이미 결정하고 업체를 고르는 단계입니다.",
    intent: "예산이 걱정인 고객에게 '줄여도 되는 것과 줄이면 안 되는 것'의 기준을 먼저 보여 주어, 업체의 판단력을 드러냅니다.",
  },
  {
    before: '구축 아파트 리모델링 사례',
    after: '구축 아파트 리모델링, 철거 후 추가 비용이 발생하는 이유',
    basis: "'구축 아파트 + 추가 비용' 조합. 견적을 받기 전 고객이 가장 불안해하는 지점을 그대로 담았습니다.",
    intent: '추가 비용이 생기는 이유를 업체가 먼저 설명해 견적의 투명성을 보여 주고, 상담 전 불안을 줄입니다.',
  },
  {
    before: '수원 인테리어 업체 소개',
    after: '수원 인테리어 업체 선택 전, 견적서에서 반드시 비교해야 할 항목',
    basis: "'지역 + 업체 선택 기준' 조합. 여러 업체의 견적을 놓고 비교하는 고객이 찾는 말입니다.",
    intent: '비교 기준을 업체가 먼저 제시해, 비교하는 고객에게 신뢰를 주고 자연스럽게 견적 상담으로 연결합니다.',
  },
]

const plan = [
  {
    week: '1주',
    title: '기본 구조 정비',
    items: ['블로그 프로필 · 업체 소개 수정', '주요 시공 분야 명확하게 표시', '견적 문의 · 상담 절차 정리', '플레이스 대표사진 · 소개글 점검'],
  },
  {
    week: '2주',
    title: '검색 접점 넓히기',
    items: ['기존 블로그 제목 점검', '시공 후기 사이에 고객 고민형 글 발행', '제목 개선 예시 3개 적용'],
  },
  {
    week: '3주',
    title: '업체 차별화',
    items: ['대표자의 시공 철학 글 작성', '견적 · 추가 비용 관련 글 발행', '시공 과정과 문제 해결 사례 발행', 'A/S 기준 안내'],
  },
  {
    week: '4주',
    title: '결과 확인',
    items: ['검색 유입 키워드 확인', '글별 방문자 수 확인', '견적 문의 유입 경로 확인', '다음 달 운영 방향 정리'],
  },
]

function Badge({ level }: { level: Level }) {
  return <span className={`shrink-0 px-2 py-0.5 text-xs font-bold ${levelStyle[level]}`}>{level}</span>
}

function SectionTitle({ no, level, children }: { no: string; level?: Level; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t-2 border-ink pt-8">
      <span className="text-sm font-bold text-brand">{no}</span>
      <h2 className="text-xl font-bold text-ink md:text-2xl">{children}</h2>
      {level && <Badge level={level} />}
    </div>
  )
}

function Label({ children, brand }: { children: React.ReactNode; brand?: boolean }) {
  return <h3 className={`mt-6 text-sm font-semibold ${brand ? 'text-brand' : 'text-muted-foreground'}`}>{children}</h3>
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-ink">
      {items.map((t) => (
        <li key={t}>· {t}</li>
      ))}
    </ul>
  )
}

function Fixes({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-ink">
      {items.map((t) => (
        <li key={t} className="flex gap-2">
          <span className="text-brand">→</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

function CompareTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table className="mt-3 w-full table-fixed border-collapse text-[13px] sm:text-sm">
      <colgroup>
        <col className="w-[34%]" />
      </colgroup>
      <thead>
        <tr className="border-b-2 border-ink">
          {head.map((h, i) => (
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
        {rows.map((r) => (
          <tr key={r[0]} className="border-b border-border">
            {r.map((c, i) => (
              <td
                key={i}
                className={`py-2 pr-1 leading-snug ${i === 0 ? 'text-muted-foreground' : 'text-center'} ${
                  i === 1 ? `font-bold ${weak.includes(c) ? 'text-brand' : 'text-ink'}` : 'text-ink'
                }`}
              >
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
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
          <div className="space-y-2 border-l-4 border-brand bg-white px-5 py-4 text-[15px] leading-relaxed text-ink">
            <p>
              <strong>예시 리포트입니다.</strong> 업체 정보, 모든 수치, 경쟁 업체는 이해를 돕기 위한 가상 설정입니다.
              실제 검색량이나 검색 순위를 조사한 결과가 아니며, 실제 고객사의 성과도 아닙니다.
            </p>
            <p className="text-muted-foreground">
              실제 리포트는 대표님 업체의 블로그와 플레이스를 직접 살펴보고 작성하며, 검색 결과 화면, 블로그 제목 목록,
              플레이스 화면 같은 분석 근거 자료가 함께 들어갑니다.
            </p>
          </div>

          <article className="mt-6 space-y-14 bg-white px-6 py-10 md:px-12 md:py-14">
            <header>
              <p className="text-xs font-bold tracking-widest text-muted-foreground">GODA AGENCY · SAMPLE REPORT</p>
              <p className="mt-6 text-sm font-semibold text-brand">블로그 · 플레이스 진단 리포트</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">수원 ○○인테리어</h1>
              <p className="mt-2 text-sm text-muted-foreground">가상 업체 · 주거공간 인테리어 전문</p>
            </header>

            {/* 01 업체 기본 현황 */}
            <section>
              <SectionTitle no="01">업체 기본 현황</SectionTitle>
              <dl className="mt-6 divide-y divide-border border-y border-border text-[15px]">
                {profile.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="text-right font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 bg-secondary px-5 py-4">
                <p className="text-sm font-semibold text-muted-foreground">대표님의 고민</p>
                <p className="mt-2 leading-relaxed text-ink">
                  “시공 사진도 꾸준히 올리고 블로그도 운영하는데, 견적 문의가 거의 들어오지 않습니다. 다른 업체와
                  비교해서 시공 실력이 부족하다고 생각하지는 않습니다.”
                </p>
              </div>
              <Note>
                업체 정보와 수치는 모두 가상 설정입니다. 상담 문의 비율은 가상의 방문 1,200회와 문의 2건으로 계산한 값으로,
                실제 업체의 전환율과는 다릅니다.
              </Note>
            </section>

            {/* 02 종합 진단 */}
            <section>
              <SectionTitle no="02">종합 진단</SectionTitle>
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

            {/* 03 검색 노출 진단 */}
            <section>
              <SectionTitle no="03" level="보완">
                검색 노출 진단
              </SectionTitle>
              <Label>지금 상태</Label>
              <Bullets
                items={[
                  '제목과 글이 업체 이름과 시공 후기 위주라, 업체 이름을 모르는 고객이 검색으로 만날 수 있는 글이 적습니다.',
                  '최근 3개월 글 24편 중 22편이 시공 완료 후기입니다. 같은 형식의 글이 반복되어 새로운 검색어와 만날 기회가 적습니다.',
                ]}
              />
              <Label brand>개선 방향</Label>
              <Fixes
                items={[
                  '시공 후기 사이사이에, 고객이 공사 전에 궁금해하는 주제(비용 · 순서 · 기간)의 글을 섞습니다.',
                  '업체 이름을 모르는 고객이 처음 만나는 글을 만드는 것이 목표입니다.',
                ]}
              />
            </section>

            {/* 04 키워드 활용 현황 */}
            <section>
              <SectionTitle no="04" level="시급">
                키워드 활용 현황
              </SectionTitle>
              <Label>지금 블로그 제목</Label>
              <Bullets items={currentTitles} />
              <p className="mt-4 leading-relaxed text-ink">
                틀린 제목은 아닙니다. 다만 모두 <strong>시공 결과</strong>를 보여주는 데 집중되어 있고, &lsquo;수원
                인테리어&rsquo;처럼 경쟁이 많은 대형 키워드에 몰려 있습니다.
              </p>

              <Label>최근 3개월 발행 글 {contentTotal}편, 유형별 분포</Label>
              <ul className="mt-3 space-y-3">
                {contentMix.map((c) => {
                  const pct = (c.count / contentTotal) * 100
                  const top = c.count === Math.max(...contentMix.map((m) => m.count))
                  return (
                    <li key={c.type}>
                      <div className="flex items-baseline justify-between gap-3 text-[15px]">
                        <span className="text-ink">{c.type}</span>
                        <span className={`shrink-0 font-bold ${c.count === 0 ? 'text-brand' : 'text-ink'}`}>
                          {c.count}편
                        </span>
                      </div>
                      <div className="mt-1 h-2.5 bg-secondary">
                        <div
                          className={`h-full ${top ? 'bg-brand' : 'bg-ink'}`}
                          style={{ width: `${pct}%`, minWidth: c.count ? '4px' : 0 }}
                        />
                      </div>
                    </li>
                  )
                })}
              </ul>
              <p className="mt-4 leading-relaxed text-ink">
                시공 후기 비중이 <strong className="text-brand">91.7%</strong>입니다. 고객이 공사 전에 찾는 고민 해결형 글과
                비용 · 공사 과정 글은 한 편도 없습니다.
              </p>

              <Label brand>고객의 검색 단계로 본 빈자리</Label>
              <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                {stages.map((s) => (
                  <li key={s.stage} className="flex items-start justify-between gap-3 border border-border p-4">
                    <div>
                      <p className="text-xs font-bold text-brand">{s.stage}</p>
                      <p className="mt-1 font-semibold text-ink">예) {s.example}</p>
                    </div>
                    <span
                      className={`shrink-0 px-2 py-0.5 text-xs font-bold ${s.has ? 'bg-secondary text-muted-foreground' : 'bg-brand text-white'}`}
                    >
                      {s.has ? '일부 있음' : '없음'}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 leading-relaxed text-ink">
                지금 글은 고객이 업체를 고르기 직전 단계에만 몰려 있습니다. 그 전 단계에서 고민하는 고객과는 만나지
                못하고 있습니다.
              </p>
              <Note>
                예시 키워드는 실제 검색량이나 검색 순위를 조사한 것이 아니라, 고객의 검색 의도를 설명하기 위한 것입니다.
              </Note>
            </section>

            {/* 05 경쟁 업체 비교 */}
            <section>
              <SectionTitle no="05">경쟁 업체 3곳 비교</SectionTitle>
              <Label>블로그 비교</Label>
              <CompareTable head={competitors.head} rows={competitors.rows} />
              <Label>네이버 플레이스 비교</Label>
              <CompareTable head={compareHead} rows={placeRows} />
              <Note>A · B · C업체와 표 안의 모든 수치는 가상 설정입니다.</Note>
              <div className="mt-5 bg-secondary px-5 py-4">
                <p className="text-sm font-semibold text-muted-foreground">고다의 분석 의견</p>
                <p className="mt-2 leading-relaxed text-ink">
                  블로그 발행량은 경쟁 업체보다 크게 부족하지 않습니다. 차이는 글의 개수가 아니라, 블로그와 플레이스 모두에서
                  상담 절차 · 문의 방법 · A/S처럼 고객의 불안을 줄이는 정보가 비어 있다는 점입니다. 글을 무작정 늘리기보다
                  이 빈자리를 먼저 채우는 것이 우선입니다.
                </p>
              </div>
            </section>

            {/* 06 콘텐츠 설득력 및 업체 차별화 */}
            <section>
              <SectionTitle no="06" level="시급">
                콘텐츠 설득력 및 업체 차별화
              </SectionTitle>
              <Label>지금 상태</Label>
              <Bullets
                items={[
                  '시공 전후 사진은 충분하지만, 고객이 왜 이 업체에 맡겨야 하는지 판단할 정보가 부족합니다.',
                  '7년의 시공 경험, 자재를 고르는 기준, A/S 원칙이 글에 드러나지 않아 경쟁 업체와 구분되지 않습니다.',
                ]}
              />
              <div className="mt-5 bg-secondary px-5 py-4">
                <h3 className="text-sm font-semibold text-muted-foreground">고객의 속마음</h3>
                <ul className="mt-2 space-y-1 text-[15px] font-medium leading-relaxed text-ink">
                  {worries.map((w) => (
                    <li key={w}>“{w}”</li>
                  ))}
                </ul>
              </div>
              <Label brand>개선 방향</Label>
              <Fixes
                items={[
                  '완성된 공간만 보여주지 말고, 시공 중 어떤 문제가 있었는지, 어떤 기준으로 자재를 골랐는지, 고객의 예산에 맞춰 무엇을 조정했는지 설명합니다.',
                  '대표님의 시공 철학과 견적 원칙을 한 편의 글로 정리해, 블로그 상단에 고정합니다.',
                ]}
              />
              <p className="mt-5 border-l-4 border-brand pl-4 font-bold leading-relaxed text-ink">
                사진은 시공 결과를 보여주지만, 글은 업체의 실력과 판단 기준을 보여줍니다.
              </p>
            </section>

            {/* 07 견적 및 상담 문의 동선 */}
            <section>
              <SectionTitle no="07" level="시급">
                견적 및 상담 문의 동선
              </SectionTitle>
              <Label>지금 상태</Label>
              <Bullets
                items={[
                  '글 끝에 전화번호만 있거나 문의 방법이 없는 글이 많습니다.',
                  '상담이 어떤 순서로 진행되는지(문의 → 현장 실측 → 견적 → 계약) 안내가 없습니다.',
                  '견적 상담이 무료인지, 실측 비용이 있는지 알 수 없어 고객이 문의를 미룹니다.',
                ]}
              />
              <Label brand>개선 방향</Label>
              <Fixes
                items={[
                  '모든 글 끝에 같은 상담 안내(상담 절차 · 문의 방법 · 시공 가능 지역)를 붙입니다.',
                  "'견적 상담은 이렇게 진행됩니다' 글을 하나 써서 블로그 상단에 고정합니다.",
                ]}
              />
            </section>

            {/* 08 네이버 플레이스 진단 */}
            <section>
              <SectionTitle no="08" level="보완">
                네이버 플레이스 진단
              </SectionTitle>
              <Label>지금 상태</Label>
              <Bullets
                items={[
                  '대표사진이 사무실 외관이라, 어떤 공사를 잘하는 업체인지 첫 화면에서 보이지 않습니다.',
                  '소개글에 시공 분야, 가능 지역, 상담 절차가 없습니다.',
                  '최근 리뷰에 답글이 없습니다.',
                ]}
              />
              <Label brand>개선 방향</Label>
              <Fixes
                items={[
                  '대표사진을 대표 시공 사례 사진으로 바꿉니다.',
                  '소개글은 고객이 궁금한 순서(시공 분야 → 가능 지역 → 상담 절차 → A/S)로 다시 씁니다.',
                  '서비스 항목에 평형별 시공 범위를 정리하고, 리뷰 답글은 꾸준히 답니다.',
                ]}
              />
            </section>

            {/* 09 블로그 제목 수정 전후 */}
            <section>
              <SectionTitle no="09">블로그 제목 수정 전후 비교</SectionTitle>
              <ul className="mt-6 space-y-3">
                {titleFixes.map((t) => (
                  <li key={t.before} className="border border-border p-4">
                    <p className="text-sm text-muted-foreground line-through decoration-muted-foreground/50">{t.before}</p>
                    <p className="mt-1.5 flex gap-2 font-semibold leading-snug text-ink">
                      <span className="text-brand">→</span>
                      <span>{t.after}</span>
                    </p>
                    <dl className="mt-4 space-y-2 border-t border-border pt-3 text-sm leading-relaxed">
                      <div>
                        <dt className="font-semibold text-muted-foreground">키워드 선정 기준</dt>
                        <dd className="mt-0.5 text-ink">{t.basis}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-brand">수정 의도</dt>
                        <dd className="mt-0.5 text-ink">{t.intent}</dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
              <p className="mt-4 leading-relaxed text-ink">
                키워드를 넣는 데서 끝나지 않고, <strong>고객이 이 글을 읽을 이유</strong>를 제목에서 만들어 줍니다.
              </p>            </section>

            {/* 10 30일 개선 계획 */}
            <section>
              <SectionTitle no="10">30일 개선 계획</SectionTitle>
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

            {/* 11 종합 의견 */}
            <section>
              <SectionTitle no="11">고다 대표의 종합 진단 의견</SectionTitle>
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

          <div className="mt-6 space-y-5 bg-white px-6 py-6 md:px-12">
            <div>
              <p className="text-lg font-bold text-ink">진단 다음에는, 설계와 실행이 있습니다</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                진단 리포트는 문제를 찾는 단계입니다. 리포트만으로도 30일 동안 직접 실천할 수 있도록 구성했고, 찾은 문제를
                구체적인 키워드 전략과 발행 계획으로 바꾸고 싶으시다면 다음 단계를 선택하시면 됩니다.
              </p>
            </div>
            <div>
              <p className="font-semibold text-ink">
                <span className="text-brand">진단</span> · 15만 원 — 이 리포트를 받습니다
              </p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                블로그 · 플레이스 진단, 경쟁 업체 3곳 비교, 기존 키워드 및 콘텐츠 분석, 고객 선택 및 상담 전환 구조 진단,
                제목 개선 예시 3개, 개선 우선순위 및 30일 기본 실천 계획, 대표 종합 의견, 분석 근거 자료
              </p>
            </div>
            <div>
              <p className="font-semibold text-ink">
                <span className="text-brand">설계</span> · 50만 원 — 리포트에 더해
              </p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                맞춤 키워드 발굴, 검색량 · 경쟁도 분석, 카테고리 · 콘텐츠 구조 설계, 차별화 전략, 맞춤 제목 20개, 한 달
                발행 계획, 2시간 1:1 컨설팅
              </p>
            </div>
            <div>
              <p className="font-semibold text-ink">
                <span className="text-brand">실행 및 검증</span> · 100만 원 — 컨설팅에 더해
              </p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                4주 운영 코칭, 글 8편 첨삭, 반응 · 유입 분석, 전략 재조정, 다음 달 운영 방향 제안
              </p>
            </div>
            <p className="text-sm text-muted-foreground">모든 가격은 부가세 별도입니다.</p>
          </div>

          <div className="mt-10 text-center">
            <p className="text-[15px] text-ink">진단 리포트는 접수 후 영업일 기준 7일 이내 전달됩니다.</p>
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
