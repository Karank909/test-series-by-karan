/* English versions of questions (the real CGSSB paper is printed in Hindi and English).
   Plain text files, one question per line:
     key :: English question | option A | option B | option C | option D
   key = enKey(Hindi question, Hindi options). An option written as "=" keeps the original
   (numbers, names, formulas). A line with only the question keeps all four options.
   General Hindi is not translated — like the real paper, that section stays in Hindi. */
const files = import.meta.glob('./*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

/** 53-bit string hash (cyrb53) — the same function is used by the Python generators. */
export function enKey(q: string, o: string[]) {
  const str = q + '\u0001' + o.join('\u0001')
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57
  for (let i = 0; i < str.length; i++) { const ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677) }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36)
}

export const EN = new Map<string, { q: string; o?: string[] }>()
export const EN_ERRORS: string[] = []
for (const [name, txt] of Object.entries(files)) {
  txt.split('\n').forEach((line, n) => {
    const l = line.trim(); if (!l || l.startsWith('#')) return
    const m = l.match(/^([0-9a-z]+)\s*::\s*(.+)$/)
    if (!m) { EN_ERRORS.push(`${name}:${n + 1}`); return }
    const parts = m[2].split('|').map(x => x.trim().replace(/\\n/g, '\n'))
    if (!parts[0] || (parts.length !== 1 && parts.length !== 5)) { EN_ERRORS.push(`${name}:${n + 1}`); return }
    EN.set(m[1], { q: parts[0], o: parts.length === 5 ? parts.slice(1) : undefined })
  })
}
/** English text for a question, or undefined. */
export function english(q: string, o: string[]): { qe: string; oe: string[] } | undefined {
  const e = EN.get(enKey(q, o)); if (!e) return
  return { qe: e.q, oe: e.o ? e.o.map((x, k) => x === '=' ? o[k] : x) : o.slice() }
}
