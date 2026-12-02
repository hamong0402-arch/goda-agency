import { Reveal } from '@/components/reveal'

const pains = [
  '매달 대행비를 내는데, 정작 들어오는 문의가 없습니다.',
  '검색 상위에 올라가도 상담으로 이어지지 않습니다.',
  '다른 전문가의 블로그와 다른 점이 보이지 않습니다.',
  '대행사가 쓴 글에서 나의 전문성이 느껴지지 않습니다.',
]

/** 홈: 첫 화면과 서비스 소개 사이, 방문자의 고민을 먼저 짚는 영역 */
export function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-title" className="bg-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <h2
            id="problem-title"
            className="text-[1.75rem] leading-snug font-bold tracking-tight md:text-[2.75rem] md:leading-[1.3]"
          >
            블로그를 운영하는데,
            <br />
            <span className="text-brand">왜 상담 문의는 늘지 않을까요?</span>
          </h2>
        </Reveal>

        <ul className="mt-10 grid gap-3 md:mt-12 md:grid-cols-2">
          {pains.map((p, i) => (
            <Reveal
              as="li"
              key={p}
              delay={i * 60}
              className="flex gap-3 border border-white/15 px-5 py-5 text-base leading-relaxed text-white/90 md:text-lg"
            >
              <span aria-hidden className="font-bold text-brand">✓</span>
              <span>{p}</span>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12 max-w-3xl border-l-4 border-brand pl-5 md:pl-6">
          <p className="text-xl leading-snug font-bold md:text-2xl">글이 부족한 게 아니라, 설계가 없는 것입니다.</p>
          <p className="mt-3 leading-relaxed text-white/70 md:text-lg">
            제품을 만들 때 겉모습보다 구조를 먼저 설계하듯, 고다 에이전시는 글을 쓰기 전에 고객이 대표님을 선택해야 하는
            이유와 그 이유가 전달되는 순서부터 설계합니다.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
