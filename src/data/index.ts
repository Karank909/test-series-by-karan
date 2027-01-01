import type { Q, RawQ, RawUnit, Subject } from './types'
import { CGGK } from './cggk'
import { CG_NAMING, CG_PHYSIO, CG_WATER, CG_CLIMATE, CG_WILD, CG_AGRI, CG_INDUSTRY, CG_POLITY, CG_PANCHAYAT, CG_TRIBES2, CG_FESTIVALS, CG_ANCIENT, CG_MEDIEVAL, CG_LIT, CG_MODERN, CG_PANCHAYAT2, CG_DANCE, CG_STATEHOOD } from './cg_more1'
import { EXTRA, BANK_ERRORS } from './bank'
import { english, EN_ERRORS } from './en'
import { CG_STYLE, INDIA, MATHS, REASONING, HINDI, ENGLISH, COMPUTER } from './subjects2'
import { BOOK_TOPICS } from './cg_book'
import { BOOK2_TOPICS } from './cg_book2'
import { MATHS2, REASONING2, ENGLISH2, HINDI2, COMPUTER2, CG_BHASHA, MORE_TOPICS } from './subjects3'

export const SUBJECTS: Subject[] = [
  { id: 'cg', hi: 'छत्तीसगढ़ सामान्य ज्ञान', en: 'Chhattisgarh GK', icon: 'map', tone: 'green', chapters: [...CGGK, CG_NAMING, CG_PHYSIO, CG_WATER, CG_CLIMATE, CG_WILD, CG_AGRI, CG_INDUSTRY, CG_POLITY, CG_PANCHAYAT, CG_TRIBES2, CG_FESTIVALS, CG_ANCIENT, CG_MEDIEVAL, CG_LIT, CG_MODERN, CG_PANCHAYAT2, CG_DANCE, CG_STATEHOOD, CG_BHASHA, CG_STYLE] },
  { id: 'gs', hi: 'सामान्य अध्ययन (भारत)', en: 'General Studies (India)', icon: 'globe', tone: 'teal', chapters: INDIA },
  { id: 'maths', hi: 'गणित', en: 'Mathematics', icon: 'calc', tone: 'blue', chapters: [...MATHS, ...MATHS2] },
  { id: 'reason', hi: 'मानसिक योग्यता', en: 'Reasoning', icon: 'brain', tone: 'violet', chapters: [...REASONING, ...REASONING2] },
  { id: 'hindi', hi: 'सामान्य हिंदी', en: 'General Hindi', icon: 'lang', tone: 'orange', chapters: [...HINDI, ...HINDI2] },
  { id: 'eng', hi: 'सामान्य अंग्रेज़ी', en: 'General English', icon: 'font', tone: 'pink', chapters: [...ENGLISH, ...ENGLISH2] },
  { id: 'comp', hi: 'कंप्यूटर ज्ञान', en: 'Computer Knowledge', icon: 'laptop', tone: 'red', chapters: [...COMPUTER, ...COMPUTER2] },
]
for (const s of SUBJECTS) for (const c of s.chapters) { const k = `${s.id}.${c.id}`, m = MORE_TOPICS[k], b = BOOK_TOPICS[k], b2 = BOOK2_TOPICS[k]
  const base = m ? c.topics.concat(m) : c.topics, book = [...(b ?? []), ...(b2 ?? [])]
  // Detailed book notes lead; the older short topics stay as a quick-revision block after them.
  // CG GK shows only the notes from Karan's book; the story lessons are off until new ones are made.
  c.topics = s.id === 'cg' ? book : base
  c.story = undefined
}
// add the text question banks (src/data/bank/*.txt) to their chapters; existing question ids stay the same
for (const s of SUBJECTS) for (const c of s.chapters) {
  const add = EXTRA[`${s.id}.${c.id}`]; if (!add) continue
  const key = (r: RawQ) => (r[0] + '|' + r[2].slice().sort().join('|')).replace(/\s+/g, '')
  const seen = new Set(c.q.map(key))
  c.q = c.q.concat(add.filter(r => { const k = key(r); if (seen.has(k)) return false; seen.add(k); return true }))
}
export const BANK_UNKNOWN = Object.keys(EXTRA).filter(k => !SUBJECTS.some(s => s.chapters.some(c => `${s.id}.${c.id}` === k)))
export { BANK_ERRORS, EN_ERRORS }

/** CGSSB-style full mock: share of questions per subject (adjust when the notification is out). */
export const MOCK_MIX: Record<string, number> = { cg: 25, gs: 10, maths: 15, reason: 15, hindi: 10, eng: 10, comp: 15 }

export const subject = (id: string) => SUBJECTS.find(s => s.id === id)
export function chapter(id: string): { s: Subject; c: RawUnit } | undefined {
  for (const s of SUBJECTS) { const c = s.chapters.find(x => `${s.id}.${x.id}` === id); if (c) return { s, c } }
}
export const BUILT_IN: Q[] = SUBJECTS.flatMap(s => s.chapters.flatMap(c => c.q.map((r, i) => {
  const e = r[1] ? undefined : english(r[0], r[2])
  return { id: `${s.id}.${c.id}.${i}`, s: s.id, c: `${s.id}.${c.id}`, q: r[0], qe: r[1] || e?.qe || '', o: r[2], a: r[3], x: r[4], oe: e?.oe }
})))
