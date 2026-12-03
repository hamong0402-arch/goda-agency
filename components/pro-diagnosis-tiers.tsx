/** 전문직: 계약 전 무료 진단 1회 → 계약 후 바로 수정 · 운영 (별도 정밀 진단 없음) */

export const SAMPLE_HREF = '/services/professional/report-sample'

const tiers = [
  {
    key: 'pre',
    when: '계약 전 · 무료',
    title: '블로그 진단 리포트',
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
  },
  {
    key: 'run',
    when: '계약 후',
    title: '바로 수정하고 운영합니다',
    lead: '진단을 다시 하지 않고, 찾은 문제부터 바로 고칩니다.',
    items: [
      '블로그 구조 · 제목 · 상담 안내 수정',
      '경쟁 사무소 · 세부 사건 키워드 분석',
      '월별 콘텐츠 기획 및 발행',
      '검색 유입 · 상담 문의 분석',
      '월간 운영 리포트',
    ],
    foot: '최소 3개월 운영',
    strong: true,
  },
]

export function ProDiagnosisTiers({ current }: { current?: boolean }) {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        {tiers.map((t) => (
          <article
            key={t.key}
            className={`flex flex-col bg-white p-6 md:p-7 ${t.strong ? "border-2 border-ink" : "border border-border"}`}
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
            <p className="mt-auto pt-6 text-sm text-muted-foreground">{t.foot}</p>
          </article>
        ))}
      </div>
      {!current && (
        <a
          href={SAMPLE_HREF}
          className="mt-6 inline-flex text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-brand"
        >
          진단 리포트 샘플 보기 →
        </a>
      )}
    </div>
  )
}
