/** 전문직: 계약 전 무료 사전 진단 vs 계약 후 정밀 진단 비교 카드 */

export const PRE_SAMPLE_HREF = '/services/professional/pre-diagnosis-sample'
export const FULL_SAMPLE_HREF = '/services/professional/report-sample'

const tiers = [
  {
    when: '계약 전 · 무료',
    title: '전문직 블로그 사전 진단',
    desc: '지금 블로그의 핵심 문제와 방향을 짚고, 대행이 필요한지까지 솔직하게 말씀드립니다.',
    items: ['현재 블로그 운영 현황', '핵심 문제점 3가지', '키워드 활용 문제점', '개선 방향', '고다의 대행 서비스 적합 여부'],
    href: PRE_SAMPLE_HREF,
    link: '무료 사전 진단 샘플 보기 →',
  },
  {
    when: '계약 후 · 정밀 분석',
    title: '정밀 진단 및 운영 설계 리포트',
    desc: '계약 후 글을 쓰기 전에 가장 먼저 드리는 결과물입니다. 이 설계를 바탕으로 운영을 시작합니다.',
    items: [
      '경쟁 전문가 상세 분석',
      '업무 분야별 키워드 구조',
      '비어 있는 세부 사건 키워드 발굴',
      '맞춤형 콘텐츠 전략',
      '상담 전환 구조 설계',
      '3개월 운영 로드맵',
    ],
    href: FULL_SAMPLE_HREF,
    link: '정밀 진단 리포트 샘플 보기 →',
    strong: true,
  },
]

export function ProDiagnosisTiers({ current }: { current?: 'pre' | 'full' }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {tiers.map((t) => {
        const here = (current === 'pre' && t.href === PRE_SAMPLE_HREF) || (current === 'full' && t.href === FULL_SAMPLE_HREF)
        return (
          <article
            key={t.title}
            className={`flex flex-col bg-white p-6 md:p-7 ${t.strong ? 'border-2 border-ink' : 'border border-border'}`}
          >
            <p className="text-sm font-bold text-brand">{t.when}</p>
            <h3 className="mt-2 text-xl font-bold leading-snug text-ink">{t.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{t.desc}</p>
            <ul className="mt-5 space-y-1.5 border-t border-border pt-5 text-[15px] leading-relaxed text-ink">
              {t.items.map((i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-brand">✓</span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              {here ? (
                <p className="text-[15px] font-semibold text-muted-foreground">지금 보고 계신 샘플입니다</p>
              ) : (
                <a
                  href={t.href}
                  className="inline-flex text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-brand"
                >
                  {t.link}
                </a>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}
