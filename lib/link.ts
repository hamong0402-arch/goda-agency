/** 외부 주소는 새 탭으로, 사이트 안 주소는 같은 탭으로 엽니다. */
export function linkProps(href: string | null | undefined) {
  return href && /^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
