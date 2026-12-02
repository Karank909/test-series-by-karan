/* Exam patterns taken from real CG Vyapam (CGSSB) papers: sections in the paper's order with their question counts. */
export interface Pattern { id: string; hi: string; en: string; mins: number; parts: [string, number][]; note: string }
export const PATTERNS: Pattern[] = [
  { id: 'patwari', hi: 'व्यापम पैटर्न — अमीन पटवारी प्रकार', en: 'Vyapam pattern — Amin Patwari type', mins: 120,
    parts: [['comp', 10], ['hindi', 10], ['eng', 10], ['maths', 20], ['reason', 20], ['gs', 15], ['cg', 15]],
    note: 'कंप्यूटर 10 · हिंदी 10 · अंग्रेज़ी 10 · गणित 20 · मानसिक योग्यता 20 · सामान्य ज्ञान 30' },
  { id: 'food', hi: 'व्यापम पैटर्न — खाद्य निरीक्षक प्रकार', en: 'Vyapam pattern — Food Inspector type', mins: 120,
    parts: [['hindi', 7], ['eng', 8], ['maths', 20], ['reason', 10], ['gs', 15], ['cg', 30], ['comp', 10]],
    note: 'भाग-1: हिंदी 7 · अंग्रेज़ी 8 · गणित 20 · भाग-2: मानसिक योग्यता 10 · सामान्य ज्ञान + छत्तीसगढ़ 45 · कंप्यूटर 10' },
]
