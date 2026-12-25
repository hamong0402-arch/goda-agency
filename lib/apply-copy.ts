export type Field = {
  name: string
  label: string
  required?: boolean
  placeholder?: string
  options?: string[]
  type?: 'text' | 'tel' | 'textarea' | 'blog'
}

/** 전문직·사업자 구분 없이 하나로 받는 무료 블로그 진단 신청서 */
export const applyFields: Field[] = [
  { name: '성함', label: '성함', required: true },
  {
    name: '구분',
    label: '구분',
    required: true,
    options: ['전문직 (변호사 · 병원 · 세무 · 노무)', '매장 · 일반 사업자'],
  },
  { name: '상호', label: '상호', required: true },
  { name: '블로그 주소', label: '블로그 주소', type: 'blog' },
  { name: '연락처', label: '연락처', required: true, type: 'tel', placeholder: '010-0000-0000' },
  { name: '고민', label: '지금 가장 고민되는 점 (선택)', type: 'textarea', placeholder: '궁금하신 점이나 지금 고민을 적어 주세요.' },
]

export const applyCopy = {
  title: '무료 블로그 진단 신청',
  lead: '현재 블로그를 살펴보고, 영업일 기준 7일 이내에 문제점과 개선 방향을 회신해 드립니다.',
  note: '기본 진단은 무료이며, 계약을 권하지 않습니다.',
  fields: applyFields,
  button: '무료 진단 신청하기',
}
