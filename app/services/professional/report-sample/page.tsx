import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { siteConfig } from '@/lib/site-config'
import {
  type Level,
  Badge,
  BarList,
  Bullets,
  Callout,
  CompareTable,
  Fixes,
  Label,
  Note,
  Profile,
  Quotes,
  ReportDisclaimer,
  SectionTitle,
  TitleFix,
} from '@/components/report'
import { ProDiagnosisTiers } from '@/components/pro-diagnosis-tiers'

export const metadata: Metadata = {
  title: '전문직 블로그 진단 리포트 샘플',
  description:
    '고다 에이전시의 전문직 블로그 진단 리포트를 가상의 법률사무소로 만든 예시입니다. 무료 사전 진단에서 드리는 항목과 계약 후 고다 에이전시가 드리는 항목을 함께 보여 드립니다.',
}

const profile = [
  ['지역', '수도권'],
  ['변호사 경력', '8년'],
  ['주요 업무 분야', '형사 · 이혼'],
  ['블로그 운영 기간', '1년 6개월'],
  ['누적 게시글', '320편'],
  ['월평균 발행', '20편'],
  ['월평균 방문', '3,200회'],
  ['월평균 상담 문의', '1건 (대표 변호사 제공 자료)'],
  ['방문 대비 상담 문의 비율', '약 0.03%'],
]

const summary: { area: string; level: Level; line: string }[] = [
  { area: '검색 노출', level: '보완', line: '경쟁이 치열한 지역 · 대형 법률 키워드에 집중되어 있습니다.' },
  { area: '키워드 전략', level: '시급', line: '구체적인 사건과 상황을 검색하는 잠재 의뢰인을 위한 키워드가 부족합니다.' },
  { area: '콘텐츠 전문성', level: '보완', line: '법률 설명은 충분하지만 실제 사건 대응 경험이 드러나지 않습니다.' },
  { area: '변호사 차별화', level: '시급', line: '다른 변호사의 블로그와 구분되는 판단 기준이 없습니다.' },
  { area: '상담 전환', level: '시급', line: '정보를 얻은 독자가 이 변호사에게 상담을 신청할 이유가 부족합니다.' },
  { area: '업무 분야 구조', level: '보완', line: '형사와 이혼 콘텐츠가 체계적으로 분류되어 있지 않습니다.' },
  { area: '광고 표현', level: '점검', line: '성과 보장으로 오인될 수 있는 문구와 사례 표현을 점검해야 합니다.' },
]

const recent20 = [
  { label: '대형 키워드 중심 콘텐츠', count: 9 },
  { label: '법률 개념 및 처벌 기준', count: 7 },
  { label: '구체적인 사건 · 상황별 콘텐츠', count: 2 },
  { label: '업무 사례 콘텐츠', count: 2 },
  { label: '변호사의 판단 기준 · 철학', count: 0 },
]

const criteria = [
  ['대형 키워드 중심', "'형사전문변호사', '○○죄'처럼 범위가 넓은 말이 제목의 중심인 글"],
  ['법률 개념 · 처벌 기준', '조문, 성립요건, 형량을 설명하는 글'],
  ['사건 · 상황별', '장소, 플랫폼, 관계 등 구체적인 상황이 제목에 드러난 글'],
  ['업무 사례', '사무소가 맡았던 사건의 대응 과정을 다룬 글'],
  ['판단 기준 · 철학', '변호사가 사건을 보는 기준과 원칙을 밝힌 글'],
]

type Fit = '양호' | '개선 필요' | '추가 확인 필요'
const fitStyle: Record<Fit, string> = {
  양호: 'bg-secondary text-muted-foreground',
  '개선 필요': 'bg-brand text-white',
  '추가 확인 필요': 'border border-ink text-ink',
}
const fit: [string, Fit][] = [
  ['기존 콘텐츠 축적', '양호'],
  ['콘텐츠 발행 지속성', '양호'],
  ['키워드 설계', '개선 필요'],
  ['콘텐츠 차별화', '개선 필요'],
  ['상담 전환 구조', '개선 필요'],
  ['자체 운영 가능 여부', '추가 확인 필요'],
]

const fieldMix = [
  { label: '형사', count: 38 },
  { label: '이혼', count: 14 },
  { label: '사무소 소개 · 공지 · 기타', count: 8 },
]

const currentTitles = [
  '형사전문변호사 선임해야 하는 이유',
  '수도권 형사전문변호사 상담',
  '이혼전문변호사 상담 후기',
  '명예훼손죄란 무엇인가',
  '통매음 처벌 및 성립요건',
]

const keywordTree = [
  { group: '성범죄', items: ['지하철 불법촬영', '술자리 강제추행', '소개팅 어플 통매음'] },
  { group: '경제범죄', items: ['게임 계정 거래 사기', '보이스피싱 전달책', '차용금 사기죄'] },
  { group: '사이버범죄', items: ['카톡 명예훼손', '게임 채팅 모욕죄', '온라인 스토킹'] },
  { group: '형사절차', items: ['경찰조사 출석 요구', '핸드폰 포렌식', '구약식기소 약식명령'] },
]

const compareHead = ['분석 항목', '진단 사무소', 'A사무소', 'B사무소', 'C사무소']
const competitorRows = [
  ['월평균 발행량', '20편', '15편', '25편', '10편'],
  ['대형 키워드 활용', '높음', '높음', '보통', '보통'],
  ['세부 사건 키워드', '부족', '충분', '보통', '충분'],
  ['지역 결합 키워드', '일부', '충분', '충분', '일부'],
  ['수사 단계별 콘텐츠', '부족', '충분', '부족', '충분'],
  ['플랫폼별 사건 콘텐츠', '없음', '있음', '없음', '있음'],
  ['의뢰인 질문형 콘텐츠', '부족', '충분', '보통', '충분'],
  ['대표 변호사의 전문성 · 신뢰 콘텐츠', '없음', '있음', '없음', '있음'],
  ['업무 분야별 카테고리', '없음', '있음', '있음', '있음'],
  ['상담 유도 문구', '공통 문구', '사건별 맞춤', '공통 문구', '사건별 맞춤'],
]

const keywordParts = [
  { kind: '사건', items: ['통매음', '명예훼손', '사기'], pick: '통매음' },
  { kind: '장소', items: ['지하철', '술자리', '직장'] },
  { kind: '플랫폼', items: ['카카오톡', '게임', '소개팅 어플'], pick: '소개팅 어플' },
  { kind: '의뢰인의 상황', items: ['초범', '합의', '고소당함'] },
  { kind: '수사 단계', items: ['경찰조사', '포렌식', '약식기소'], pick: '경찰조사' },
  { kind: '지역', items: ['강남', '수원', '관할 경찰서'] },
]

const coreProblems = [
  { area: '키워드 전략', fix: '대형 키워드 아래의 세부 사건과 의뢰인의 상황으로 키워드를 넓힙니다.' },
  { area: '변호사 차별화', fix: '사건을 볼 때의 판단 기준과 대응 과정을 보여 주는 글을 쌓습니다.' },
  { area: '상담 전환', fix: '모든 글 끝에 상담 절차와 문의 방법을 사건에 맞게 안내합니다.' },
]

const metricsGoda = [
  ['콘텐츠 발행량', '계획 대비 실행 여부'],
  ['블로그 방문자', '전체 유입 변화'],
  ['검색 유입 키워드', '새로운 검색 접점 확인'],
  ['업무 분야별 조회수', '잠재 의뢰인의 관심 분야'],
  ['주요 키워드 검색 노출', '검색 접점 변화'],
  ['플레이스 유입', '사무소에 대한 관심 변화'],
]

const metricsClient = [
  ['상담 문의 건수', '실제 문의 발생'],
  ['블로그를 통한 상담 건수', '콘텐츠의 상담 기여도'],
  ['대면 상담 건수', '문의 이후 진행 상황'],
  ['사건 수임 건수', '최종 결과'],
  ['문의 사건 유형', '다음 달 콘텐츠 방향'],
]

const worries = [
  '전과가 남으면 회사에 알려지지 않을까?',
  '경찰 조사에 혼자 가도 괜찮을까?',
  '피해자와 합의는 어떻게 해야 하지?',
  '변호사 비용은 얼마나 들까?',
  '이 변호사가 내 사건을 직접 맡아 줄까?',
]

const adChecks = [
  {
    item: "'무죄 보장', '100% 해결'처럼 결과를 보장하는 것으로 오인될 수 있는 표현",
    now: '사건 후기 글 일부에 사용',
  },
  { item: "'최고', '유일'처럼 다른 변호사와 비교하거나 최상급으로 표현하는 문구", now: '사무소 소개 글에 사용' },
  {
    item: "'○○전문변호사' 표기",
    now: '대한변호사협회 전문분야 등록 여부 확인 필요',
  },
  { item: '의뢰인이 특정될 수 있는 사건 사례 표현', now: '일부 사례에 지역 · 직업 · 날짜가 함께 노출' },
]

const titleFixes = [
  {
    before: '통매음 처벌 및 성립요건',
    after: '소개팅 어플 통매음, 만남을 제안하며 보낸 성적인 메시지가 문제가 됐다면',
    why: '조문 설명 대신, 지금 그 상황에 놓인 사람이 검색하는 말로 시작합니다.',
  },
  {
    before: '명예훼손죄란 무엇인가',
    after: '카톡 뒷담화 명예훼손, 실명을 쓰지 않았는데도 고소당할 수 있을까?',
    why: '의뢰인이 실제로 품는 의문을 제목에 그대로 담아, 끝까지 읽을 이유를 만듭니다.',
  },
  {
    before: '형사전문변호사 선임해야 하는 이유',
    after: '경찰조사 출석 요구를 받았다면, 첫 진술 전 확인해야 할 사항',
    why: '조사를 앞둔 불안한 시점에 필요한 정보를 먼저 주고, 상담으로 이어지게 합니다.',
  },
  {
    before: '이혼 재산분할 기준',
    after: '남편의 주식 · 코인 투자 손실, 이혼 재산분할에서 어떻게 반영될까?',
    why: '일반 기준 설명 대신, 요즘 의뢰인이 실제로 겪는 구체적인 쟁점을 다룹니다.',
  },
  {
    before: '상간소송 진행 방법',
    after: '배우자의 외도 증거를 잡으려 설치한 위치추적기, 오히려 형사고소를 당했다면',
    why: '이혼과 형사가 겹치는 지점을 다뤄, 두 분야를 모두 하는 변호사의 강점을 보여 줍니다.',
  },
]

const roadmap = [
  {
    when: '1개월차',
    title: '구조 정비',
    items: ['형사 · 이혼 세부 분야별 카테고리 재정리', '광고 표현 정리', '모든 글 끝에 상담 안내 블록 추가', '세부 사건 키워드 글 발행 시작'],
  },
  {
    when: '2개월차',
    title: '변호사 차별화',
    items: ['사건을 볼 때의 판단 기준 글 작성', '사건 대응 과정 글 발행', '네이버 플레이스 정비'],
  },
  {
    when: '3개월차',
    title: '반응 확인과 재설계',
    items: ['유입 키워드 · 상담 문의 경로 분석', '반응 좋은 사건 분야 확장', '다음 분기 운영 방향 정리'],
  },
]

export default function ProfessionalReportSamplePage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-secondary pt-16 md:pt-[4.5rem]">
        <div className="mx-auto max-w-3xl px-5 pb-24 pt-12 md:px-8 md:pt-20">
          <ReportDisclaimer>
            <p>
              <strong>예시 리포트입니다.</strong> 법률사무소, 변호사, 사건, 모든 수치와 경쟁 사무소는 이해를 돕기 위한
              가상 설정입니다. 실제 검색량이나 검색 순위를 조사한 결과가 아니며, 실제 고객사의 성과도 아닙니다.
            </p>
            <p className="text-muted-foreground">
              <strong className="text-ink">&lsquo;무료 진단 포함&rsquo;</strong> 표시가 있는 항목은 진단을 신청하시면
              계약 전에 무료로 드립니다(영업일 기준 7일 이내). 나머지 항목은 계약 후 고다 에이전시가 글을 쓰기 전에
              드립니다. 실제 리포트에는 검색 결과 화면, 블로그 제목 목록, 플레이스 화면 같은 분석 근거 자료가 함께
              들어갑니다.
            </p>
          </ReportDisclaimer>

          <article className="mt-6 space-y-14 bg-white px-6 py-10 md:px-12 md:py-14">
            <header>
              <p className="text-sm font-semibold text-brand">전문직 블로그 진단 리포트</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">법률사무소 ○○</h1>
              <p className="mt-2 text-sm text-muted-foreground">가상 법률사무소 · 형사 · 이혼 사건 중심</p>
            </header>

            <section>
              <SectionTitle no="01" free>
                법률사무소 기본 현황
              </SectionTitle>
              <Profile rows={profile} />
              <Callout title="대표 변호사의 고민">
                “1년 넘게 블로그 대행을 맡기고 있습니다. 글은 꾸준히 올라오고 검색에도 보이는 것 같은데, 실제 상담이나
                사건 수임으로 이어지지 않습니다.”
              </Callout>
              <Note>
                모든 정보와 수치는 가상 설정입니다. 상담 문의 비율은 가상의 방문 3,200회와 문의 1건으로 계산한 값으로,
                실제 사무소의 전환율과는 다릅니다.
              </Note>
              <Note>
                방문자 수는 블로그 관리자 통계, 상담 문의 건수는 대표 변호사님이 제공한 자료를 기준으로 합니다. 자료를
                제공받지 못한 항목은 임의로 추정하지 않고 &lsquo;자료 미제공&rsquo;으로 표시합니다.
              </Note>
            </section>

            <section>
              <SectionTitle no="02" free>
                한 줄 진단 및 핵심 문제점
              </SectionTitle>
              <p className="mt-5 text-lg font-bold leading-relaxed text-ink md:text-xl">
                320편의 글이 쌓여 있지만,{' '}
                <span className="text-brand">의뢰인이 변호사를 선택하는 과정은 설계되어 있지 않습니다.</span>
              </p>
              <p className="mt-3 leading-relaxed text-ink">
                지금 필요한 것은 발행량을 늘리는 것이 아니라, 키워드와 콘텐츠 방향을 다시 설계하는 것입니다.
              </p>
              <Label brand>핵심 문제점 3가지와 개선 방향</Label>
              <ol className="mt-3 space-y-3">
                {coreProblems.map((c, i) => (
                  <li key={c.area} className="flex gap-3 border-2 border-brand p-4">
                    <span className="flex size-7 shrink-0 items-center justify-center bg-brand text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-ink">{c.area}</p>
                      <p className="mt-0.5 text-[15px] leading-relaxed text-muted-foreground">
                        {summary.find((s) => s.area === c.area)?.line}
                      </p>
                      <p className="mt-2 flex gap-2 text-[15px] leading-relaxed text-ink">
                        <span className="text-brand">→</span>
                        <span>{c.fix}</span>
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <Label>전체 진단 항목 7가지</Label>
              <ul className="mt-3 divide-y divide-border border-y border-border">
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
              <Note>
                무료 사전 진단에서는 핵심 문제점 3가지와 개선 방향을 드리고, 7가지 항목 전체 진단은 계약 후 고다
                에이전시가 드립니다.
              </Note>
            </section>

            <section>
              <SectionTitle no="03" free>
                최근 발행 글 20편 분석
              </SectionTitle>
              <BarList items={recent20} pct />
              <Callout title="분석 의견">
                전체 글의 80%가 대형 키워드와 일반적인 법률 정보에 집중되어 있습니다. 구체적인 사건으로 고민하는 의뢰인과
                만날 수 있는 글이 부족합니다.
              </Callout>
              <details className="mt-4 text-sm">
                <summary className="cursor-pointer font-semibold text-muted-foreground">분류 기준 보기</summary>
                <dl className="mt-3 space-y-2 border-l-2 border-border pl-4 leading-relaxed">
                  {criteria.map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-semibold text-ink">{k}</dt>
                      <dd className="text-muted-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>
              </details>
              <Note>
                최근 게시글 20편을 대상으로 한 가상의 분석 예시입니다. 실제 진단에서는 게시글의 제목과 본문을 기준으로
                분류합니다.
              </Note>
            </section>

            <section>
              <SectionTitle no="04" level="보완" free>
                검색 노출 및 키워드 활용 현황
              </SectionTitle>
              <Label>제목 구조 분석 · 지금 블로그 제목</Label>
              <Bullets items={currentTitles} />
              <p className="mt-4 leading-relaxed text-ink">
                &lsquo;형사전문변호사&rsquo;, &lsquo;이혼전문변호사&rsquo;처럼 수많은 사무소가 함께 쓰는 대형 키워드와
                범죄명 및 법률 용어에 몰려 있습니다. 같은 말로 경쟁하는 글이 많아, 이 사무소만의 글로 읽히기 어렵습니다.
              </p>
              <p className="mt-3 leading-relaxed text-ink">
                의뢰인은 범죄명뿐 아니라 사건이 일어난 장소, 이용한 플랫폼, 당시의 구체적인 상황을 조합해 검색하기도
                합니다. 지금 블로그에는 이러한 검색 의도를 반영한 글이 부족합니다.
              </p>
              <Note>
                무료 사전 진단의 이 항목은 제목 구조 분석입니다. 주요 키워드의 실제 검색 노출 확인은 계약 후 고다
                에이전시가 진행합니다. 이 샘플은 실제 검색량이나 검색 순위를 조사한 결과가 아닙니다.
              </Note>
            </section>

            <section>
              <SectionTitle no="05" level="보완">
                주요 업무 분야별 콘텐츠 분포
              </SectionTitle>
              <Label>최근 3개월 발행 글 60편, 업무 분야별 분포</Label>
              <BarList items={fieldMix} />
              <Bullets
                items={[
                  '형사 글이 이혼 글보다 2.7배 많지만, 모든 글이 \'법률 정보\' 카테고리 하나에 섞여 있습니다.',
                  '이혼 사건을 알아보는 의뢰인이 블로그에 들어와도, 이혼 관련 글만 모아 볼 방법이 없습니다.',
                ]}
              />
              <Label brand>개선 방향</Label>
              <Fixes
                items={[
                  '형사(성범죄 · 경제범죄 · 사이버범죄 · 형사절차)와 이혼(재산분할 · 양육권 · 상간소송)으로 카테고리를 나눕니다.',
                ]}
              />
            </section>

            <section>
              <SectionTitle no="06" level="시급">
                비어 있는 세부 사건 키워드
              </SectionTitle>
              <div className="mt-6 bg-ink px-5 py-4 text-white">
                <p className="text-xs font-semibold text-white/60">지금 운영 중심</p>
                <p className="mt-1 text-lg font-bold">형사전문변호사</p>
              </div>
              <p className="mt-3 text-center text-sm font-semibold text-brand">↓ 세부 사건별 키워드 확장 예시</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {keywordTree.map((k) => (
                  <div key={k.group} className="border border-border p-5">
                    <p className="font-bold text-ink">{k.group}</p>
                    <ul className="mt-2 space-y-1 text-[15px] text-muted-foreground">
                      {k.items.map((i) => (
                        <li key={i}>└ {i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-5 leading-relaxed text-ink">
                대형 키워드 하나를 반복하는 대신, 그 아래에 있는 수많은 사건과 의뢰인의 구체적인 상황을 찾아냅니다.
                지금 블로그에는 이 세부 사건을 다룬 글이 거의 없습니다.
              </p>

              <Label brand>키워드 조합 방식</Label>
              <p className="mt-2 text-[15px] leading-relaxed text-ink">
                범죄명 하나로 끝내지 않고, 사건이 일어난 장소와 플랫폼, 의뢰인의 상황, 수사 단계, 지역을 조합해 실제 글
                제목을 만듭니다.
              </p>
              <div className="mt-4 bg-secondary px-5 py-4">
                <p className="text-xs font-semibold text-muted-foreground">핵심 업무 분야</p>
                <p className="mt-1 text-lg font-bold text-ink">형사사건</p>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {keywordParts.map((p) => (
                  <div key={p.kind} className="border border-border p-3">
                    <dt className="text-xs font-semibold text-muted-foreground">{p.kind} 키워드</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1">
                      {p.items.map((i) => (
                        <span
                          key={i}
                          className={`px-1.5 py-0.5 text-sm ${
                            i === p.pick ? 'bg-brand font-bold text-white' : 'bg-secondary text-ink'
                          }`}
                        >
                          {i}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="py-2 text-center text-brand" aria-hidden>
                ↓
              </p>
              <div className="border border-ink px-5 py-3 text-center">
                <p className="text-xs font-semibold text-muted-foreground">키워드 조합</p>
                <p className="mt-1 font-bold text-ink">소개팅 어플 + 통매음 + 경찰조사</p>
              </div>
              <p className="py-2 text-center text-brand" aria-hidden>
                ↓
              </p>
              <div className="border-2 border-brand px-5 py-4">
                <p className="text-xs font-semibold text-brand">최종 글 제목</p>
                <p className="mt-1 font-bold leading-snug text-ink">
                  소개팅 어플 통매음 경찰조사, 성적인 메시지를 보낸 뒤 고소당했다면 확인해야 할 사항
                </p>
              </div>
              <Note>키워드 조합 방식을 보여 주는 설계 예시이며, 실제 검색량을 조사한 결과가 아닙니다.</Note>
            </section>

            <section>
              <SectionTitle no="07">경쟁 법률사무소 3곳 비교</SectionTitle>
              <CompareTable head={compareHead} rows={competitorRows} />
              <Note>가상 비교 분석 예시입니다. A · B · C사무소와 표 안의 모든 내용은 가상 설정입니다.</Note>
              <Callout title="분석 의견">
                발행량은 경쟁 사무소보다 적지 않습니다. 차이는 글의 개수가 아니라 세부 사건, 수사 단계, 플랫폼별 사건을
                다룬 글과 사건별로 맞춘 상담 안내에 있습니다.
              </Callout>
              <p className="mt-4 text-[15px] leading-relaxed text-ink">
                실제 리포트에서는 경쟁 사무소별로 어떤 키워드를 공략하고 있는지, 어떤 분야의 글이 부족한지까지
                분석합니다. 경쟁 사무소가 잘하는 것을 따라가기보다,{' '}
                <strong className="text-brand">경쟁 사무소가 아직 다루지 않은 사건 영역</strong>을 찾는 데 집중합니다.
              </p>
            </section>

            <section>
              <SectionTitle no="08" level="보완">
                콘텐츠 전문성 및 설득력 진단
              </SectionTitle>
              <Label>지금 상태</Label>
              <Bullets
                items={[
                  '법률 설명 중심의 콘텐츠가 충분히 쌓여 있습니다.',
                  '다만 다른 사무소 블로그에서도 볼 수 있는 설명이 많아, 이 변호사만의 관점이 드러나기 어렵습니다.',
                ]}
              />
              <Quotes title="의뢰인의 속마음" items={worries} />
              <Label brand>개선 방향</Label>
              <Fixes
                items={[
                  '법률 설명은 짧게, 의뢰인이 지금 겪는 불안에 먼저 답합니다.',
                  '비슷한 사건에서 무엇을 먼저 확인하고 어떤 순서로 대응하는지, 실제 대응 과정을 보여 줍니다.',
                ]}
              />
            </section>

            <section>
              <SectionTitle no="09" level="시급">
                변호사의 차별화 요소
              </SectionTitle>
              <Label>지금 상태</Label>
              <Bullets
                items={[
                  '8년 경력과 형사 · 이혼 경험이 사무소 소개 글 한 줄로만 드러납니다.',
                  '변호사가 사건을 직접 상담하고 수행하는지, 의뢰인과 어떻게 소통하는지 알 수 없습니다.',
                ]}
              />
              <Label brand>개선 방향</Label>
              <Fixes
                items={[
                  '사건을 맡을 때의 판단 기준과 원칙을 한 편의 글로 정리해 블로그 상단에 고정합니다.',
                  '상담부터 사건 종료까지 의뢰인과 소통하는 방식을 구체적으로 보여 줍니다.',
                ]}
              />
            </section>

            <section>
              <SectionTitle no="10" level="시급">
                상담 문의 전환 구조 분석
              </SectionTitle>
              <Label>지금 상태</Label>
              <Bullets
                items={[
                  '글 끝에 전화번호 배너만 있고, 상담이 어떻게 진행되는지 안내가 없습니다.',
                  '상담 비용, 방문 · 전화 상담 가능 여부, 야간 · 주말 상담 여부를 알 수 없습니다.',
                  '글의 주제와 상관없이 같은 문구로 끝나, 지금 읽은 사건과 상담이 연결되지 않습니다.',
                ]}
              />
              <Label brand>개선 방향</Label>
              <Fixes
                items={[
                  '상담 절차(문의 → 사건 검토 → 상담 → 선임)와 문의 방법을 모든 글 끝에 같은 형식으로 붙입니다.',
                  '글마다 그 사건을 겪는 의뢰인이 상담에서 확인해야 할 내용을 한두 줄로 연결합니다.',
                ]}
              />
            </section>

            <section>
              <SectionTitle no="11" level="보완">
                네이버 플레이스 진단
              </SectionTitle>
              <Label>지금 상태</Label>
              <Bullets
                items={[
                  '업무 분야가 형사 · 이혼으로만 적혀 있고, 다루는 세부 사건이 보이지 않습니다.',
                  '소개글이 일반적인 인사말이라, 어떤 변호사인지 첫 화면에서 알기 어렵습니다.',
                  '예약 · 톡톡이 연동되어 있지 않고, 리뷰 답글이 없습니다.',
                ]}
              />
              <Label brand>개선 방향</Label>
              <Fixes
                items={[
                  '소개글을 의뢰인이 궁금한 순서(주요 사건 → 상담 방법 → 변호사 소개)로 다시 씁니다.',
                  '예약 · 톡톡을 연동해, 전화가 부담스러운 의뢰인도 문의할 수 있게 합니다.',
                ]}
              />
            </section>

            <section>
              <SectionTitle no="12" level="점검">
                광고 표현 및 콘텐츠 점검
              </SectionTitle>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {adChecks.map((c) => (
                  <li key={c.item} className="py-3">
                    <p className="text-[15px] font-semibold leading-relaxed text-ink">{c.item}</p>
                    <p className="mt-0.5 text-sm text-brand">→ {c.now}</p>
                  </li>
                ))}
              </ul>
              <Note>
                실제 리포트에서는 해당 직역의 광고 규정을 기준으로 표현을 점검합니다. 이 점검은 법률 자문을 대신하지
                않으며, 최종 판단은 변호사님께서 해 주셔야 합니다.
              </Note>
            </section>

            <section>
              <SectionTitle no="13" free>
                블로그 제목 개선 전후 비교
              </SectionTitle>
              <ul className="mt-6 space-y-3">
                {titleFixes.map((t, i) => (
                  <TitleFix key={t.before} {...t} tag={i < 3 ? '무료 진단 포함' : '계약 후 제공'} />
                ))}
              </ul>
              <Note>무료 사전 진단에서는 제목 개선 예시 3개를 드리고, 나머지는 계약 후 고다 에이전시가 드립니다.</Note>
            </section>

            <section>
              <SectionTitle no="14" free>
                운영 방식 적합성 진단
              </SectionTitle>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {fit.map(([k, v]) => (
                  <li key={k} className="flex items-center justify-between gap-4 py-3 text-[15px]">
                    <span className="text-ink">{k}</span>
                    <span className={`shrink-0 px-2 py-0.5 text-xs font-bold ${fitStyle[v]}`}>{v}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-2 border-ink p-5">
                <p className="text-sm font-semibold text-muted-foreground">종합 판단</p>
                <p className="mt-1 text-xl font-bold text-ink">
                  키워드 및 콘텐츠 <span className="text-brand">재설계 우선</span>
                </p>
                <div className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink">
                  <p>자체적으로 전략을 수정하고 글을 운영할 인력과 시간이 있다면, 대행 없이도 개선할 수 있습니다.</p>
                  <p>
                    직접 운영하기 어려운 상황이라면, 키워드 설계부터 콘텐츠 운영까지 함께 진행하는 대행 방식이 적합할 수
                    있습니다.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <SectionTitle no="15">향후 3개월 운영 방향</SectionTitle>
              <ol className="mt-6 grid gap-3 sm:grid-cols-3">
                {roadmap.map((r) => (
                  <li key={r.when} className="border border-border p-5">
                    <p className="text-sm font-bold text-brand">{r.when}</p>
                    <p className="mt-1 text-lg font-bold text-ink">{r.title}</p>
                    <ul className="mt-3 space-y-1 text-[15px] leading-relaxed text-ink">
                      {r.items.map((i) => (
                        <li key={i}>· {i}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
              <Note>성과를 보장하는 일정이 아니라, 단계별 운영 목표와 방향입니다.</Note>

              <Label brand>월별 성과 관리 지표</Label>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {[
                  { title: '고다가 직접 분석하는 지표', rows: metricsGoda },
                  { title: '변호사님과 함께 확인하는 지표', rows: metricsClient },
                ].map((g) => (
                  <div key={g.title} className="border border-border p-5">
                    <p className="font-bold text-ink">{g.title}</p>
                    <dl className="mt-3 divide-y divide-border text-[15px]">
                      {g.rows.map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-3 py-2">
                          <dt className="text-ink">{k}</dt>
                          <dd className="text-right text-muted-foreground">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
              <Note>
                성과를 보장하는 지표가 아니라, 운영 방향을 조정하기 위해 매달 확인하는 지표입니다. 상담 · 수임 통계는
                개인정보를 제외한 집계 수치만 받습니다.
              </Note>
            </section>

            <section>
              <SectionTitle no="16">대표 종합 의견</SectionTitle>
              <div className="mt-6 space-y-4 leading-relaxed text-ink">
                <p className="text-lg font-bold">지금 블로그에 부족한 것은 글의 개수가 아닙니다.</p>
                <p>
                  이미 320편의 콘텐츠가 쌓여 있습니다. 법률 정보를 전달하기 위한 노력도 충분히 이루어졌습니다. 다만
                  의뢰인이 변호사님을 발견하고, 신뢰하고, 선택하는 과정은 아직 체계적으로 설계되어 있지 않습니다.
                </p>
                <p>
                  형사사건으로 변호사를 찾는 사람은 단순히 처벌 수위만 궁금한 것이 아닙니다. 회사에 알려지지는 않을지,
                  경찰조사에서 무엇을 말해야 할지, 자신의 상황에서 어떤 대응이 가능한지 궁금해합니다. 그 질문에 변호사님의
                  경험과 판단 기준으로 답하는 글이 필요합니다.
                </p>
                <p>
                  그래서 앞으로 3개월은 무작정 발행량을 늘리기보다 세부 사건별 키워드를 설계하고, 변호사님의 전문성과
                  사건 대응 방식이 드러나는 콘텐츠를 쌓는 데 집중하겠습니다.
                </p>
                <p>
                  발행 이후에는 어떤 키워드로 의뢰인이 유입되는지, 어떤 사건의 상담 문의가 발생하는지 확인하며 운영
                  방향을 조정하겠습니다.
                </p>
                <p className="border-l-4 border-brand pl-4 font-bold">
                  검색에서 발견되고, 콘텐츠로 신뢰를 쌓고, 상담과 선임으로 이어질 수 있는 구조.
                  <br />
                  고다 에이전시는 글을 쓰기 전에 이 구조부터 설계합니다.
                </p>
                <p className="pt-2 text-right text-sm text-muted-foreground">
                  고다 에이전시 대표 {siteConfig.company.representative}
                </p>
              </div>
            </section>
          </article>

          <section className="mt-10">
            <h2 className="text-xl font-bold text-ink md:text-2xl">진단은 이렇게 진행됩니다</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              진단을 신청하시면 &lsquo;무료 진단 포함&rsquo; 항목을 먼저 드립니다. 나머지 항목은 계약 후 운영을 시작하기
              전에 고다 에이전시가 드립니다.
            </p>
            <div className="mt-6">
              <ProDiagnosisTiers current />
            </div>
          </section>

          <div className="mt-10 text-center">
            <p className="text-[15px] text-ink">최초 사전 진단 무료 · 영업일 기준 7일 이내 회신</p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={siteConfig.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center bg-brand px-7 py-4 font-semibold text-white transition-colors hover:bg-brand-strong"
              >
                전문직 블로그 진단 신청 →
              </a>
              <a
                href="/services/professional"
                className="inline-flex justify-center border border-ink bg-white px-7 py-4 font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
              >
                전문직 마케팅 대행 보기
              </a>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
