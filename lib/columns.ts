import fs from 'node:fs'
import path from 'node:path'
import { marked } from 'marked'

/**
 * 칼럼은 content/column/ 폴더의 마크다운 파일 하나가 글 하나입니다.
 * 파일 이름이 주소가 됩니다. 예) 2026-12-08-blog-structure.md -> /column/2026-12-08-blog-structure
 *
 * 파일 맨 위 형식:
 * ---
 * title: 글 제목
 * date: 2026-12-08
 * summary: 목록과 검색 결과에 보일 한두 문장 요약
 * category: 전문직   (전문직 / 사업자 / 블로그 중 하나, 생략 가능)
 * ---
 * 본문(마크다운)
 */

const dir = path.join(process.cwd(), 'content', 'column')

export type Column = {
  slug: string
  title: string
  date: string
  summary: string
  category?: string
  html: string
}

function parse(file: string): Column {
  const raw = fs.readFileSync(path.join(dir, file), 'utf8').replace(/^﻿/, '')
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!m) throw new Error(`칼럼 머리말(---)이 없습니다: ${file}`)
  const meta: Record<string, string> = {}
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  for (const key of ['title', 'date', 'summary']) {
    if (!meta[key]) throw new Error(`칼럼 ${file}에 ${key}가 없습니다`)
  }
  return {
    slug: file.replace(/\.md$/, ''),
    title: meta.title,
    date: meta.date,
    summary: meta.summary,
    category: meta.category || undefined,
    html: marked.parse(m[2], { async: false }) as string,
  }
}

/** 최신 글이 먼저 오도록 정렬한 전체 칼럼 */
export function getColumns(): Column[] {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map(parse)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

export function getColumn(slug: string): Column | undefined {
  return getColumns().find((c) => c.slug === slug)
}

export function formatDate(date: string) {
  const [y, mo, d] = date.split('-')
  return `${y}. ${Number(mo)}. ${Number(d)}.`
}
