
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function ColumnPage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-white pt-16 md:pt-[4.5rem]">
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-20 md:px-8 md:pb-28 md:pt-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-brand">
                LATEST COLUMNS
              </p>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink md:text-6xl">
                마케팅 칼럼
              </h1>
            </div>

            <p className="text-sm text-muted-foreground">
              경험과 기준을 담은 글을 준비하고 있습니다.
            </p>
          </div>

          <div className="mt-12 border-y border-border py-20 text-center md:py-28">
            <h2 className="text-xl font-bold text-ink md:text-2xl">
              첫 번째 칼럼을 준비하고 있습니다.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">
              블로그를 운영하며 직접 확인한 내용부터
              차근차근 기록하겠습니다.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
