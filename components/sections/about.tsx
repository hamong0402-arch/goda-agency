import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { siteConfig } from '@/lib/site-config'

const career = [
  { when: '前', what: '15년차 제품 설계자 · 로스터리 카페 운영' },
  { when: '現', what: '요식업 4년차 · 동네 매장 플레이스 리뷰 5,000개' },
  { when: '블로그', what: '이웃 4,103명 · 직접 키운 브랜드 블로그' },
]

const principles = [
  {
    title: '구조부터 설계',
    desc: '글을 쓰기 전에 키워드 구조와 발행 순서를 먼저 짭니다. 무엇을 먼저 보여줄지가 결과를 바꿉니다.',
  },
  {
    title: '선택의 동선 설계',
    desc: '검색에서 신뢰, 신뢰에서 상담까지. 의뢰인이 이 변호사를 선택하기까지 움직이는 길을 만듭니다.',
  },
  {
    title: '발행 후 재설계',
    desc: '반응이 좋은 글과 아쉬운 글을 나눠 보고, 다음 달 구조를 다시 짭니다.',
  },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionLabel index="04" label="About GODA" />
            <h2
              id="about-title"
              className="mt-5 text-[1.75rem] leading-snug font-bold tracking-tight md:text-[2.75rem] md:leading-[1.3]"
            >
              15년 동안 제품을 설계했습니다.
              <br /> <span className="text-brand">지금은 블로그를 설계합니다.</span>
            </h2>
            <p className="mt-4 text-sm font-semibold text-muted-foreground">
              고다 에이전시 대표 {siteConfig.company.representative}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <dl className="mt-8 border-t-2 border-ink">
              {career.map((c) => (
                <div key={c.what} className="flex gap-4 border-b border-ink/10 py-3">
                  <dt className="w-14 shrink-0 text-sm font-bold text-brand">{c.when}</dt>
                  <dd className="font-medium text-ink">{c.what}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120} className="mt-8 max-w-xl space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              제품 설계에서 배운 건, 겉모습보다 구조가 먼저라는 것이었습니다. 내 매장을 알리려고 블로그를 시작했을
              때도 같았습니다. 글을 더 쓰는 것보다 키워드 구조와 글의 순서, 손님이 움직이는 길을 먼저 설계했을 때
              결과가 달라졌습니다.
            </p>
            <p>지금은 그 방식으로 변호사와 법무법인 등 전문직의 블로그를 밑바닥부터 설계하고 운영합니다.</p>
          </Reveal>

          <Reveal delay={160}>
            <blockquote className="mt-8 border-l-4 border-brand bg-secondary px-6 py-5 text-lg leading-relaxed font-semibold text-ink md:text-xl">
              “의뢰인을 변호사님 앞에 데려다 놓는 것까지가 제 일입니다.
              <br className="hidden sm:block" /> 안으로 모시는 건 변호사님 몫이고요.”
            </blockquote>
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden bg-border lg:aspect-[4/5]">
            <Image
              src="/images/goda-photo.JPG"
              alt="화이트보드에 마케팅 전략을 정리하는 고다 에이전시 대표"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <ol className="grid gap-x-10 lg:col-span-12 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 70} className="border-t border-ink/15 py-6">
              <span className="text-sm font-bold text-brand">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-lg font-bold md:text-xl">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{p.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
