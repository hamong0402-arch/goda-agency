import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { siteConfig } from '@/lib/site-config'
import {
  BarList,
  Bullets,
  Callout,
  Fixes,
  Label,
  Note,
  Profile,
  ReportDisclaimer,
  SectionTitle,
  TitleFix,
} from '@/components/report'
import { ProDiagnosisTiers } from '@/components/pro-diagnosis-tiers'

export const metadata: Metadata = {
  title: '전문직 무료 사전 진단 샘플',
  description: '전문직 블로그 진단을 신청하면 무료로 받는 사전 진단이 어떤 내용인지, 가상의 법률사무소로 만든 예시입니다.',
}

const profile = [
  ['주요 업무 분야', '형사 · 이혼'],
  ['블로그 운영 기간', '1년 6개월'],
  ['누적 게시글', '320편'],
  ['월평균 발행', '20편'],
  ['월평균 상담 문의', '3건 (대표 변호사 답변 기준)'],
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

const problems = [
  {
    title: '대형 키워드와 일반 법률 정보에 몰려 있습니다',
    desc: '최근 20편 중 16편이 범위가 넓은 키워드와 법률 개념 설명입니다. 구체적인 사건으로 고민하는 의뢰인과 만날 글이 부족합니다.',
  },
  {
    title: '변호사의 판단 기준이 보이지 않습니다',
    desc: '법률 설명은 정확하지만 어느 사무소에서나 볼 수 있는 내용입니다. 변호사가 사건을 보는 기준을 밝힌 글은 한 편도 없습니다.',
  },
  {
    title: '읽은 다음 상담으로 이어지는 길이 없습니다',
    desc: '글 끝에 전화번호만 있고, 상담이 어떻게 진행되는지 안내가 없어 의뢰인이 문의를 미룹니다.',
  },
]

const keywordBranches = ['게임 채팅 통매음', '소개팅 어플 통매음', '미성년자 통매음', '인스타 DM 통매음']

const titleFixes = [
  {
    before: '통매음 처벌 및 성립요건',
    after: '소개팅 어플 통매음, 만남을 제안하며 보낸 성적인 메시지가 문제가 됐다면',
  },
  {
    before: '명예훼손죄란 무엇인가',
    after: '카톡 뒷담화 명예훼손, 실명을 쓰지 않았는데도 고소당할 수 있을까?',
  },
  {
    before: '형사전문변호사 선임해야 하는 이유',
    after: '경찰조사 출석 요구를 받았다면, 첫 진술 전 확인해야 할 사항',
  },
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

export default function PreDiagnosisSamplePage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-secondary pt-16 md:pt-[4.5rem]">
        <div className="mx-auto max-w-3xl px-5 pb-24 pt-12 md:px-8 md:pt-20">
          <ReportDisclaimer>
            <p>
              <strong>예시입니다.</strong> 법률사무소, 모든 수치와 분석 결과는 이해를 돕기 위한 가상 설정입니다. 실제
              검색량이나 검색 순위를 조사한 결과가 아니며, 실제 고객사의 성과도 아닙니다.
            </p>
            <p className="text-muted-foreground">
              전문직 블로그 진단을 신청하시면, 영업일 기준 7일 이내에 이와 같은 형식의 무료 사전 진단을 보내 드립니다.
            </p>
          </ReportDisclaimer>

          <article className="mt-6 space-y-14 bg-white px-6 py-10 md:px-12 md:py-14">
            <header>
              <p className="text-xs font-bold tracking-widest text-muted-foreground">GODA AGENCY · PRE-DIAGNOSIS SAMPLE</p>
              <p className="mt-6 text-sm font-semibold text-brand">전문직 블로그 사전 진단 · 무료</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">법률사무소 ○○</h1>
              <p className="mt-2 text-sm text-muted-foreground">가상 법률사무소 · 형사 · 이혼 사건 중심</p>
            </header>

            <section>
              <SectionTitle no="01">현재 블로그 운영 현황</SectionTitle>
              <Profile rows={profile} />
              <Note>모든 정보와 수치는 가상 설정입니다.</Note>
            </section>

            <section>
              <SectionTitle no="02">고다의 한 줄 진단</SectionTitle>
              <p className="mt-5 text-lg font-bold leading-relaxed text-ink md:text-xl">
                320편의 글이 쌓여 있지만,{' '}
                <span className="text-brand">의뢰인이 변호사를 선택하는 과정은 설계되어 있지 않습니다.</span>
              </p>
              <p className="mt-4 leading-relaxed text-ink">
                지금 필요한 것은 발행량을 늘리는 것이 아니라, 키워드와 콘텐츠 방향을 다시 설계하는 것입니다.
              </p>
            </section>

            <section>
              <SectionTitle no="03">최근 발행 글 20편 분석</SectionTitle>
              <BarList items={recent20} pct />
              <Callout title="고다의 분석 의견">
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
              <SectionTitle no="04">핵심 문제점 3가지</SectionTitle>
              <ol className="mt-6 space-y-5">
                {problems.map((p, i) => (
                  <li key={p.title} className="flex gap-4">
                    <span className="flex size-7 shrink-0 items-center justify-center bg-ink text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-ink">{p.title}</p>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{p.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <SectionTitle no="05">키워드 활용 문제점</SectionTitle>
              <Label>지금 블로그 제목 중 일부</Label>
              <Bullets items={titleFixes.map((t) => t.before)} />
              <p className="mt-4 leading-relaxed text-ink">
                의뢰인은 범죄명뿐 아니라 사건이 일어난 장소, 이용한 플랫폼, 당시의 구체적인 상황을 조합해 검색하기도
                합니다. 지금 블로그에는 이러한 검색 의도를 반영한 글이 부족합니다.
              </p>

              <Label brand>고다의 키워드 설계 방식</Label>
              <div className="mt-3 bg-ink px-5 py-4 text-white">
                <p className="text-xs font-semibold text-white/60">대형 키워드</p>
                <p className="mt-1 text-2xl font-extrabold">통매음</p>
              </div>
              <p className="py-2 text-center text-brand" aria-hidden>
                ↓
              </p>
              <ul className="grid grid-cols-2 gap-2">
                {keywordBranches.map((k) => (
                  <li
                    key={k}
                    className={`border px-3 py-3 text-center text-[15px] font-semibold ${
                      k === '소개팅 어플 통매음' ? 'border-brand text-brand' : 'border-border text-ink'
                    }`}
                  >
                    {k}
                  </li>
                ))}
              </ul>
              <p className="py-2 text-center text-brand" aria-hidden>
                ↓
              </p>
              <div className="border-2 border-brand px-5 py-4">
                <p className="text-xs font-semibold text-brand">의뢰인의 상황을 반영한 제목</p>
                <p className="mt-1 font-bold leading-snug text-ink">
                  소개팅 어플 통매음, 만남을 제안하며 보낸 성적인 메시지가 문제가 됐다면
                </p>
              </div>
              <Note>키워드 확장 방식을 보여 주는 예시이며, 실제 검색량과 경쟁도를 조사한 결과가 아닙니다.</Note>

              <Label>기존 제목과 개선 제목 비교</Label>
              <ul className="mt-3 space-y-3">
                {titleFixes.map((t) => (
                  <TitleFix key={t.before} {...t} />
                ))}
              </ul>
            </section>

            <section>
              <SectionTitle no="06">개선 방향</SectionTitle>
              <Fixes
                items={[
                  '대형 키워드 아래에 있는 세부 사건과 의뢰인의 상황으로 키워드를 넓힙니다.',
                  '사건을 볼 때의 판단 기준과 대응 과정을 보여 주는 글을 쌓습니다.',
                  '모든 글 끝에 상담 절차와 문의 방법을 같은 형식으로 안내합니다.',
                ]}
              />
            </section>

            <section>
              <SectionTitle no="07">고다의 운영 방식 적합성 진단</SectionTitle>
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
          </article>

          <section className="mt-10">
            <h2 className="text-xl font-bold text-ink md:text-2xl">상담을 신청하면, 이렇게 진행됩니다</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              사전 진단은 문제를 발견하는 단계입니다. 계약 후에는 정밀 진단으로 운영 방향을 먼저 설계하고, 그 설계대로
              글을 발행하며 매달 결과를 분석합니다.
            </p>
            <div className="mt-6">
              <ProDiagnosisTiers current="pre" />
            </div>
          </section>

          <div className="mt-10 text-center">
            <p className="text-[15px] text-ink">사전 진단 무료 · 영업일 기준 7일 이내 전달</p>
            <a
              href={siteConfig.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex justify-center bg-brand px-7 py-4 font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              전문직 블로그 사전 진단 신청 →
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
