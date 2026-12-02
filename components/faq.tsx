export type FaqItem = { q: string; a: string }

export function Faq({ items, className = '' }: { items: FaqItem[]; className?: string }) {
  return (
    <section className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <h2 className="text-3xl font-bold leading-tight text-ink md:text-5xl">자주 묻는 질문</h2>
        <div className="mt-10 border-t-2 border-ink">
          {items.map((item) => (
            <details key={item.q} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="mr-2 text-brand">Q.</span>
                  {item.q}
                </span>
                <span aria-hidden className="mt-0.5 shrink-0 text-xl text-muted-foreground transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-6 pr-8 leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
