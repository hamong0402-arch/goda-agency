import type { MetadataRoute } from 'next'
import { getColumns } from '@/lib/columns'

export const dynamic = 'force-static'

const base = 'https://godaagency.com'

// 메뉴에 노출된 페이지와 칼럼 글을 검색엔진에 알립니다.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/services/professional`, priority: 0.9 },
    { url: `${base}/services/business`, priority: 0.8 },
    { url: `${base}/services/professional/report-sample`, priority: 0.7 },
    { url: `${base}/services/business/report-sample`, priority: 0.7 },
    { url: `${base}/diagnosis`, priority: 0.7 },
    { url: `${base}/column`, priority: 0.7 },
    ...getColumns().map((c) => ({ url: `${base}/column/${c.slug}`, lastModified: c.date, priority: 0.6 })),
  ]
}
