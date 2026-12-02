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
export function applyLook() {
  const st = document.documentElement.style
  document.documentElement.dataset.accent = 'indigo'; document.documentElement.dataset.style = 'exam'
  st.setProperty('--app-font', "'Noto Sans', 'Noto Sans Devanagari', 'Mukta', system-ui, sans-serif")
}
