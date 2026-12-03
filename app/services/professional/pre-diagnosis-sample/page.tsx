import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { siteConfig } from '@/lib/site-config'
import { Bullets, Fixes, Label, Note, Profile, ReportDisclaimer, SectionTitle } from '@/components/report'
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

const problems = [
  {
    title: '대형 키워드에만 몰려 있습니다',
    desc: "'형사전문변호사', '이혼전문변호사'처럼 수많은 사무소가 함께 쓰는 말에 집중되어, 구체적인 사건을 검색하는 의뢰인과 만나기 어렵습니다.",
  },
  {
    title: '변호사의 판단 기준이 보이지 않습니다',
    desc: '법률 설명은 정확하지만, 어느 사무소에서나 볼 수 있는 내용입니다. 이 변호사에게 맡겨야 할 이유가 글에 남지 않습니다.',
  },
  {
    title: '읽은 다음 상담으로 이어지는 길이 없습니다',
    desc: '글 끝에 전화번호만 있고, 상담이 어떻게 진행되는지 안내가 없어 의뢰인이 문의를 미룹니다.',
  },
]

export default function PreDiagnosisSamplePage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-secondary pt-16 md:pt-[4.5rem]">
        <div className="mx-auto max-w-3xl px-5 pb-24 pt-12 md:px-8 md:pt-20">
          <ReportDisclaimer>
            <p>
              <strong>예시입니다.</strong> 법률사무소와 모든 수치는 이해를 돕기 위한 가상 설정입니다. 실제 검색량이나 검색
              순위를 조사한 결과가 아니며, 실제 고객사의 성과도 아닙니다.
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
              <SectionTitle no="02">핵심 문제점 3가지</SectionTitle>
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
              <SectionTitle no="03">키워드 활용 문제점</SectionTitle>
              <Label>지금 블로그 제목 중 일부</Label>
              <Bullets items={['형사전문변호사 선임해야 하는 이유', '명예훼손죄란 무엇인가', '통매음 처벌 및 성립요건']} />
              <p className="mt-4 leading-relaxed text-ink">
                조문 이름과 대형 키워드로 시작하는 제목이 대부분입니다. 의뢰인은 &lsquo;통매음&rsquo;보다 &lsquo;소개팅
                어플에서 보낸 메시지&rsquo;처럼 자신의 상황으로 검색합니다.
              </p>
              <Note>실제 검색량을 조사한 결과가 아닌, 제목 구성으로 본 진단입니다.</Note>
            </section>

            <section>
              <SectionTitle no="04">개선 방향</SectionTitle>
              <Fixes
                items={[
                  '대형 키워드 아래에 있는 세부 사건과 의뢰인의 상황으로 키워드를 넓힙니다.',
                  '사건을 볼 때의 판단 기준과 대응 과정을 보여 주는 글을 쌓습니다.',
                  '모든 글 끝에 상담 절차와 문의 방법을 같은 형식으로 안내합니다.',
                ]}
              />
            </section>

            <section>
              <SectionTitle no="05">고다의 대행 서비스 적합 여부</SectionTitle>
              <div className="mt-6 border-2 border-ink p-5">
                <p className="text-sm font-semibold text-muted-foreground">판단</p>
                <p className="mt-1 text-xl font-bold text-ink">
                  대행 <span className="text-brand">적합</span>
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink">
                  글을 꾸준히 발행할 기반은 이미 있습니다. 다만 키워드 구조와 글의 방향을 처음부터 다시 설계해야 하는
                  상황이라, 설계와 운영을 함께 맡는 대행이 맞다고 판단합니다.
                </p>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                모든 전문직에게 대행이 필요한 것은 아닙니다. 이미 좋은 글이 쌓여 있어 키워드 방향만 바로잡으면 되는
                경우에는, 대행이 필요하지 않다고 솔직하게 말씀드립니다.
              </p>
            </section>
          </article>

          <section className="mt-10">
            <h2 className="text-xl font-bold text-ink md:text-2xl">계약 후에는 정밀 진단으로 시작합니다</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              사전 진단은 방향을 짚는 단계입니다. 계약 후에는 경쟁 분석, 세부 사건 키워드, 상담 전환 구조까지 담은 정밀
              진단 리포트를 먼저 드리고, 그 설계대로 운영을 시작합니다.
            </p>
            <div className="mt-6">
              <ProDiagnosisTiers current="pre" />
            </div>
          </section>

          <div className="mt-10 text-center">
            <a
              href={siteConfig.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center bg-brand px-7 py-4 font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              전문직 블로그 진단 신청 →
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
