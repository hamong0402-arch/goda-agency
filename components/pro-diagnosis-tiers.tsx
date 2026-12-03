/** 전문직: 계약 전 무료 사전 진단 → 계약 후 정밀 진단 및 설계 → 운영 및 성과 분석 */

export const PRE_SAMPLE_HREF = '/services/professional/pre-diagnosis-sample'
export const FULL_SAMPLE_HREF = '/services/professional/report-sample'

const tiers = [
  {
    key: 'pre',
    when: '계약 전 · 무료',
    title: '사전 진단 리포트',
    lead: '현재 블로그의 문제를 발견합니다.',
    items: [
      '최근 게시글 20편 분석',
      '핵심 문제점 3가지',
      '기존 키워드 활용 진단',
      '제목 개선 예시 3개',
      '개선 방향 제안',
      '적합한 운영 방식 안내',
    ],
    foot: '영업일 기준 7일 이내 전달',
    href: PRE_SAMPLE_HREF,
    link: '무료 사전 진단 샘플 보기 →',
  },
  {
    key: 'full',
    when: '계약 후 · 1단계',
    title: '정밀 진단 및 운영 설계',
    lead: '앞으로 운영할 블로그의 방향을 설계합니다.',
    items: [
      '경쟁 전문가 상세 분석',
      '업무 분야별 콘텐츠 분포 분석',
      '세부 사건 및 상황별 키워드 발굴',
      '검색량과 경쟁도 분석',
      '전문 분야별 콘텐츠 전략',
      '변호사 · 전문가의 차별화 요소 발굴',
      '상담 전환 구조 설계',
      '3개월 운영 로드맵',
    ],
    foot: '글을 쓰기 전에 가장 먼저 드리는 결과물',
    href: FULL_SAMPLE_HREF,
    link: '정밀 진단 리포트 샘플 보기 →',
    strong: true,
  },
  {
    key: 'run',
    when: '계약 후 · 2단계',
    title: '콘텐츠 운영 및 성과 분석',
    lead: '설계한 전략을 실행하고 지속적으로 개선합니다.',
    items: ['월별 콘텐츠 기획 및 발행', '검색 유입 분석', '신규 키워드 발굴', '월간 운영 리포트', '콘텐츠 전략 재조정'],
    foot: '최소 3개월 운영',
  },
]

export function ProDiagnosisTiers({ current }: { current?: 'pre' | 'full' }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {tiers.map((t) => (
        <article
          key={t.key}
          className={`flex flex-col bg-white p-6 md:p-7 ${t.strong ? 'border-2 border-ink' : 'border border-border'}`}
        >
          <p className="text-sm font-bold text-brand">{t.when}</p>
          <h3 className="mt-2 text-xl font-bold leading-snug text-ink">{t.title}</h3>
          <p className="mt-2 text-[15px] font-semibold leading-relaxed text-ink">{t.lead}</p>
          <ul className="mt-5 space-y-1.5 border-t border-border pt-5 text-[15px] leading-relaxed text-ink">
            {t.items.map((i) => (
              <li key={i} className="flex gap-2">
                <span className="text-brand">✓</span>
                <span>{i}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <p className="text-sm text-muted-foreground">{t.foot}</p>
            {t.href &&
              (current === t.key ? (
                <p className="mt-3 text-[15px] font-semibold text-muted-foreground">지금 보고 계신 샘플입니다</p>
              ) : (
                <a
                  href={t.href}
                  className="mt-3 inline-flex text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-brand"
                >
                  {t.link}
                </a>
              ))}
          </div>
        </article>
      ))}
    </div>
  )
}
