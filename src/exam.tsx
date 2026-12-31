import { useEffect, useState } from 'react'
import { subject } from './data'
const secName = (id: string) => { const x = subject(id); return x ? nm(x) : id === 'pyq' ? 'प्रश्नपत्र' : id }
import { useCloud } from './lib/cloud'
import { saveAttempt, type Quiz } from './lib/engine'
import { t, nm, useLang, useQLang, setQLang } from './lib/i18n'
import { Icon } from './components/ui'
import { LogoMark } from './components/Logo'
import { kindName } from './pages'
import { qText, oText, needsEn } from './lib/qlang'
import type { Done } from './App'

const L = 'ABCD'
type St = 'nv' | 'na' | 'an' | 'mr' | 'am'
const status = (z: Quiz, k: number): St => {
  const a = z.ans[k] >= 0, m = z.marked[k]
  if (a && m) return 'am'; if (m) return 'mr'; if (a) return 'an'; return z.visited[k] ? 'na' : 'nv'
}
const LEGEND: [St, Parameters<typeof t>[0]][] = [['an', 'cbt.an'], ['na', 'cbt.na'], ['nv', 'cbt.nv'], ['mr', 'cbt.mr'], ['am', 'cbt.am']]
const hms = (ms: number) => { const s = Math.max(0, Math.ceil(ms / 1000)); return [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60].map(x => String(x).padStart(2, '0')).join(':') }

/** Computer-based-test screen, laid out like the real CGSSB / Vyapam online exam software. */
export function ExamPage({ quiz, finish, quit }: { quiz: Quiz; finish: (d: Done) => void; quit: () => void }) {
  const { me } = useCloud()
  useLang() // re-render buttons and labels when the interface language changes
  const ql = useQLang() // question language — the switch below changes only the questions
  const [z, setZ] = useState<Quiz>(quiz)
  const [agree, setAgree] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [now, setNow] = useState(Date.now())
  const n = z.qs.length, q = z.qs[z.i]
  const sections = [...new Set(z.qs.map(x => x.s))]
  const sec = q.s
  const title = z.test ? z.test.title : kindName(z.kind, z.s, z.c, n)

  const begin = () => { const st = Date.now(); setZ({ ...z, started: true, start: st, end: st + z.mins * 60000 }) }
  const submit = () => { const secs = saveAttempt(z); finish({ quiz: z, secs }) }
  useEffect(() => { if (!z.started) return; const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id) }, [z.started])
  useEffect(() => { if (z.started && now >= z.end) submit() })

  const goTo = (k: number) => { const visited = z.visited.slice(); visited[k] = true; setZ({ ...z, i: k, visited }) }
  const pick = (j: number) => { const ans = z.ans.slice(); ans[z.i] = j; setZ({ ...z, ans }) }
  const nextIdx = () => Math.min(n - 1, z.i + 1)
  const saveNext = () => { const visited = z.visited.slice(); const k = nextIdx(); visited[k] = true; const marked = z.marked.slice(); marked[z.i] = false; setZ({ ...z, marked, visited, i: k }) }
  /** Real CBT: a marked question can be un-marked without moving on. */
  const unmark = () => { const marked = z.marked.slice(); marked[z.i] = false; setZ({ ...z, marked }) }
  const markNext = () => { const marked = z.marked.slice(); marked[z.i] = true; const visited = z.visited.slice(); const k = nextIdx(); visited[k] = true; setZ({ ...z, marked, visited, i: k }) }
  const clear = () => { const ans = z.ans.slice(); ans[z.i] = -1; setZ({ ...z, ans }) }
  useEffect(() => {
    if (!z.started || confirm) return
    const on = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,textarea,select')) return
      const k = e.key.toUpperCase()
      if (k.length === 1 && L.includes(k)) pick(L.indexOf(k))
      else if (e.key === 'ArrowRight' && z.i < n - 1) goTo(z.i + 1)
      else if (e.key === 'ArrowLeft' && z.i > 0) goTo(z.i - 1)
    }
    addEventListener('keydown', on); return () => removeEventListener('keydown', on)
  })

  const count = (s: St, only?: string) => z.qs.reduce((a, x, k) => a + ((!only || x.s === only) && status(z, k) === s ? 1 : 0), 0)
  const left = z.end - now

  const header = <header className="cbt-top">
    <div className="cbt-brand"><LogoMark size={34} /><div><b>Karan Typing &amp; Computer Institute</b><span>{title}</span></div></div>
    <div className="cbt-cand"><span className="cbt-av">{me?.full_name.trim()[0]?.toUpperCase()}</span><div><span>{t('cbt.candidate')}</span><b>{me?.full_name}</b></div></div>
    <label className="cbt-lang"><span>{t('cbt.lang')}</span>
      <select value={ql} onChange={e => setQLang(e.target.value as 'hi' | 'en')}><option value="hi">हिंदी</option><option value="en">English</option></select></label>
    {z.started && <div className={`cbt-time ${left < 5 * 60000 ? 'warn' : ''}`}><span>{t('cbt.timeLeft')}</span><b>{hms(left)}</b></div>}
  </header>

  if (!z.started) return (
    <div className="cbt">
      {header}
      <div className="cbt-instr">
        <h1>{t('cbt.instrH')}</h1>
        <div className="cbt-instr-grid">
          <div className="panel">
            <table className="tbl cbt-info"><tbody>
              <tr><th>{t('cbt.paper')}</th><td>{title}</td></tr>
              <tr><th>{t('cbt.questions')}</th><td>{n}</td></tr>
              <tr><th>{t('cbt.duration')}</th><td>{z.mins} {t('r.min')}</td></tr>
              <tr><th>{t('cbt.sections')}</th><td>{sections.map(s => secName(s)).join(', ')}</td></tr>
              <tr><th>{t('cbt.marking')}</th><td>{z.neg ? t('cbt.markingQ', { m: z.marks, n: z.neg }) : t('cbt.markingV')}</td></tr>
            </tbody></table>
            <ol className="cbt-rules">{(['cbt.i1', 'cbt.i2', 'cbt.i3', 'cbt.i4', 'cbt.i5'] as const).map(k => <li key={k}>{t(k)}</li>)}</ol>
          </div>
          <div className="panel">
            <h3>{t('cbt.legendH')}</h3>
            <ul className="cbt-legend big">{LEGEND.map(([s, k]) => <li key={s}><span className={`qb ${s}`}>{s === 'nv' ? 1 : s === 'na' ? 2 : s === 'an' ? 3 : s === 'mr' ? 4 : 5}</span>{t(k)}</li>)}</ul>
            <p className="muted small">{t('cbt.amNote')}</p>
          </div>
        </div>
        <label className="cbt-agree"><input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} /> {t('cbt.agree')}</label>
        <div className="row gap wrap"><button className="btn ghost" onClick={quit}><Icon name="back" size={13} /> {t('cbt.back')}</button>
          <button className="btn primary lg" disabled={!agree} onClick={begin}><Icon name="play" size={14} /> {t('cbt.begin')}</button></div>
      </div>
    </div>
  )

  return (
    <div className="cbt">
      {header}
      <div className="cbt-tabs" role="tablist">{sections.map(s => <button key={s} role="tab" aria-selected={s === sec} className={s === sec ? 'on' : ''} onClick={() => goTo(z.qs.findIndex(x => x.s === s))}>
        {secName(s)}<span className="cbt-tab-n">{count('an', s) + count('am', s)}/{z.qs.filter(x => x.s === s).length}</span></button>)}</div>
      <div className="cbt-body">
        <section className="cbt-q">
          <div className="cbt-qhead"><b>{t('cbt.qno', { n: z.i + 1 })}</b><span>{t('cbt.marksQ', { m: z.marks, n: z.neg ? '−' + z.neg : 0 })}</span></div>
          <div className="cbt-qtext hi">{qText(q, ql)}</div>
          {q.s === 'eng' && q.qe && ql !== 'en' && <div className="cbt-qtext-en">{q.qe}</div>}
          {ql === 'en' && needsEn(q) && <div className="cbt-noen"><Icon name="info" size={13} /> {t('cbt.noEn')}</div>}
          <div className="cbt-opts" role="radiogroup">{q.o.map((o, j) => (
            <label key={j} className={`cbt-opt ${z.ans[z.i] === j ? 'sel' : ''}`}>
              <input type="radio" name={`q${z.i}`} checked={z.ans[z.i] === j} onChange={() => pick(j)} />
              <span className="cbt-ol">{L[j]}</span><span className="hi">{oText(q, j, ql) || o}</span>
            </label>))}</div>
          <div className="cbt-actions">
            <button className="btn cbt-mark" onClick={markNext}>{t('cbt.markNext')}</button>
            {z.marked[z.i] && <button className="btn cbt-unmark" onClick={unmark}>{t('cbt.unmark')}</button>}
            <button className="btn" onClick={clear}>{t('cbt.clear')}</button>
            <span style={{ flex: 1 }} />
            <button className="btn" disabled={!z.i} onClick={() => goTo(z.i - 1)}><Icon name="back" size={12} /> {t('prev')}</button>
            <button className="btn cbt-save" onClick={saveNext}>{t('cbt.saveNext')}</button>
          </div>
        </section>
        <aside className="cbt-side">
          <ul className="cbt-legend">{LEGEND.map(([s, k]) => <li key={s}><span className={`qb ${s}`}>{count(s)}</span>{t(k)}</li>)}</ul>
          <div className="cbt-pal-h">{secName(sec)} — {t('cbt.choose')}</div>
          <div className="cbt-pal">{z.qs.map((x, k) => x.s !== sec ? null : <button key={k} className={`qb ${status(z, k)} ${k === z.i ? 'cur' : ''}`} onClick={() => goTo(k)} aria-label={`${t('cbt.qno', { n: k + 1 })}`}>{k + 1}</button>)}</div>
          <button className="btn primary cbt-submit" onClick={() => setConfirm(true)}><Icon name="submit" size={14} /> {t('q.submit')}</button>
        </aside>
      </div>

      {confirm && <div className="cbt-modal" role="dialog" aria-modal="true" aria-label={t('cbt.sumH')}>
        <div className="cbt-dialog">
          <h2>{t('cbt.sumH')}</h2>
          <div className="tbl-wrap"><table className="tbl stack"><thead><tr><th>{t('cbt.section')}</th><th>{t('cbt.questions')}</th><th>{t('cbt.an')}</th><th>{t('cbt.na')}</th><th>{t('cbt.mr')}</th><th>{t('cbt.nv')}</th></tr></thead><tbody>
            {sections.map(s => <tr key={s}><td>{secName(s)}</td><td>{z.qs.filter(x => x.s === s).length}</td><td>{count('an', s) + count('am', s)}</td><td>{count('na', s)}</td><td>{count('mr', s)}</td><td>{count('nv', s)}</td></tr>)}
          </tbody></table></div>
          <p>{t('cbt.sumQ')}</p>
          <div className="row gap wrap"><button className="btn primary" onClick={submit}>{t('cbt.yes')}</button><button className="btn" onClick={() => setConfirm(false)}>{t('cbt.no')}</button></div>
        </div>
      </div>}
    </div>
  )
}
