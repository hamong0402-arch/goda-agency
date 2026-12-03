import { Logo } from '@/components/logo'
import { footerLinks, siteConfig } from '@/lib/site-config'

export function SiteFooter() {
  const { company } = siteConfig
  const info = [
    ['상호', siteConfig.nameKo],
    ['대표', company.representative],
    ['사업자등록번호', company.businessNumber],
    ['주소', company.address],
    ['이메일', company.email],
  ]

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo inverted className="text-lg" />
            <p className="mt-3 text-sm text-white/60">{siteConfig.tagline}</p>
          </div>
          <dl className="grid gap-x-8 gap-y-2.5 text-sm sm:grid-cols-2 md:col-span-6">
            {info.map(([k, v]) => (
              <div key={k} className="flex gap-3">
                <dt className="shrink-0 text-white/50">{k}</dt>
                <dd className="text-white/75">{v}</dd>
              </div>
            ))}
          </dl>
          <nav aria-label="푸터 메뉴" className="md:col-span-2">
            <ul className="space-y-2.5 text-sm">
              {footerLinks.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-white/70 transition-colors hover:text-brand">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          {siteConfig.privacyPolicyUrl ? (
            <a href={siteConfig.privacyPolicyUrl} className="font-semibold text-white hover:text-brand">
              개인정보처리방침
            </a>
          ) : (
            null
          )}
          <p>© {new Date().getFullYear()} GODA AGENCY. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
