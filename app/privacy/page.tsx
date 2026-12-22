import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: '개인정보처리방침',
  description: '고다 에이전시의 개인정보처리방침입니다.',
  robots: { index: false },
}

const EFFECTIVE_DATE = '2026년 12월 3일'

export default function PrivacyPage() {
  const { company } = siteConfig

  const sections: { title: string; body: React.ReactNode }[] = [
    {
      title: '1. 수집하는 개인정보 항목',
      body: (
        <>
          <p>고다 에이전시(이하 &lsquo;회사&rsquo;)는 상담 신청을 받기 위해 아래 정보를 수집합니다.</p>
          <ul>
            <li>전문직 상담: 성함, 직함, 사무소·병원명, 분야, 지역, 블로그 주소, 연락처, 상담 내용</li>
            <li>사업자 컨설팅: 성함, 상호, 업종, 지역, 블로그 주소, 연락처, 희망 상품, 상담 내용</li>
          </ul>
          <p>
            {siteConfig.applyEndpoint ? '상담 신청은 이 홈페이지의 신청서를 통해' : '상담 신청은 네이버 폼을 통해'}, 간편 문의는 카카오톡 오픈채팅을 통해 이루어집니다. 이 홈페이지는 회원가입을
            받지 않습니다.
          </p>
          {siteConfig.gaId ? (
            <p>
              홈페이지 이용 현황을 파악하기 위해 Google 애널리틱스를 사용합니다. 이 과정에서 쿠키를 통해 방문 페이지,
              유입 경로, 기기 · 브라우저 정보, 대략적인 지역 같은 이용 기록이 자동으로 수집되며, 개인을 식별하는 데
              사용하지 않습니다. 브라우저 설정에서 쿠키 저장을 거부하실 수 있습니다.
            </p>
          ) : (
            <p>방문만으로는 개인정보를 수집하지 않습니다.</p>
          )}
        </>
      ),
    },
    {
      title: '2. 수집 및 이용 목적',
      body: <p>상담 신청 내용 확인, 블로그 진단 및 상담 결과 회신, 서비스 안내와 계약 진행에만 이용합니다.</p>,
    },
    {
      title: '3. 보유 및 이용 기간',
      body: (
        <>
          <p>
            상담이 끝난 뒤 1년간 보관한 후 지체 없이 파기합니다. 계약이 체결된 경우에는 계약 종료 시까지 보관하며,
            관계 법령에서 정한 보관 기간이 있으면 그 기간 동안 보관합니다.
          </p>
          <p>이용자가 삭제를 요청하면 즉시 파기합니다.</p>
        </>
      ),
    },
    {
      title: '4. 제3자 제공',
      body: <p>회사는 이용자의 개인정보를 외부에 제공하지 않습니다. 법령에 따라 요구되는 경우는 예외로 합니다.</p>,
    },
    {
      title: '5. 개인정보 처리를 위한 외부 서비스',
      body: (
        <ul>
          {siteConfig.applyEndpoint ? (
            <li>Google LLC 구글 스프레드시트 · 앱스 스크립트: 홈페이지 신청서 접수와 저장</li>
          ) : (
            <li>네이버(주) 네이버 폼: 상담 신청서 접수</li>
          )}
          <li>(주)카카오 카카오톡 오픈채팅: 간편 문의</li>
          {siteConfig.gaId && <li>Google LLC Google 애널리틱스: 홈페이지 방문 통계</li>}
        </ul>
      ),
    },
    ...(siteConfig.applyEndpoint
      ? [
          {
            title: '5-1. 개인정보의 국외 이전',
            body: (
              <>
                <p>홈페이지 신청서에 입력하신 내용은 Google LLC의 서비스에 저장되며, 이 과정에서 국외로 이전됩니다.</p>
                <ul>
                  <li>이전받는 자: Google LLC</li>
                  <li>이전 국가: 미국 등 Google 데이터센터가 있는 국가</li>
                  <li>이전 항목: 신청서에 입력하신 내용</li>
                  <li>이전 목적: 신청 내용의 저장과 관리</li>
                  <li>이전 시기 및 방법: 신청서를 제출할 때 네트워크를 통해 전송</li>
                  <li>보유 및 이용 기간: 위 3항과 같습니다</li>
                </ul>
                <p>국외 이전을 원하지 않으시면 신청서 대신 카카오톡으로 문의해 주세요.</p>
              </>
            ),
          },
        ]
      : []),
    {
      title: '6. 이용자의 권리',
      body: (
        <p>
          이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 아래 연락처로 요청하시면
          지체 없이 처리합니다.
        </p>
      ),
    },
    {
      title: '7. 파기 방법',
      body: <p>전자 파일은 복구할 수 없는 방법으로 삭제하고, 종이 문서는 분쇄하여 파기합니다.</p>,
    },
    {
      title: '8. 개인정보 보호책임자',
      body: (
        <ul>
          <li>책임자: {company.representative} (대표)</li>
          <li>이메일: {company.email}</li>
        </ul>
      ),
    },
    {
      title: '9. 시행일',
      body: <p>이 방침은 {EFFECTIVE_DATE}부터 적용됩니다.</p>,
    },
  ]

  return (
    <>
      <SiteHeader />
      <main className="bg-white pt-16 md:pt-[4.5rem]">
        <article className="mx-auto max-w-3xl px-5 pb-24 pt-16 md:px-8 md:pt-24">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink md:text-5xl">개인정보처리방침</h1>
          <div className="column-body mt-10 border-t-2 border-ink pt-8">
            {sections.map((s) => (
              <section key={s.title}>
                <h2>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
