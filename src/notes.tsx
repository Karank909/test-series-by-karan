import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Topic } from './data/types'
import { SUBJECTS } from './data'
import { Icon } from './components/ui'
import { t, nm, useQLang, setQLang } from './lib/i18n'

/* Chapter notes: search box, language switch, topic list on the side, highlighted matches.
   Also a search across every chapter's notes for the Subjects page. */

const NQ = 'tsbk-nq' // a search carried from the all-notes search into a chapter
export const takeCarriedQuery = () => { try { const q = sessionStorage.getItem(NQ) || ''; sessionStorage.removeItem(NQ); return q } catch { return '' } }
export const hasCarriedQuery = () => { try { return !!sessionStorage.getItem(NQ) } catch { return false } }

const terms = (q: string) => q.toLowerCase().trim().split(/\s+/).filter(Boolean)
const hit = (text: string, ts: string[]) => { const s = text.toLowerCase(); return ts.every(x => s.includes(x)) }
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Years, amounts and counts stand out. */
function nums(line: string, key = '') {
  const parts = line.split(/(\d(?:[\d,.]*\d)?(?:\s?(?:ई\.|किमी|वर्ग किमी|हेक्टेयर|%|मीटर|किग्रा|करोड़|लाख|km|MW|मेगावाट))?)/)
  return parts.map((x, k) => k % 2 ? <b key={key + k} className="num">{x}</b> : x)
}
/** Search words are marked; outside a search, numbers are. */
function show(line: string, ts: string[]): ReactNode {
  if (!ts.length) return nums(line)
  const re = new RegExp(`(${ts.map(esc).join('|')})`, 'gi')
  return line.split(re).map((x, k) => k % 2 ? <mark key={k}>{x}</mark> : <span key={k}>{nums(x, k + '-')}</span>)
}

type Shown = { k: number; tp: Topic; pts: [string, string][] }
function filterTopics(topics: Topic[], ts: string[]): Shown[] {
  return topics.map((tp, k) => {
    if (!ts.length || hit(tp.t + ' ' + tp.te + ' ' + (tp.trick ?? ''), ts)) return { k, tp, pts: tp.pts }
    return { k, tp, pts: tp.pts.filter(([h, e]) => hit(h + ' ' + e, ts)) }
  }).filter(x => x.pts.length || (ts.length && hit(x.tp.trick ?? '', ts)))
}

function SearchBox({ q, setQ, label, auto, count }: { q: string; setQ: (v: string) => void; label: string; auto?: boolean; count?: string }) {
  return <label className="nt-search">
    <Icon name="search" size={17} />
    <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={label} aria-label={label} autoFocus={auto} onKeyDown={e => { if (e.key === 'Escape') setQ('') }} />
    {count && <span className="nt-count" aria-live="polite">{count}</span>}
    {q && <button type="button" className="nt-x" onClick={() => setQ('')} aria-label={t('nt.clear')}><Icon name="close" size={14} /></button>}
  </label>
}

export function NotesView({ topics, bi }: { topics: Topic[]; bi: boolean }) {
  const [q, setQ] = useState(takeCarriedQuery)
  const lang = useQLang()
  const ts = useMemo(() => terms(q), [q])
  const shown = useMemo(() => filterTopics(topics, ts), [topics, ts])
  const count = ts.length ? shown.reduce((a, x) => a + x.pts.length, 0) : 0
  const [active, setActive] = useState(0)
  const main = useRef<HTMLDivElement>(null)
  const hasQuick = topics.some(x => x.quick) && topics.some(x => !x.quick)
  const en = lang === 'en' && !bi
  const title = (tp: Topic) => en && tp.te && !/^(अतिरिक्त|Added)/.test(tp.te) ? tp.te : tp.t

  useEffect(() => { // mark the topic being read in the side list
    const root = main.current; if (!root) return
    const io = new IntersectionObserver(es => { const v = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setActive(Number((v.target as HTMLElement).dataset.k)) }, { rootMargin: '-80px 0px -60% 0px' })
    root.querySelectorAll('.note-sec').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [shown])
  const toc = useRef<HTMLElement>(null)
  useEffect(() => { // keep the current topic chip in view when the list scrolls sideways (phone)
    const el = toc.current, b = el?.querySelector<HTMLElement>('button.on'); if (!el || !b || el.scrollWidth <= el.clientWidth + 4) return
    el.scrollTo({ left: b.offsetLeft - el.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' })
  }, [active])
  const jump = (k: number) => { document.getElementById(`tp-${k}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); setActive(k) }

  const rows: ReactNode[] = []
  let lastQuick: boolean | null = null
  for (const { k, tp, pts } of shown) {
    if (hasQuick && !!tp.quick !== lastQuick) { rows.push(<h2 key={'g' + k} className={`nt-group ${tp.quick ? 'quick' : ''}`}><Icon name={tp.quick ? 'timer' : 'read'} size={16} />{t(tp.quick ? 'nt.quick' : 'nt.main')}</h2>); lastQuick = !!tp.quick }
    rows.push(<article className={`note-sec ${tp.quick ? 'is-quick' : ''}`} id={`tp-${k}`} data-k={k} key={k}>
      <h3 className={en ? '' : 'hi'}>{show(title(tp), ts)}</h3>{bi && <span className="muted small">{tp.te}</span>}
      <ul className="note-pts">{pts.map(([h, e], i) => { const main = en && e ? e : h; return <li key={i} className={en && e ? '' : 'hi'}>{show(main, ts)}{bi && e && <span className="en">{show(e, ts)}</span>}</li> })}</ul>
      {tp.trick && <div className="trick"><Icon name="magic" size={16} /><div><b>{t('trick')}</b> {show(tp.trick, ts)}</div></div>}
    </article>)
  }

  return <div className="nt">
    <div className="nt-bar">
      <SearchBox q={q} setQ={setQ} label={t('nt.search')} count={ts.length ? t('nt.found', { n: count }) : undefined} />
      <div className="nt-lang" role="group" aria-label={t('nt.lang')}>
        <button className={lang === 'hi' ? 'on' : ''} aria-pressed={lang === 'hi'} onClick={() => setQLang('hi')}>हिं</button>
        <button className={lang === 'en' ? 'on' : ''} aria-pressed={lang === 'en'} onClick={() => setQLang('en')}>EN</button>
      </div>
    </div>
    {!shown.length ? <div className="empty nt-empty"><Icon name="search" /> {t('nt.none', { q })} <button className="link" onClick={() => setQ('')}>{t('nt.clear')}</button></div> :
      <div className="nt-layout">
        {shown.length > 1 && <nav className="nt-toc" ref={toc} aria-label={t('u.topics')}>
          <span className="nt-toc-h">{t('u.topics')}</span>
          {shown.map(({ k, tp, pts }, i) => <button key={k} className={`${active === k ? 'on' : ''} ${tp.quick ? 'quick' : ''} ${hasQuick && tp.quick && !shown[i - 1]?.tp.quick ? 'first-quick' : ''}`} onClick={() => jump(k)}>
            <span className={en ? '' : 'hi'}>{title(tp)}</span>{ts.length > 0 && <em>{pts.length}</em>}
          </button>)}
        </nav>}
        <div className="notes-flow" ref={main}>{rows}</div>
      </div>}
  </div>
}

/* ---------------------------------------------------------------- all notes */
type Hit = { cid: string; ch: string; sub: string; topic: string; line: string }
let INDEX: { cid: string; ch: string; sub: string; tp: Topic }[] | null = null
const index = () => INDEX ??= SUBJECTS.flatMap(s => s.chapters.flatMap(c => c.topics.map(tp => ({ cid: `${s.id}.${c.id}`, ch: nm(c), sub: nm(s), tp }))))

export function NotesSearch({ go }: { go: (to: string) => void }) {
  const [q, setQ] = useState('')
  const lang = useQLang()
  const ts = useMemo(() => terms(q), [q])
  const res = useMemo(() => {
    if (!ts.length || q.trim().length < 2) return [] as Hit[]
    const out: Hit[] = []
    for (const x of index()) {
      const inTitle = hit(x.tp.t + ' ' + x.tp.te, ts)
      for (const [h, e] of x.tp.pts) if (inTitle || hit(h + ' ' + e, ts)) { out.push({ cid: x.cid, ch: x.ch, sub: x.sub, topic: lang === 'en' && x.tp.te ? x.tp.te : x.tp.t, line: lang === 'en' && e ? e : h }); if (inTitle) break }
    }
    return out
  }, [ts, q, lang])
  const open = (cid: string) => { try { sessionStorage.setItem(NQ, q) } catch { /* ignore */ } go('chapter:' + cid) }
  const MAX = 40
  return <section className="nt-all">
    <div className="nt-all-head"><span className="badge-ic tone-blue"><Icon name="search" size={18} /></span><div><b>{t('nt.all')}</b><span className="muted small">{t('nt.allSub')}</span></div></div>
    <SearchBox q={q} setQ={setQ} label={t('nt.search')} />
    {q.trim().length >= 2 && (res.length ? <>
      <p className="nt-count">{t('nt.found', { n: res.length })}</p>
      <ul className="nt-res">{res.slice(0, MAX).map((r, i) => <li key={i}><button onClick={() => open(r.cid)}>
        <span className="nt-res-where"><b className="hi">{r.ch}</b><span className="pill-s">{r.sub}</span></span>
        <span className="nt-res-topic hi">{show(r.topic, ts)}</span>
        <span className="nt-res-line hi">{show(r.line, ts)}</span>
      </button></li>)}</ul>
      {res.length > MAX && <p className="muted small">{t('nt.more', { n: res.length - MAX })}</p>}
    </> : <p className="muted small">{t('nt.noneAll', { q })}</p>)}
  </section>
}
