import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ApplyForm } from '@/components/apply-form'
import { applyCopy } from '@/lib/apply-copy'

export const metadata: Metadata = {
  title: '전문직 블로그 진단 신청',
  description: '전문직 블로그 진단 신청서입니다. 영업일 기준 7일 이내에 회신해 드립니다.',
  robots: { index: false },
}

export default function ApplyProfessionalPage() {
  const c = applyCopy.professional
  return (
    <>
      <SiteHeader />
      <main className="bg-secondary pt-16 md:pt-[4.5rem]">
        <div className="mx-auto max-w-2xl px-5 pb-24 pt-12 md:px-8 md:pt-20">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink md:text-4xl">{c.title}</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">{c.lead}</p>
          <ApplyForm kind="professional" />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
