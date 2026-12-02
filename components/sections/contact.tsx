import { ContactButton } from '@/components/contact-button'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { siteConfig } from '@/lib/site-config'
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-b border-white/10 bg-ink py-20 text-white md:py-28">
      <Reveal className="mx-auto grid max-w-7xl gap-8 px-5 md:px-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <SectionLabel index="05" label="Contact" className="text-white/60 [&>span:first-child]:text-white" />
          <h2
            id="contact-title"
            className="mt-5 text-[1.75rem] leading-snug font-bold tracking-tight text-balance text-white md:text-[2.75rem] md:leading-[1.3]"
          >
            지금 블로그의 문제,
            <br className="hidden sm:block" /> <span className="text-brand">어디서부터 바꿔야 할까요?</span>
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-white/70 md:text-lg">
            혼자 고민하며 글을 더 발행하기 전에 현재 블로그의 상태부터 확인해 보세요.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-white/85">
            <li>✓ 최초 진단 무료</li>
            <li>✓ 영업일 7일 이내 회신</li>
            <li>✓ 계약 권유 없이 진단만 받으셔도 됩니다</li>
          </ul>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
  <div className="flex flex-col gap-3">
    {siteConfig.contactUrl && (
      <ContactButton
        label="블로그 진단·상담 신청하기"
        className="w-full sm:w-auto"
      />
    )}

    <a
      href={siteConfig.kakaoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-13 items-center justify-center border border-white/50 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black"
    >
      카카오톡으로 간편 문의하기
    </a>
  </div>
</div>
      </Reveal>
    </section>
  )
}
