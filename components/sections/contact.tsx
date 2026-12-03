import { Reveal } from '@/components/reveal'
import { siteConfig } from '@/lib/site-config'

const paths = [
  {
    who: '변호사 · 병원 · 세무 · 노무',
    title: '전문직 마케팅 대행',
    desc: '지금 블로그가 상담 문의로 이어지는 구조인지 진단해 드립니다.',
    note: '최초 진단 무료 · 영업일 7일 이내 회신',
    label: '전문직 블로그 진단 신청 →',
    href: siteConfig.contactUrl,
  },
  {
    who: '인테리어 · 학원 · 필라테스 등 사업자',
    title: '사업자 블로그 컨설팅',
    desc: '대표님이 직접 운영할 수 있도록 블로그와 플레이스를 진단하고 방향을 잡아 드립니다.',
    note: '신청서 검토 무료 · 영업일 7일 이내 회신',
    label: '사업자 블로그 컨설팅 신청 →',
    href: siteConfig.businessContactUrl,
  },
]

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-b border-white/10 bg-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <h2
            id="contact-title"
            className="text-[1.75rem] leading-snug font-bold tracking-tight text-balance text-white md:text-[2.75rem] md:leading-[1.3]"
          >
            글을 더 쓰기 전에,
            <br className="hidden sm:block" /> <span className="text-brand">구조부터 바로잡습니다.</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {paths.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="flex flex-col border border-white/20 p-7 md:p-8">
              <p className="text-sm font-semibold text-brand">{p.who}</p>
              <h3 className="mt-2 text-2xl font-bold text-white">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{p.desc}</p>
              <p className="mt-5 text-sm text-white/60">{p.note}</p>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex justify-center bg-brand px-6 py-4 font-semibold text-white transition-colors hover:bg-brand-strong md:self-start"
              >
                {p.label}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
