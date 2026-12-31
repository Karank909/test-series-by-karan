import { BUILT_IN, MOCK_MIX, SUBJECTS } from '../data'
import type { Pattern } from '../data/patterns'
import type { Q } from '../data/types'
import { getCloud, updateProgress, saveAttemptRow, type Progress, type SeriesTest } from './cloud'

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const addDays = (k: string, n: number) => { const d = new Date(k + 'T00:00'); d.setDate(d.getDate() + n); return dayKey(d) }
/** Built-in questions with the admin's edits applied and hidden ones removed, plus the admin's own questions. */
export const allQuestions = (withHidden = false): Q[] => {
  const c = getCloud().content, ed = c.edits ?? {}, hid = new Set(c.hidden ?? [])
  return BUILT_IN.map(q => ed[q.id] ? { ...q, ...ed[q.id], id: q.id } : q).concat((c.questions ?? []).map(q => ({ ...q, custom: true })))
    .filter(q => withHidden || !hid.has(q.id))
}
/** Questions for a list of subject ids and/or chapter ids. */
export const poolFor = (sources: string[]) => { const set = new Set(sources); return allQuestions().filter(q => set.has(q.s) || set.has(q.c)) }
export const shuffle = <T,>(a: T[], r = Math.random) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
const seeded = (s: string) => { let h = 1779033703 ^ s.length; for (const c of s) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = h << 13 | h >>> 19 } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296 } }

export const dueMistakes = (p: Progress) => Object.entries(p.mis).filter(([, m]) => m.due <= dayKey()).map(([id]) => id)
export const accOf = (p: Progress, pick: (id: string) => boolean) => {
  let c = 0, w = 0
  for (const [id, a] of Object.entries(p.att)) if (pick(id)) { c += a.c; w += a.w }
  return c + w ? { pct: Math.round(c * 100 / (c + w)), n: c + w } : { pct: null as number | null, n: 0 }
}
export const seenPct = (p: Progress, chapterId: string) => {
  const qs = allQuestions().filter(q => q.c === chapterId)
  return qs.length ? Math.round(qs.filter(q => p.att[q.id]).length * 100 / qs.length) : 0
}
export function streak(p: Progress) {
  const days = new Set([...Object.keys(p.daily), ...p.results.map(r => r.date.slice(0, 10))])
  let n = 0, d = dayKey(); if (!days.has(d)) d = addDays(d, -1)
  while (days.has(d)) { n++; d = addDays(d, -1) }
  return n
}

/** One answer: updates attempts and the spaced-repetition mistake book (back after 1, 3, 7 days). */
export function record(qs: { q: Q; ok: boolean }[]) {
  if (getCloud().me?.role !== 'student' && getCloud().me?.role !== 'admin') return
  updateProgress(p => {
    const att = { ...p.att }, mis = { ...p.mis }, t = dayKey()
    for (const { q, ok } of qs) {
      const a = att[q.id] ?? { c: 0, w: 0, last: t }
      att[q.id] = { c: a.c + (ok ? 1 : 0), w: a.w + (ok ? 0 : 1), last: t }
      const m = mis[q.id]
      if (!ok) mis[q.id] = { st: 0, due: addDays(t, 1) }
      else if (m && m.due <= t) { const st = m.st + 1; if (st >= 3) delete mis[q.id]; else mis[q.id] = { st, due: addDays(t, [1, 3, 7][st]) } }
    }
    return { ...p, att, mis }
  })
}

export type Kind = 'practice' | 'chapter-test' | 'subject-test' | 'mock' | 'daily' | 'revise' | 'series'
export interface Quiz { kind: Kind; title: string; s?: string; c?: string; mode: 'instant' | 'exam'; qs: Q[]; ans: number[]; i: number; shown: boolean; start: number; end: number; armed: boolean
  /** CBT state: visited + marked-for-review per question; started after the instructions screen */
  visited: boolean[]; marked: boolean[]; started: boolean; mins: number
  /** marks per correct answer and per wrong answer (0 = no negative marking) */
  marks: number; neg: number; test?: SeriesTest
  /** practice set (0-based) — a chapter is practised 20 questions at a time */
  set?: number }

/** Options are shuffled every time so answer positions can't be memorised. */
const mixOptions = (q: Q): Q => { const ord = shuffle([0, 1, 2, 3]); return { ...q, o: ord.map(i => q.o[i]), oe: q.oe && ord.map(i => q.oe![i]), a: ord.indexOf(q.a) } }

export const SET_SIZE = 20
/** Questions of a chapter in a fixed order, so set 1, set 2 … stay the same each time. */
export const chapterQs = (c: string) => allQuestions().filter(q => q.c === c)
export const setCount = (c: string) => Math.ceil(chapterQs(c).length / SET_SIZE)

export function buildQuiz(kind: Kind, opts: { s?: string; c?: string; n?: number; test?: SeriesTest; qs?: Q[]; set?: number } = {}): Quiz | null {
  const all = allQuestions(), p = getCloud().prog
  let qs: Q[] = [], title = ''
  if (kind === 'practice' || kind === 'chapter-test') {
    const inCh = all.filter(q => q.c === opts.c)
    qs = kind === 'practice' && opts.set != null ? shuffle(inCh.slice(opts.set * SET_SIZE, (opts.set + 1) * SET_SIZE))
      : kind === 'chapter-test' ? shuffle(inCh).slice(0, opts.n ?? 25) : shuffle(inCh)
    const ch = SUBJECTS.flatMap(s => s.chapters.map(c => [`${s.id}.${c.id}`, c.hi] as const)).find(x => x[0] === opts.c)
    title = (kind === 'practice' ? 'अभ्यास · ' : 'अध्याय टेस्ट · ') + (ch?.[1] ?? '')
  } else if (kind === 'subject-test') {
    qs = shuffle(all.filter(q => q.s === opts.s)).slice(0, opts.n ?? 25)
    title = 'विषय टेस्ट · ' + (SUBJECTS.find(s => s.id === opts.s)?.hi ?? '')
  } else if (kind === 'mock') {
    const total = opts.n ?? 100
    for (const [s, share] of Object.entries(MOCK_MIX)) qs.push(...shuffle(all.filter(q => q.s === s)).slice(0, Math.round(total * share / 100)))
    qs = shuffle(qs); title = `फुल मॉक टेस्ट (${qs.length} प्रश्न)`
  } else if (kind === 'revise') {
    const ids = new Set(dueMistakes(p)); qs = shuffle(all.filter(q => ids.has(q.id))); title = 'गलतियाँ दोहराएँ'
  } else if (kind === 'daily') {
    const ids = new Set(dueMistakes(p)), r = seeded((getCloud().me?.id ?? 'x') + dayKey())
    const due = shuffle(all.filter(q => ids.has(q.id))).slice(0, 8)
    const fresh = shuffle(all.filter(q => !ids.has(q.id)), r).sort((a, b) => (p.att[a.id] ? 1 : 0) - (p.att[b.id] ? 1 : 0))
    qs = shuffle(due.concat(fresh).slice(0, 20)); title = 'डेली 20'
  }
  else if (kind === 'series' && opts.test && opts.qs) { qs = opts.qs; title = opts.test.title } // PYQ paper: keep the paper's own order
  else if (kind === 'series' && opts.test) {
    const T = opts.test, r = T.fixed ? seeded('test:' + T.id) : Math.random
    if (hasQuota(T)) { // fixed number from each chosen subject/topic
      const used = new Set<string>()
      for (const src of T.sources) {
        const take = shuffle(poolFor([src]).filter(q => !used.has(q.id)), r).slice(0, T.quota![src] ?? 0)
        take.forEach(q => used.add(q.id)); qs.push(...take)
      }
      qs = shuffle(qs, r)
    } else qs = shuffle(poolFor(T.sources), r).slice(0, T.count)
    title = T.title
  }
  if (!qs.length) return null
  const mode = kind === 'practice' || kind === 'daily' || kind === 'revise' ? 'instant' : 'exam'
  const now = Date.now()
  const paper = !!opts.qs
  // sections in a fixed order, like the real paper (a test with per-subject counts keeps the admin's order)
  const order = opts.test?.quota ? [...new Set(opts.test.sources.map(x => x.split('.')[0]))] : Object.keys(MOCK_MIX)
  if (mode === 'exam' && !paper) qs = qs.slice().sort((a, b) => order.indexOf(a.s) - order.indexOf(b.s)) // sections in a fixed order, like the real paper
  const set = getCloud().content.settings ?? {}
  const T = opts.test
  const mins = T ? T.mins : Math.max(1, Math.round(qs.length * (kind === 'mock' || kind === 'subject-test' ? (set.mockMinsPerQ ?? 1.35) : (set.chapterMinsPerQ ?? 1))))
  const marks = T ? T.marks : 1
  const neg = T ? (T.negOn ? T.neg : 0) : (mode === 'exam' && set.mockNegOn !== false ? (set.mockNeg ?? 0.25) : 0)
  return { kind, title, s: opts.s, c: opts.c, mode, qs: paper ? qs : qs.map(mixOptions), ans: qs.map(() => -1), i: 0, shown: false, start: now, end: mode === 'exam' ? now + mins * 60000 : 0, armed: false,
    visited: qs.map((_, k) => k === 0), marked: qs.map(() => false), started: mode !== 'exam', mins, marks, neg, test: T, set: opts.set }
}

export const hasQuota = (T: SeriesTest) => !!T.quota && T.sources.some(src => (T.quota![src] ?? 0) > 0)
/** How many questions a series test will really have (limited by what is available). */
export const testSize = (T: SeriesTest) => hasQuota(T)
  ? T.sources.reduce((n, src) => n + Math.min(T.quota![src] ?? 0, poolFor([src]).length), 0)
  : Math.min(T.count, poolFor(T.sources).length)

/** A ready-made Vyapam-pattern paper as a test (not stored; rank list per pattern). */
export function patternTest(p: Pattern): SeriesTest {
  return { id: 'pattern:' + p.id, title: p.hi, note: p.note, sources: p.parts.map(x => x[0]), quota: Object.fromEntries(p.parts), count: p.parts.reduce((n, x) => n + x[1], 0),
    mins: p.mins, marks: 1, negOn: true, neg: 0.25, fixed: false, attempts: 0, published: true, showAns: true, created: '' }
}

/** Save a finished test/practice into progress. Returns seconds spent. */
export function saveAttempt(z: Quiz): number {
  const exam = z.mode === 'exam'
  if (exam && !z.test?.id.startsWith('pyq:')) record(z.qs.map((q, k) => ({ q, ok: z.ans[k] === q.a, skip: z.ans[k] < 0 })).filter(x => !x.skip))
  const score = z.qs.reduce((s, q, k) => s + (z.ans[k] === q.a ? 1 : 0), 0)
  const answered = z.ans.filter(a => a >= 0).length
  const secs = Math.round((Date.now() - z.start) / 1000)
  const wrong = z.qs.filter((q, k) => z.ans[k] >= 0 && z.ans[k] !== q.a).length
  const marks = +(score * z.marks - wrong * z.neg).toFixed(2), max = z.qs.length * z.marks
  if (z.kind === 'series' && z.test) saveAttemptRow({ test_id: z.test.id, marks, max_marks: max, correct: score, wrong, skipped: z.qs.length - answered, secs })
  if (answered || z.kind === 'series') updateProgress(p => ({ ...p,
    results: [...p.results, { kind: z.kind, s: z.s, c: z.c, score, total: exam ? z.qs.length : answered, date: new Date().toISOString(), secs, testId: z.test?.id, marks, max }].slice(-300),
    daily: z.kind === 'daily' ? { ...p.daily, [dayKey()]: score } : p.daily }))
  return secs
}

/** Marks for a finished quiz (with negative marking). */
export const marksOf = (z: Quiz) => {
  const correct = z.qs.filter((q, k) => z.ans[k] === q.a).length, wrong = z.qs.filter((q, k) => z.ans[k] >= 0 && z.ans[k] !== q.a).length
  return { correct, wrong, skipped: z.qs.length - correct - wrong, marks: +(correct * z.marks - wrong * z.neg).toFixed(2), max: z.qs.length * z.marks }
}
/** Is a series test open right now? */
export function testWindow(T: SeriesTest, now = Date.now()): 'upcoming' | 'live' | 'ended' {
  if (T.start && now < Date.parse(T.start)) return 'upcoming'
  if (T.end && now > Date.parse(T.end)) return 'ended'
  return 'live'
}
