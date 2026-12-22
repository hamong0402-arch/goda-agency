'use client'

import { linkProps } from '@/lib/link'
import { usePathname } from 'next/navigation'
import { siteConfig } from '@/lib/site-config'

/** 모바일 화면 하단에 항상 떠 있는 문의 바 (md 이상에서는 숨김) */
export function MobileContactBar() {
  // 사업자 페이지는 진단이 유료 상품이라 '무료 진단' 대신 '컨설팅 신청'으로 안내합니다.
  const pathname = usePathname()
  const isBusiness = pathname?.startsWith('/services/business')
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
        href={isBusiness ? siteConfig.businessContactUrl : siteConfig.contactUrl}
        className="flex min-h-14 items-center justify-center bg-brand text-[15px] font-semibold text-white" {...linkProps(isBusiness ? siteConfig.businessContactUrl : siteConfig.contactUrl)}>
        {isBusiness ? '컨설팅 신청' : '블로그 진단 신청'}
      </a>
    </div>
  )
}
