export type Kind = 'professional' | 'business'

export type Field = {
  name: string
  label: string
  required?: boolean
  placeholder?: string
  options?: string[]
  type?: 'text' | 'tel' | 'textarea' | 'blog'
}

export const professionalFields: Field[] = [
  { name: '성함', label: '성함', required: true },
  {
    name: '직함',
    label: '직함',
    required: true,
    options: ['변호사', '법무사', '세무사', '노무사', '의사', '한의사', '치과의사', '기타'],
  },
  { name: '사무소·병원명', label: '사무소 · 병원명', required: true },
  { name: '분야', label: '주요 분야', required: true, placeholder: '예: 형사 · 이혼' },
  { name: '지역', label: '지역', required: true, placeholder: '예: 수원' },
  { name: '블로그 주소', label: '블로그 주소', type: 'blog' },
  { name: '연락처', label: '연락처', required: true, type: 'tel', placeholder: '010-0000-0000' },
  { name: '상담 내용', label: '상담 내용 (선택)', type: 'textarea', placeholder: '궁금하신 점이나 지금 고민을 적어 주세요.' },
]

export const businessFields: Field[] = [
  { name: '성함', label: '성함', required: true },
  { name: '상호', label: '상호', required: true },
  { name: '업종', label: '업종', required: true, placeholder: '예: 인테리어, 학원, 필라테스' },
  { name: '지역', label: '지역', required: true, placeholder: '예: 수원' },
  { name: '블로그 주소', label: '블로그 주소', type: 'blog' },
  { name: '연락처', label: '연락처', required: true, type: 'tel', placeholder: '010-0000-0000' },
  {
    name: '희망 상품',
    label: '희망 상품',
    required: true,
    options: [
      '진단 리포트 (15만 원)',
      '진단 + 1:1 컨설팅 (50만 원)',
      '블로그 설계 + 1개월 운영 코칭 (100만 원)',
      '아직 결정하지 못했어요',
    ],
  },
  { name: '상담 내용', label: '상담 내용 (선택)', type: 'textarea', placeholder: '궁금하신 점이나 지금 고민을 적어 주세요.' },
]

export const applyCopy: Record<Kind, { title: string; lead: string; note: string; fields: Field[]; button: string }> = {
  professional: {
    title: '전문직 블로그 진단 신청',
    lead: '현재 블로그를 살펴보고, 영업일 기준 7일 이내에 문제점과 개선 방향을 회신해 드립니다.',
    note: '진단은 무료이며, 계약을 권하지 않습니다.',
    fields: professionalFields,
    button: '진단 신청하기',
  },
  business: {
    title: '사업자 블로그 컨설팅 신청',
    lead: '신청서를 확인한 뒤 영업일 기준 7일 이내에 회신해 드립니다.',
    note: '신청서 검토는 무료이며, 상품은 상담 후 정하셔도 됩니다.',
    fields: businessFields,
    button: '컨설팅 신청하기',
  },
}
