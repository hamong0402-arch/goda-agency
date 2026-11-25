import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { siteConfig } from '@/lib/site-config'
import './globals.css'
import { ScrollToTop } from "@/components/scroll-to-top"
const pretendard = localFont({
  src: './fonts/PretendardVariable.woff2',
  variable: '--font-pretendard',
  weight: '45 920',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: '고다 에이전시 | 전문직 브랜드 마케팅 에이전시',
    template: '%s | 고다 에이전시',
  },
  description: siteConfig.description,
  keywords: [
    '고다 에이전시',
    'GODA AGENCY',
    '전문직 마케팅',
    '변호사 블로그',
    '법무법인 마케팅',
    '병원 마케팅',
    '세무사 마케팅',
    '네이버 브랜드 블로그',
    '콘텐츠 마케팅',
    '네이버 플레이스',
  ],
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: '고다 에이전시',
    title: '고다 에이전시 | 블로그는 꾸준히 운영하는데, 왜 상담은 늘지 않을까요?',
    description: siteConfig.description,
  },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={`${pretendard.variable} scroll-smooth`}>
      <body className="font-sans antialiased">
        <ScrollToTop />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
