'use client'

import { linkProps } from '@/lib/link'
import { usePathname } from 'next/navigation'
import { siteConfig } from '@/lib/site-config'

/** 모바일 화면 하단에 항상 떠 있는 문의 바 (md 이상에서는 숨김) */
export function MobileContactBar() {
  const pathname = usePathname()
  // 신청서 화면에서는 같은 신청 버튼이 필요 없으니 바를 숨깁니다.
  if (pathname?.startsWith('/apply')) return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border bg-white md:hidden">
      <a
        href={siteConfig.kakaoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-14 items-center justify-center text-[15px] font-semibold text-ink"
      >
        카카오톡 문의
      </a>
      <a
        href={siteConfig.contactUrl}
        className="flex min-h-14 items-center justify-center bg-brand text-[15px] font-semibold text-white" {...linkProps(siteConfig.contactUrl)}>
        무료 블로그 진단 신청
      </a>
    </div>
  )
}
