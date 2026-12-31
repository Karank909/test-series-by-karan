import { useEffect, useState } from 'react'
export type Theme = 'light' | 'dark'
const KEY = 'tsbk-theme'
export function initialTheme(): Theme {
  try { const t = localStorage.getItem(KEY); if (t === 'light' || t === 'dark') return t } catch { /* ignore */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
export function applyTheme(t: Theme) {
  document.documentElement.dataset.theme = t
  try { localStorage.setItem(KEY, t) } catch { /* ignore */ }
  window.dispatchEvent(new Event('tsbk-theme'))
}
export function useTheme(): [Theme, (t: Theme) => void] {
  const [t, setT] = useState<Theme>(() => (document.documentElement.dataset.theme as Theme) || initialTheme())
  useEffect(() => { const on = () => setT(document.documentElement.dataset.theme as Theme); window.addEventListener('tsbk-theme', on); return () => window.removeEventListener('tsbk-theme', on) }, [])
  return [t, applyTheme]
}
export const ACCENTS: [string, string, string, string][] = [
  ['blue', 'Blue', '#3b82f6', '#4f46e5'], ['indigo', 'Indigo', '#4f63ff', '#8b5cf6'], ['ocean', 'Ocean', '#0284c7', '#14b8a6'], ['sunset', 'Sunset', '#f97316', '#ec4899'],
  ['forest', 'Forest', '#16a34a', '#0d9488'], ['royal', 'Royal', '#7c3aed', '#c026d3'],
]
/** [key, Hindi name, English name, Hindi line, English line] */
export const STYLES: [string, string, string, string, string][] = [
  ['modern', 'मॉडर्न', 'Modern', 'साफ़ सफ़ेद कार्ड, हल्की छाया', 'Clean white cards with soft shadows'],
  ['neu', 'न्यूमॉर्फिज़्म', 'Neumorphism', 'उभरी और दबी हुई मुलायम सतहें, एक शांत रंग', 'Soft raised and pressed surfaces, one calm colour'],
  ['exam', 'क्लासिक परीक्षा', 'Classic exam', 'नेवी और सफ़ेद, सीधे कोने — परीक्षा सॉफ्टवेयर जैसा', 'Navy and white, square corners — like exam software'],
  ['contrast', 'हाई कॉन्ट्रास्ट', 'High contrast', 'काला-सफ़ेद, मोटे अक्षर — कमज़ोर नज़र या तेज़ रोशनी के लिए', 'Black and white, bold text — for weak eyesight or bright rooms'],
]
const DEV = ", 'Noto Sans Devanagari', 'Mukta', system-ui, sans-serif"
/** [key, label, CSS font stack] — Hindi text falls back to a Devanagari font */
export const APP_FONTS: [string, string, string][] = [
  ['inter', 'Inter', "'Inter'" + DEV], ['poppins', 'Poppins', "'Poppins'" + DEV], ['nunito', 'Nunito', "'Nunito'" + DEV],
  ['mukta', 'Mukta', "'Mukta', 'Noto Sans Devanagari', sans-serif"], ['noto', 'Noto Sans', "'Noto Sans', 'Noto Sans Devanagari', sans-serif"],
  ['hind', 'Hind', "'Hind', 'Noto Sans Devanagari', sans-serif"],
]
/** question text size: [key, Hindi, English] */
export const QSIZES: [string, string, string][] = [['md', 'सामान्य', 'Normal'], ['lg', 'बड़ा', 'Large'], ['xl', 'बहुत बड़ा', 'Extra large']]
export type Look = { accent: string; style: string; font: string; qsize: string }
const LOOK_KEY = 'tsbk-look'
/** Same look system as the institute's typing website. Saved on this device — each student can choose their own. */
export function applyLook(look?: Partial<Look>): Look {
  let cur: Look = { accent: 'blue', style: 'modern', font: 'mukta', qsize: 'md' }
  try {
    const saved = JSON.parse(localStorage.getItem(LOOK_KEY) ?? '{}')
    if (!saved.v && saved.font === 'inter') delete saved.font // Dec 2026 redesign: Mukta is the new default font
    if ((saved.v ?? 0) < 3 && saved.accent === 'indigo') delete saved.accent // new design system: Brand Blue is the default
    cur = { ...cur, ...saved }
  } catch { /* ignore */ }
  const next = { ...cur, ...(look ?? {}) }
  if (!STYLES.some(x => x[0] === next.style)) next.style = 'modern'
  if (!ACCENTS.some(x => x[0] === next.accent)) next.accent = 'blue'
  if (!APP_FONTS.some(x => x[0] === next.font)) next.font = 'mukta'
  if (!QSIZES.some(x => x[0] === next.qsize)) next.qsize = 'md'
  const el = document.documentElement
  el.dataset.accent = next.accent; el.dataset.style = next.style; el.dataset.qsize = next.qsize
  el.style.setProperty('--app-font', (APP_FONTS.find(x => x[0] === next.font) ?? APP_FONTS[0])[2])
  try { localStorage.setItem(LOOK_KEY, JSON.stringify({ ...next, v: 3 })) } catch { /* ignore */ }
  window.dispatchEvent(new Event('tsbk-theme'))
  return next
}

/** Eye comfort: a soft warm (amber) tint over the whole screen, like a phone's night light. Same as the typing website. */
export type Warm = 'off' | 'low' | 'mid' | 'high'
export const WARM: [Warm, string, string, string, string, number][] = [
  ['off', 'बंद', 'Off', 'सामान्य रंग', 'Normal colours', 0],
  ['low', 'कम', 'Low', 'हल्का गर्म — पूरे दिन के लिए', 'A little warm — good all day', 0.07],
  ['mid', 'मध्यम', 'Medium', 'ज़्यादा गर्म — लंबी पढ़ाई के लिए', 'Warmer, for long study', 0.13],
  ['high', 'तेज़', 'High', 'गहरा — शाम और रात के लिए', 'Strong, for evening and night', 0.2],
]
const WARM_KEY = 'tsbk-warm', WARM_LAST = 'tsbk-warm-last'
export function applyWarm(w?: Warm): Warm {
  let cur: Warm = 'off'
  try { const v = localStorage.getItem(WARM_KEY) as Warm | null; if (v && WARM.some(x => x[0] === v)) cur = v } catch { /* ignore */ }
  const next = w ?? cur, a = WARM.find(x => x[0] === next)![5]
  const el = document.documentElement
  if (a) { el.dataset.warm = next; el.style.setProperty('--warm-a', String(a)) } else { delete el.dataset.warm; el.style.removeProperty('--warm-a') }
  try { localStorage.setItem(WARM_KEY, next); if (next !== 'off') localStorage.setItem(WARM_LAST, next) } catch { /* ignore */ }
  window.dispatchEvent(new Event('tsbk-warm'))
  return next
}
export function useWarm(): [Warm, (w: Warm) => void, () => void] {
  const [w, setW] = useState<Warm>(() => (document.documentElement.dataset.warm as Warm) || 'off')
  useEffect(() => { const on = () => setW((document.documentElement.dataset.warm as Warm) || 'off'); window.addEventListener('tsbk-warm', on); return () => window.removeEventListener('tsbk-warm', on) }, [])
  const toggle = () => { let last: Warm = 'low'; try { last = (localStorage.getItem(WARM_LAST) as Warm) || 'low' } catch { /* ignore */ } applyWarm(w === 'off' ? last : 'off') }
  return [w, applyWarm, toggle]
}
