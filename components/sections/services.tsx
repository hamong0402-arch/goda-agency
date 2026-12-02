import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const channels = [
  { name: '블로그', note: '기본 · 월 20편' },
  { name: '유튜브', note: '함께 운영 가능' },
  { name: '스레드', note: '함께 운영 가능' },
]

const subServices = [
  {
    title: '사업자 블로그 컨설팅',
    desc: '직접 가게를 운영해 본 경험으로, 사장님이 블로그를 직접 운영할 수 있도록 방향을 잡아 드립니다.',
    note: '블로그 대행이 필요한 사업자분은 별도로 문의해 주세요.',
    href: '/services/business',
  },
]

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <SectionLabel index="01" label="Services" />
          <h2
            id="services-title"
            className="mt-5 text-[1.75rem] leading-snug font-bold tracking-tight md:text-[2.75rem] md:leading-[1.3]"
          >
            고다가 하는 일
          </h2>
        </Reveal>

        <Reveal delay={80} className="mt-10 border-2 border-ink bg-white p-6 md:mt-14 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-brand px-2.5 py-1 text-xs font-bold text-white">메인 서비스</span>
            <span className="text-sm font-medium text-muted-foreground">
              변호사 · 법무법인 · 병원 · 한의원 · 세무 · 노무
            </span>
          </div>
          <h3 className="mt-5 text-2xl font-bold tracking-tight md:text-[2rem]">전문직 마케팅 대행</h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground md:text-lg">
            어려운 전문 정보를 의뢰인이 이해하는 언어로 바꾸고, 대표님의 경험과 일하는 방식을 콘텐츠로 쌓습니다.
            <br className="hidden md:block" /> 블로그만으로도 충분합니다. 원하시면 영상과 숏폼까지 함께 운영합니다.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {channels.map((c) => (
              <li key={c.name} className="border border-border px-5 py-4">
                <p className="text-lg font-bold text-ink">{c.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{c.note}</p>
              </li>
            ))}
          </ul>

          <Link
            href="/services/professional"
            className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-ink underline-offset-4 hover:text-brand hover:underline"
          >
            전문직 마케팅 자세히 보기
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-4 grid gap-4">
          {subServices.map((s, i) => (
            <Reveal key={s.title} delay={160 + i * 80} className="flex flex-col border border-border bg-white p-6 md:p-8">
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.desc}</p>
              {s.note && <p className="mt-3 text-sm font-medium text-ink">{s.note}</p>}
              <Link
                href={s.href}
                className="mt-6 inline-flex items-center gap-2 self-start text-[15px] font-semibold text-ink underline-offset-4 hover:text-brand hover:underline"
              >
                자세히 보기
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
