'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { NavDropdown } from '@/components/nav-dropdown'
import { headerMenu, siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const primaryItems = headerMenu.filter((item) => !item.highlight)
const ctaItem = headerMenu.find((item) => item.highlight)
const ctaExternal = ctaItem?.href?.startsWith('http')
  ? { target: '_blank', rel: 'noopener noreferrer' }
  : {}

export function SiteHeader() {
  // 사업자 페이지에서는 상담 신청 버튼을 사업자 신청서로 연결합니다.
  const isBusiness = usePathname()?.startsWith('/services/business')
  const ctaHref = isBusiness ? siteConfig.businessContactUrl : ctaItem?.href
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileSubOpen, setMobileSubOpen] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const close = () => setOpen(false)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b bg-white transition-colors',
        scrolled || open ? 'border-border' : 'border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-[4.5rem] md:px-8">
        <Link href="/" aria-label="GODA AGENCY 메인으로 이동" className="shrink-0 text-base" onClick={close}>
          <Logo />
        </Link>

        <nav aria-label="주요 메뉴" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {primaryItems.map((item) =>
              item.children ? (
                <NavDropdown key={item.label} label={item.label} items={item.children} />
              ) : (
              <li key={item.label}>
                {item.href ? (
                  <Link
                    href={item.href}
                    className="text-[15px] font-semibold whitespace-nowrap text-ink transition-colors hover:text-brand"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-disabled="true"
                    title="준비 중"
                    className="cursor-default text-[15px] font-medium whitespace-nowrap text-[#9ca3af]"
                  >
                    {item.label}
                    <span className="sr-only"> (준비 중)</span>
                  </span>
                )}
              </li>
              ),
            )}
            {ctaItem?.href && (
              <li className="ml-1">
                <Link
                  href={ctaHref ?? ctaItem.href}
                  {...ctaExternal}
                  className="inline-flex h-10 items-center bg-brand px-5 text-[15px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand-strong"
                >
                  {ctaItem.label}
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="모바일 메뉴"
        className={cn(
          'h-[calc(100dvh-4rem)] overflow-y-auto bg-white px-5 pb-10 md:h-[calc(100dvh-4.5rem)] md:px-8 lg:hidden',
          open ? 'block' : 'hidden',
        )}
      >
        <ul className="flex flex-col pt-2">
          {primaryItems.map((item, i) => {
            const num = (
              <span className="w-7 text-sm font-semibold text-brand">
                {String(i + 1).padStart(2, '0')}
              </span>
            )
            if (item.children) {
              const expanded = mobileSubOpen === item.label
              const subId = `mobile-sub-${i}`
              return (
                <li key={item.label} className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={subId}
                    onClick={() => setMobileSubOpen(expanded ? null : item.label)}
                    className="flex min-h-14 w-full items-center gap-3 text-left text-xl font-bold text-ink"
                  >
                    {num}
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={cn('ml-auto size-5', expanded && 'rotate-180 text-brand')}
                    />
                  </button>
                  <ul id={subId} className={cn('pb-3 pl-10', expanded ? 'block' : 'hidden')}>
                    {item.children.map((sub) => (
                      <li key={sub.label}>
                        {sub.href ? (
                          <Link
                            href={sub.href}
                            onClick={close}
                            className="flex min-h-11 items-center text-base font-semibold text-ink active:text-brand"
                          >
                            {sub.label}
                          </Link>
                        ) : (
                          <div
                            aria-disabled="true"
                            className="flex min-h-11 items-center gap-3 text-base font-medium text-[#9ca3af]"
                          >
                            {sub.label}
                            <span className="ml-auto border border-border px-2 py-0.5 text-xs font-medium text-muted-foreground">
                              준비 중
                            </span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </li>
              )
            }
            return (
              <li key={item.label}>
                {item.href ? (
                  <Link
                    href={item.href}
                    onClick={close}
                    className="flex min-h-14 items-center gap-3 border-b border-border text-xl font-bold text-ink"
                  >
                    {num}
                    {item.label}
                  </Link>
                ) : (
                  <div
                    aria-disabled="true"
                    className="flex min-h-14 items-center gap-3 border-b border-border text-xl font-semibold text-[#9ca3af]"
                  >
                    {num}
                    {item.label}
                    <span className="ml-auto border border-border px-2 py-0.5 text-xs font-medium text-muted-foreground">
                      준비 중
                    </span>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
        {ctaItem?.href && (
          <Link
            href={ctaHref ?? ctaItem.href}
            {...ctaExternal}
            onClick={close}
            className="mt-8 flex h-14 w-full items-center justify-center bg-brand text-base font-semibold text-white transition-colors hover:bg-brand-strong"
          >
            {ctaItem.label}
          </Link>
        )}
      </nav>
    </header>
  )
}
