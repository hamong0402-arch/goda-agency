import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import { siteConfig } from '@/lib/site-config'
import './globals.css'
import { ScrollToTop } from "@/components/scroll-to-top"
import { MobileContactBar } from "@/components/mobile-contact-bar"
const pretendard = localFont({
  src: './fonts/PretendardVariable.woff2',
  variable: '--font-pretendard',
  weight: '45 920',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://godaagency.com'),
  alternates: { canonical: './' },
  verification: {
    ...(siteConfig.googleVerification ? { google: siteConfig.googleVerification } : {}),
    other: { 'naver-site-verification': 'fc9fe2fbfd75a892fbcfd1f07f3f6fe673b43bc9' },
  },
  title: {
    default: '고다 에이전시 | 전문직 브랜드 마케팅 에이전시',
    template: '%s | 고다 에이전시',
  },
  description: siteConfig.description,
  keywords: [
    '고다 에이전시',
    '변호사 마케팅',
    '변호사 블로그',
    '법무법인 마케팅',
    '병원 블로그',
    '전문직 마케팅',
    '전문직 블로그 대행',
    '브랜드 블로그',
  ],
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: '고다 에이전시',
    title: '고다 에이전시 | 전문직의 상담 문의를 만드는 콘텐츠 마케팅',
    description: siteConfig.description,
  },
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
      <body className="font-sans antialiased pb-14 md:pb-0">
        <ScrollToTop />
        {children}
        <MobileContactBar />
        {siteConfig.gaId && (
          <>
            {/* Google 애널리틱스에서 받은 Google 태그 그대로 (GTM- 컨테이너는 gtm.js, G- 측정 ID는 gtag.js) */}
            <Script
              src={
                siteConfig.gaId.startsWith('GTM-')
                  ? `https://www.googletagmanager.com/gtm.js?id=${siteConfig.gaId}`
                  : `https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaId}`
              }
              strategy="afterInteractive"
            />
            <Script id="google-tag" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${
                siteConfig.gaId.startsWith('GTM-') ? '' : `gtag('config','${siteConfig.gaId}');`
              }`}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
