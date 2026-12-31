import type { Q } from '../data/types'
/** Show the English version? Only when English is chosen and the question has one. */
export const isEn = (q: Q, lang: string) => lang === 'en' && !!q.qe && q.s !== 'eng'
export const qText = (q: Q, lang: string) => isEn(q, lang) ? q.qe : q.q
export const oText = (q: Q, j: number, lang: string) => isEn(q, lang) && q.oe ? q.oe[j] : q.o[j]
/** Hindi question with no English version yet (General Hindi and English subjects never need one). */
export const needsEn = (q: Q) => !q.qe && q.s !== 'hindi' && q.s !== 'eng' && /[\u0900-\u097F]/.test(q.q + q.o.join(''))
