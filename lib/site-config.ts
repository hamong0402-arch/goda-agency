export const siteConfig = {
  name: 'GODA AGENCY',
  nameKo: '고다 에이전시',
  tagline: '사업의 강점을 고객의 선택으로 연결하는 콘텐츠 마케팅 에이전시',
  description:
    '고다 에이전시는 일반 사업자와 전문직의 블로그 문제를 진단하고 검색 전략, 콘텐츠 기획과 운영, 데이터 분석을 연결하는 콘텐츠 마케팅 에이전시입니다.',
  /**
   * 상담 문의 링크. 실제 상담 채널(카카오톡 채널, 폼, 이메일 등)이 준비되면
   * 이 값을 URL로 교체하세요. null이면 버튼은 '준비 중' 상태로 표시됩니다.
   */
  contactUrl: 'https://naver.me/GZ6BF43a',
  kakaoUrl: 'https://open.kakao.com/o/s7CUhc8h',
  company: {
    representative: '이진주',
    businessNumber: '183-74-00247',
    address: '경기도 수원시 권선구 금곡로 219, 7동 09호 B01(금곡동,리더스빌딩)',
    email: 'hamong0402@gmail.com',
  },
  privacyPolicyUrl: null as string | null,
}

/**
 * 상단 헤더 메뉴. href가 null인 항목은 하위 페이지가 아직 없으므로
 * 링크 없이 '준비 중'으로 표시됩니다. 페이지를 만든 뒤 경로(예: '/column')를 넣으세요.
 */
export type SubMenuItem = {
  label: string
  href: string | null
  /** 페이지 제작 후 href에 넣을 예정 경로 (현재는 링크로 사용하지 않음) */
  plannedHref: string
}

export type HeaderMenuItem = {
  label: string
  href: string | null
  highlight?: boolean
  children?: SubMenuItem[]
}

export const headerMenu: HeaderMenuItem[] = [
  { label: '고다는 누구인가', href: '/#about' },
  { label: '블로그 진단·설계', href: '/diagnosis' },
  {
    label: '블로그 대행',
    href: null,
    children: [
      { label: '전문직 블로그 대행', href: '/services/professional', plannedHref: '/services/professional' },
      { label: '사업자 블로그 대행', href: '/services/business', plannedHref: '/services/business' },
    ],
  },
  { label: '운영 사례', href: '/#portfolio' },
  { label: '블로그 교육', href: '/education' },
  { label: '칼럼', href: '/column' },
  { label: '상담 신청', href: '/#contact', highlight: true },
]

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'why', label: 'Why GODA' },
  { id: 'process', label: 'Process' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
] as const
