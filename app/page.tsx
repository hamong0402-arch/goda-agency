import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Hero } from '@/components/sections/hero'
import { Problem } from '@/components/sections/problem'
import { Services } from '@/components/sections/services'
import { Portfolio } from '@/components/sections/portfolio'
import { LatestColumns } from '@/components/sections/latest-columns'
import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        본문으로 바로가기
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Problem />
        <Services />
        <Portfolio />
        <About />
        <LatestColumns />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
