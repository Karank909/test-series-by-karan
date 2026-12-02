import type { RawQ } from '../types'
/* Extra question banks, written in our own words in CGSSB style.
   Each file is plain text, one question per line:
     chapterId :: question | option A | option B | option C | option D | correct (1-4) | short explanation
   Lines starting with # are comments. The correct option number is 1-based. */
const files = import.meta.glob('./*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

export const EXTRA: Record<string, RawQ[]> = {}
export const BANK_ERRORS: string[] = []
for (const [name, txt] of Object.entries(files)) {
  txt.split('\n').forEach((line, n) => {
    const l = line.trim(); if (!l || l.startsWith('#')) return
    const m = l.match(/^([\w.]+)\s*::\s*(.+)$/)
    const parts = m ? m[2].split('|').map(x => x.trim()) : []
    const a = +parts[5] - 1
    if (!m || parts.length < 6 || parts.slice(0, 5).some(x => !x) || !(a >= 0 && a <= 3)) { BANK_ERRORS.push(`${name}:${n + 1}`); return }
    ;(EXTRA[m[1]] ??= []).push([parts[0].replace(/\\n/g, '\n'), '', parts.slice(1, 5), a, (parts[6] ?? '').replace(/\\n/g, '\n')])
  })
}
