/* Turn pasted question-paper text into MCQs.
   Understands the common layouts:
     1. प्रश्न ...            Q.1 ...            1) ...
     (A) ... (B) ...          a. ...             (अ) ... / (क) ...
     उत्तर: B   /  Ans: (b)   /  सही उत्तर - ग
     व्याख्या: ...  /  Exp: ...
   Options may sit on separate lines or several on one line. */

export interface PQ { q: string; o: string[]; a: number; x?: string; n?: number }

const LETTER: Record<string, number> = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3, अ: 0, ब: 1, स: 2, द: 3, क: 0, ख: 1, ग: 2, घ: 3 }
export const letterIndex = (s: string) => { const k = s.trim().toLowerCase().replace(/[()[\].:\s]/g, ''); return k in LETTER ? LETTER[k] : -1 }

const QSTART = /^\s*(?:(?:Q(?:ue(?:stion)?)?|प्रश्न(?:\s*क्र(?:मांक)?)?)\s*\.?\s*(\d{1,3})\s*[.)।:-]?\s+|(\d{1,3})\s*[.)।:-]\s+)/i
const OPT = /(?:^|\s)[([]?\s*([A-Da-dअबसदकखगघ1-4])\s*[)\].]\s+/g
const ANS = /^\s*(?:सही\s*)?(?:उत्तर|ans(?:wer)?|correct(?:\s*answer)?|key)\s*[:\-–=.]?\s*[([]?\s*([A-Da-dअबसदकखगघ1-4])(?![A-Za-z0-9])/i
const EXP = /^\s*(?:व्याख्या|exp(?:lanation)?|स्पष्टीकरण|नोट)\s*[:\-–.]?\s*/i

/** Split one block's text into stem + 4 options. */
function splitOptions(text: string): { stem: string; opts: string[] } | null {
  const marks: { i: number; len: number; idx: number }[] = []
  for (const m of text.matchAll(OPT)) { const idx = letterIndex(m[1]); if (idx >= 0) marks.push({ i: m.index!, len: m[0].length, idx }) }
  // find a run of 4 option markers in order 0,1,2,3 (the last such run wins, so numbers in the stem don't confuse us)
  for (let s = marks.length - 4; s >= 0; s--) {
    const run = marks.slice(s, s + 4)
    if (run.every((m, k) => m.idx === k)) {
      const stem = text.slice(0, run[0].i).trim()
      const opts = run.map((m, k) => text.slice(m.i + m.len, k < 3 ? run[k + 1].i : undefined).trim())
      if (stem && opts.every(Boolean)) return { stem, opts }
    }
  }
  return null
}

/** Parse pasted text. Returns questions (a = -1 when no answer was found) and lines that could not be read. */
export function parseQuestions(raw: string): { qs: PQ[]; skipped: number } {
  const lines = raw.replace(/\r/g, '').split('\n')
  const blocks: string[][] = []
  for (const ln of lines) {
    if (QSTART.test(ln) || !blocks.length) blocks.push([ln])
    else blocks[blocks.length - 1].push(ln)
  }
  const qs: PQ[] = []; let skipped = 0
  for (const b of blocks) {
    let a = -1, x = ''
    const nm = b[0].match(QSTART), n = nm ? +(nm[1] ?? nm[2]) : undefined
    const body: string[] = []
    for (const ln of b) {
      const am = ln.match(ANS)
      if (am) { a = letterIndex(am[1]); continue }
      if (EXP.test(ln)) { x = ln.replace(EXP, '').trim(); continue }
      if (x && ln.trim()) { x += ' ' + ln.trim(); continue }
      body.push(ln)
    }
    const text = body.join('\n').replace(QSTART, '').replace(/[ \t]+/g, ' ').trim()
    if (!text) continue
    const sp = splitOptions(text.replace(/\n/g, ' \n'))
    if (!sp) { skipped++; continue }
    qs.push({ q: sp.stem.replace(/\s*\n\s*/g, ' '), o: sp.opts.map(o => o.replace(/\s*\n\s*/g, ' ')), a, ...(x ? { x } : {}), ...(n ? { n } : {}) })
  }
  return { qs, skipped }
}

/** Parse an answer key like "1-B 2-C 3 (a) 4.घ" or "1 B\n2 C". Returns question-number → option index. */
export function parseKey(raw: string): Record<number, number> {
  const out: Record<number, number> = {}
  for (const m of raw.matchAll(/(\d{1,3})\s*[.)\-–:=]?\s*[([]?\s*([A-Da-dअबसदकखगघ])(?![A-Za-z])/g)) { const i = letterIndex(m[2]); if (i >= 0) out[+m[1]] = i }
  for (const m of raw.matchAll(/(\d{1,3})\s*[.)\-–:=]\s*[([]?\s*([1-4])\b/g)) if (!(+m[1] in out)) out[+m[1]] = +m[2] - 1
  return out
}
