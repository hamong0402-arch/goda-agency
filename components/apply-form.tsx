'use client'

import { useRef, useState } from 'react'
import { siteConfig } from '@/lib/site-config'

import { applyCopy as c } from '@/lib/apply-copy'

const inputClass =
  'mt-2 w-full border border-border bg-white px-4 py-3.5 text-base text-ink placeholder:text-muted-foreground/70 focus:border-brand focus:outline-none'

export function ApplyForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [noBlog, setNoBlog] = useState(false)
  const openedAt = useRef(Date.now())

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    // 자동 입력 프로그램 차단: 숨은 칸이 채워졌거나 열자마자 제출되면 접수하지 않습니다.
    if (data.get('website') || Date.now() - openedAt.current < 3000) {
      setStatus('done')
      return
    }
    const value: Record<string, string> = {}
    for (const f of c.fields) {
      value[f.name] = f.type === 'blog' && noBlog ? '블로그 없음' : String(data.get(f.name) ?? '').trim()
    }
    // 구글 시트 접수 스크립트의 열 이름에 맞춰 보냅니다. 구분에 따라 '전문직' / '사업자' 시트로 나뉘어 쌓입니다.
    const business = value['구분'].startsWith('매장')
    const payload: Record<string, string> = business
      ? {
          구분: '사업자',
          성함: value['성함'],
          상호: value['상호'],
          '블로그 주소': value['블로그 주소'],
          연락처: value['연락처'],
          '상담 내용': value['고민'],
        }
      : {
          구분: '전문직',
          성함: value['성함'],
          '사무소·병원명': value['상호'],
          '블로그 주소': value['블로그 주소'],
          연락처: value['연락처'],
          '상담 내용': value['고민'],
        }
    setStatus('sending')
    try {
      await fetch(siteConfig.applyEndpoint as string, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      })
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (!siteConfig.applyEndpoint) {
    return (
      <p className="mt-8 text-[15px] leading-relaxed text-muted-foreground">
        신청서를 준비하고 있습니다. 카카오톡으로 문의해 주세요.
      </p>
    )
  }

  if (status === 'done') {
    return (
      <div className="mt-10 border-2 border-ink bg-white p-7">
        <p className="text-xl font-bold text-ink">신청이 접수되었습니다.</p>
        <p className="mt-3 leading-relaxed text-ink">
          남겨 주신 연락처로 영업일 기준 7일 이내에 회신해 드립니다. 급하신 내용은 카카오톡으로 문의해 주세요.
        </p>
        <a
          href={siteConfig.kakaoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex justify-center bg-brand px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand-strong"
        >
          카카오톡 문의
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 space-y-6 bg-white p-6 md:p-9">
      {c.fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="text-[15px] font-semibold text-ink">
            {f.label}
            {f.required && <span className="ml-1 text-brand">*</span>}
          </label>
          {f.options ? (
            <select id={f.name} name={f.name} required={f.required} defaultValue="" className={inputClass}>
              <option value="" disabled>
                선택해 주세요
              </option>
              {f.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ) : f.type === 'textarea' ? (
            <textarea id={f.name} name={f.name} rows={5} placeholder={f.placeholder} className={inputClass} />
          ) : f.type === 'blog' ? (
            <>
              <input
                id={f.name}
                name={f.name}
                type="text"
                inputMode="url"
                disabled={noBlog}
                required={!noBlog}
                placeholder="https://blog.naver.com/..."
                className={`${inputClass} disabled:bg-secondary`}
              />
              <label className="mt-3 flex items-center gap-2 text-[15px] text-ink">
                <input type="checkbox" checked={noBlog} onChange={(e) => setNoBlog(e.target.checked)} className="size-4" />
                아직 블로그가 없습니다
              </label>
            </>
          ) : (
            <input
              id={f.name}
              name={f.name}
              type={f.type === 'tel' ? 'tel' : 'text'}
              inputMode={f.type === 'tel' ? 'tel' : undefined}
              required={f.required}
              placeholder={f.placeholder}
              className={inputClass}
            />
          )}
        </div>
      ))}

      {/* 자동 입력 프로그램용 숨은 칸 */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="border-t border-border pt-6">
        <label className="flex items-start gap-3 text-[15px] leading-relaxed text-ink">
          <input type="checkbox" name="agree" required className="mt-1 size-4 shrink-0" />
          <span>
            개인정보 수집·이용에 동의합니다. (수집 항목: 위에 입력하신 내용 / 이용 목적: 상담 신청 확인과 회신 / 보관:
            상담 종료 후 1년){' '}
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              자세히 보기
            </a>
            <span className="ml-1 text-brand">*</span>
          </span>
        </label>
        <p className="mt-2 pl-7 text-sm text-muted-foreground">동의하지 않으시면 신청을 받을 수 없습니다.</p>
      </div>

      {status === 'error' && (
        <p role="alert" className="text-[15px] text-brand">
          전송하지 못했습니다. 잠시 뒤 다시 시도하시거나, 카카오톡으로 문의해 주세요.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-brand px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-60"
      >
        {status === 'sending' ? '보내는 중...' : c.button}
      </button>
      <p className="text-center text-sm text-muted-foreground">{c.note}</p>
    </form>
  )
}

