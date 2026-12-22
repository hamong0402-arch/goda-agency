/**
 * 홈페이지 안 신청서가 보내는 곳(구글 앱스 스크립트 웹 앱 주소). 값을 넣으면 모든 신청 버튼이
 * 네이버폼 대신 /apply/... 신청서 페이지로 연결됩니다. null이면 기존 네이버폼을 그대로 씁니다.
 */
const applyEndpoint = 'https://script.google.com/macros/s/AKfycbw4HPDeRJI2w4xNqs-We8UC8LeasYmuhBz5iLm7TccWljWm9m5UQkKx_7LkDcBf43Si/exec' as string | null
const naverProfessionalForm = 'https://naver.me/GZ6BF43a'
const naverBusinessForm = 'https://naver.me/54KT44O9'

export const siteConfig = {
  name: 'GODA AGENCY',
  nameKo: '고다 에이전시',
  tagline: '전문직의 상담 문의를 만드는 콘텐츠 마케팅 에이전시',
  description:
    '고다 에이전시는 변호사·법무법인·병원 등 전문직의 블로그를 운영하고, 유튜브·스레드까지 연결해 상담 문의와 수임으로 이어지는 콘텐츠를 만듭니다.',
  /**
   * 상담 문의 링크. 실제 상담 채널(카카오톡 채널, 폼, 이메일 등)이 준비되면
   * 이 값을 URL로 교체하세요. null이면 버튼은 '준비 중' 상태로 표시됩니다.
   */
  applyEndpoint,
  contactUrl: applyEndpoint ? '/apply/professional' : naverProfessionalForm, // 전문직 블로그 진단 신청서
  businessContactUrl: applyEndpoint ? '/apply/business' : naverBusinessForm, // 사업자 블로그 컨설팅 신청서
  kakaoUrl: 'https://open.kakao.com/o/s7CUhc8h',
  company: {
    representative: '이진주',
    businessNumber: '183-74-00247',
    address: '경기도 수원시 권선구 금곡로 219, 7동 09호 B01(금곡동,리더스빌딩)',
    email: 'hamong0402@gmail.com',
  },
  privacyPolicyUrl: '/privacy' as string | null,
  /** GA4 측정 ID (예: 'G-XXXXXXXXXX'). null이면 방문 통계 코드를 넣지 않습니다. */
  gaId: 'GTM-5JF5FRK3' as string | null,
  /** 구글 서치 콘솔 HTML 태그의 content 값. null이면 넣지 않습니다. */
  googleVerification: 'kktY7ZocApL9dBVVMEya1-zFZQJL5oobWM6UBXRweAg' as string | null,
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
  { label: '전문직 마케팅', href: '/services/professional' },
  { label: '사업자 컨설팅', href: '/services/business' },
  // 블로그 강의는 별도 사이트(AI 툴 + 강의)로 분리 예정: { label: '블로그 강의', href: '/education' },
  { label: '운영 사례', href: '/#portfolio' },
  { label: '고다 에이전시 소개', href: '/#about' },
  { label: '칼럼', href: '/column' },
  { label: '카톡 상담 신청', href: 'https://open.kakao.com/o/s7CUhc8h', highlight: true },
]

/** 푸터 메뉴. 다른 페이지에서도 동작하도록 '/#섹션' 경로를 씁니다. */
export const footerLinks = [
  { href: '/#services', label: '서비스' },
  { href: '/#portfolio', label: '운영 사례' },
  { href: '/services/professional#process', label: '진행 방식' },
  { href: '/#about', label: '고다 에이전시 소개' },
  { href: '/#contact', label: '상담 신청' },
] as const
