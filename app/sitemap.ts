import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const base = 'https://godaagency.com'

// 메뉴에 노출된 페이지만 검색엔진에 알립니다.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/services/professional`, priority: 0.9 },
    { url: `${base}/services/business`, priority: 0.8 },
    { url: `${base}/diagnosis`, priority: 0.7 },
  ]
}
