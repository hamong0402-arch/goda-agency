import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: '진단 리포트 샘플',
  description: '사업자 블로그·플레이스 진단 리포트(15만 원)를 받으면 어떤 내용을 받게 되는지, 가상의 매장으로 만든 예시입니다.',
}

type Level = '시급' | '보완' | '양호'

const levelStyle: Record<Level, string> = {
  시급: 'bg-brand text-white',
  보완: 'border border-ink text-ink',
  양호: 'bg-secondary text-muted-foreground',
}

const summary: { area: string; level: Level; line: string }[] = [
  { area: '검색 노출', level: '보완', line: '손님이 검색하는 말과 가게가 쓰는 말이 다릅니다.' },
  { area: '선택할 이유', level: '시급', line: '다른 국밥집 글과 구별되지 않습니다.' },
  { area: '방문 동선', level: '보완', line: '글을 읽고 찾아오는 데 필요한 정보가 없습니다.' },
  { area: '네이버 플레이스', level: '시급', line: '첫 화면에서 메뉴와 분위기가 보이지 않습니다.' },
]

const findings: {
  no: string
  area: string
  level: Level
  now: string[]
  mind?: string[]
  fix: string[]
}[] = [
  {
    no: '01',
    area: '검색 노출',
    level: '보완',
    now: [
      '최근 3개월 동안 글 24편을 올렸지만, 지역명이 들어간 글은 3편입니다.',
      "제목 대부분이 '오늘의 국밥', '신메뉴 출시'처럼 가게 입장에서 쓰였습니다.",
    ],
    mind: ["손님은 '○○동 점심', '○○역 혼밥', '○○동 해장국'처럼 지역과 상황으로 검색합니다."],
    fix: [
      '제목과 첫 문단에 지역과 상황을 함께 넣습니다.',
      "'신메뉴 출시' 대신 '○○동 점심, 15분 안에 먹고 나오는 국밥'처럼 손님이 찾는 말로 씁니다.",
    ],
  },
  {
    no: '02',
    area: '선택할 이유',
    level: '시급',
    now: [
      "'푸짐하다, 맛있다, 친절하다'는 표현이 거의 모든 글에 반복됩니다.",
      '근처 다른 국밥집 블로그와 바꿔 놓아도 구별되지 않습니다.',
    ],
    mind: [
      '점심시간 안에 먹고 나올 수 있을까?',
      '혼자 가도 눈치 보이지 않을까?',
      '아이를 데려가도 괜찮을까?',
    ],
    fix: [
      '맛 자랑보다 손님의 걱정에 먼저 답하는 글을 씁니다.',
      '음식이 나오는 시간, 1인석, 아이 의자처럼 이 가게에서만 확인할 수 있는 사실을 보여 줍니다.',
      '매일 새벽 육수를 끓이는 과정처럼 사장님만 말할 수 있는 이야기를 꺼냅니다.',
    ],
  },
  {
    no: '03',
    area: '방문 동선',
    level: '보완',
    now: [
      '글 끝에 위치, 주차, 브레이크타임 정보가 없습니다.',
      '네이버 플레이스로 넘어가는 링크가 없어, 읽은 손님이 다시 검색해야 합니다.',
    ],
    fix: [
      '모든 글 끝에 똑같은 안내 블록(위치 · 주차 · 영업시간 · 플레이스 링크)을 붙입니다.',
      '한 번 만들어 두면 글마다 복사해서 쓰면 됩니다.',
    ],
  },
  {
    no: '04',
    area: '네이버 플레이스',
    level: '시급',
    now: [
      '대표사진이 간판 사진이라, 무엇을 파는 가게인지 첫 화면에서 보이지 않습니다.',
      '메뉴 6개 중 4개에 사진이 없습니다.',
      '소개글이 두 줄이고, 최근 한 달 리뷰에 답글이 없습니다.',
    ],
    fix: [
      '대표사진을 김이 오르는 대표 메뉴 사진으로 바꿉니다.',
      '소개글은 손님이 궁금해하는 순서(대표 메뉴 → 혼밥 · 단체 → 주차 → 영업시간)로 다시 씁니다.',
      '리뷰 답글은 일주일에 한 번, 몰아서라도 꾸준히 답니다.',
    ],
  },
]

const todo = [
  { task: '플레이스 대표사진 · 메뉴 사진 교체', why: '손님이 가장 먼저 보는 화면이라 효과가 가장 빠릅니다.' },
  { task: '플레이스 소개글 다시 쓰기', why: '손님의 질문 순서대로 정리합니다.' },
  { task: '글 끝 안내 블록 만들기', why: '한 번 만들면 모든 글에 씁니다.' },
  { task: '다음 글부터 제목에 지역 + 상황 넣기', why: '새로 쓰는 글부터 검색에 걸리게 합니다.' },
  { task: "손님의 걱정에 답하는 글 1편 쓰기", why: "'혼자 가도 될까?' 같은 질문 하나에 답합니다." },
]

function Badge({ level }: { level: Level }) {
  return <span className={`shrink-0 px-2 py-0.5 text-xs font-bold ${levelStyle[level]}`}>{level}</span>
}

export default function ReportSamplePage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-secondary pt-16 md:pt-[4.5rem]">
        <div className="mx-auto max-w-3xl px-5 pb-24 pt-12 md:px-8 md:pt-20">
          <p className="border-l-4 border-brand bg-white px-5 py-4 text-[15px] leading-relaxed text-ink">
            <strong>예시 리포트입니다.</strong> 이해를 돕기 위해 가상의 매장을 기준으로 작성했습니다. 실제 리포트는
            사장님 매장의 블로그와 플레이스를 직접 살펴보고 작성합니다.
          </p>

          <article className="mt-6 bg-white px-6 py-10 md:px-12 md:py-14">
            <header className="border-b-2 border-ink pb-8">
              <p className="text-sm font-semibold text-brand">블로그 · 플레이스 진단 리포트</p>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">○○동 국밥집</h1>
              <p className="mt-2 text-sm text-muted-foreground">가상 매장 · 동네 상권 요식업 · 블로그 + 네이버 플레이스</p>
            </header>

            <section className="mt-10">
              <h2 className="text-xl font-bold text-ink">한 줄 진단</h2>
              <p className="mt-3 text-lg font-semibold leading-relaxed text-ink">
                글은 꾸준히 올라오지만, <span className="text-brand">손님이 궁금한 것에는 답하지 않고 있습니다.</span>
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

            {findings.map((f) => (
              <section key={f.no} className="mt-14">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-brand">{f.no}</span>
                  <h2 className="text-xl font-bold text-ink md:text-2xl">{f.area}</h2>
                  <Badge level={f.level} />
                </div>

                <h3 className="mt-6 text-sm font-semibold text-muted-foreground">지금 상태</h3>
                <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-ink">
                  {f.now.map((t) => (
                    <li key={t}>· {t}</li>
                  ))}
                </ul>

                {f.mind && (
                  <div className="mt-5 bg-secondary px-5 py-4">
                    <h3 className="text-sm font-semibold text-muted-foreground">
                      {f.no === '01' ? '손님은 이렇게 검색합니다' : '손님의 속마음'}
                    </h3>
                    <ul className="mt-2 space-y-1 text-[15px] font-medium leading-relaxed text-ink">
                      {f.mind.map((t) => (
                        <li key={t}>{f.no === '01' ? t : `“${t}”`}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <h3 className="mt-5 text-sm font-semibold text-brand">개선 방향</h3>
                <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-ink">
                  {f.fix.map((t) => (
                    <li key={t} className="flex gap-2">
                      <span className="text-brand">→</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <section className="mt-14 border-t-2 border-ink pt-10">
              <h2 className="text-xl font-bold text-ink md:text-2xl">이번 달, 이 순서대로 하세요</h2>
              <ol className="mt-6 space-y-4">
                {todo.map((t, i) => (
                  <li key={t.task} className="flex gap-4">
                    <span className="flex size-7 shrink-0 items-center justify-center bg-ink text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{t.task}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{t.why}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-8 bg-secondary px-5 py-4 text-[15px] leading-relaxed text-ink">
                우리 가게 키워드와 먼저 써야 할 글 주제를 함께 정하고 싶으시다면, <strong>진단 + 1:1 컨설팅</strong>에서
                이 리포트를 바탕으로 확정해 드립니다.
              </p>
            </section>
          </article>

          <div className="mt-10 text-center">
            <p className="text-[15px] text-ink">
              진단 리포트 15만 원 (부가세 별도) · 접수 후 영업일 기준 7일 이내 전달
            </p>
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
