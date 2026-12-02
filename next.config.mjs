/** @type {import('next').NextConfig} */
// 정적 사이트로 내보냅니다(Cloudflare Pages 배포용). 보안 헤더는 public/_headers 에 있습니다.
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
}

export default nextConfig
