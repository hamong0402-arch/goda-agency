/** 진단 리포트 샘플 페이지에서 함께 쓰는 블록들 */

export type Level = '시급' | '보완' | '점검'

const levelStyle: Record<Level, string> = {
  시급: 'bg-brand text-white',
  보완: 'border border-ink text-ink',
  점검: 'bg-ink text-white',
}

export function Badge({ level }: { level: Level }) {
  return <span className={`shrink-0 px-2 py-0.5 text-xs font-bold ${levelStyle[level]}`}>{level}</span>
}

export function SectionTitle({
  no,
  level,
  free,
  children,
}: {
  no: string
  level?: Level
  /** 계약 전 무료 사전 진단에도 들어가는 항목 */
  free?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="border-t-2 border-ink pt-8">
      {free && (
        <p className="mb-2 inline-block bg-secondary px-2 py-0.5 text-xs font-semibold text-muted-foreground">
          무료 진단 포함
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-sm font-bold text-brand">{no}</span>
        <h2 className="text-xl font-bold text-ink md:text-2xl">{children}</h2>
        {level && <Badge level={level} />}
      </div>
    </div>
  )
}

export function Label({ children, brand }: { children: React.ReactNode; brand?: boolean }) {
  return <h3 className={`mt-6 text-sm font-semibold ${brand ? 'text-brand' : 'text-muted-foreground'}`}>{children}</h3>
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-ink">
      {items.map((t) => (
        <li key={t}>· {t}</li>
      ))}
    </ul>
  )
}

export function Fixes({ items }: { items: string[] }) {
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

export function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-sm leading-relaxed text-muted-foreground">※ {children}</p>
}

export function Callout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5 bg-secondary px-5 py-4">
      <p className="text-sm font-semibold text-muted-foreground">{title}</p>
      <div className="mt-2 leading-relaxed text-ink">{children}</div>
    </div>
  )
}

export function Quotes({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-5 bg-secondary px-5 py-4">
      <h3 className="text-sm font-semibold text-muted-foreground">{title}</h3>
      <ul className="mt-2 space-y-1 text-[15px] font-medium leading-relaxed text-ink">
        {items.map((w) => (
          <li key={w}>“{w}”</li>
        ))}
      </ul>
    </div>
  )
}

export function Profile({ rows }: { rows: string[][] }) {
  return (
    <dl className="mt-6 divide-y divide-border border-y border-border text-[15px]">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 py-2.5">
          <dt className="text-muted-foreground">{k}</dt>
          <dd className="text-right font-semibold text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** 가로 막대 분포. 가장 큰 값은 주황, 0은 주황 숫자로 표시 */
export function BarList({
  items,
  unit = '편',
  pct = false,
}: {
  items: { label: string; count: number }[]
  unit?: string
  pct?: boolean
}) {
  const total = items.reduce((s, c) => s + c.count, 0)
  const max = Math.max(...items.map((m) => m.count))
  return (
    <ul className="mt-3 space-y-3">
      {items.map((c) => (
        <li key={c.label}>
          <div className="flex items-baseline justify-between gap-3 text-[15px]">
            <span className="text-ink">{c.label}</span>
            <span className={`shrink-0 font-bold ${c.count === 0 ? 'text-brand' : 'text-ink'}`}>
              {c.count}
              {unit}
              {pct && (
                <span className="ml-1.5 font-medium text-muted-foreground">
                  {Math.round((c.count / total) * 1000) / 10}%
                </span>
              )}
            </span>
          </div>
          <div className="mt-1 h-2.5 bg-secondary">
            <div
              className={`h-full ${c.count === max ? 'bg-brand' : 'bg-ink'}`}
              style={{ width: `${(c.count / total) * 100}%`, minWidth: c.count ? '4px' : 0 }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

const weakWords = ['없음', '부족', '전화만', '미연동', '일부', '공통 문구']

export function CompareTable({ head, rows }: { head: string[]; rows: string[][] }) {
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
                  i === 1 ? `font-bold ${weakWords.includes(c) ? 'text-brand' : 'text-ink'}` : 'text-ink'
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

export function TitleFix({
  before,
  after,
  why,
  tag,
}: {
  before: string
  after: string
  why?: string
  /** 예: '무료 진단 포함', '계약 후 운영' */
  tag?: string
}) {
  return (
    <li className="border border-border p-4">
      {tag && (
        <p className="mb-2 inline-block bg-secondary px-2 py-0.5 text-xs font-semibold text-muted-foreground">{tag}</p>
      )}
      <p className="text-sm text-muted-foreground line-through decoration-muted-foreground/50">{before}</p>
      <p className="mt-1.5 flex gap-2 font-semibold leading-snug text-ink">
        <span className="text-brand">→</span>
        <span>{after}</span>
      </p>
      {why && (
        <p className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-ink">
          <span className="font-semibold text-brand">수정 의도 </span>
          {why}
        </p>
      )}
    </li>
  )
}

export function ReportDisclaimer({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-2 border-l-4 border-brand bg-white px-5 py-4 text-[15px] leading-relaxed text-ink">
      {children}
    </div>
  )
}
