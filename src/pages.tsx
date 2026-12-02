import { useEffect, useState } from 'react'
import { SUBJECTS, subject, chapter, MOCK_MIX } from './data'
import { PATTERNS } from './data/patterns'
import type { Q, Topic } from './data/types'
import { useCloud, getCloud, updateProgress, attemptsFor, pyqList, pyqGet, pyqPdfUrl, pyqAsTest, type Progress, type SeriesTest, type AttemptRow, type Pyq } from './lib/cloud'
import { accOf, allQuestions, dayKey, dueMistakes, record, seenPct, streak, marksOf, testWindow, testSize, patternTest, type Kind, type Quiz } from './lib/engine'
import { Icon, PageHead, Section } from './components/ui'
import { t, nm, getLang } from './lib/i18n'
import { scene } from './components/scene'
import type { Done } from './App'

export type Nav = (route: string, force?: boolean) => void
export type Start = (k: Kind, o?: { s?: string; c?: string; n?: number; test?: SeriesTest; qs?: Q[] }) => void
const L = 'ABCD'
const pctOf = (a: number, b: number) => b ? Math.round(a * 100 / b) : 0
const fmtD = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
const DEFAULT_EXAM = { date: '2027-01-10', name: { hi: 'CGSSB संयुक्त भर्ती परीक्षा — सहायक ग्रेड-3, DEO, स्टेनो', en: 'CGSSB combined recruitment exam — Assistant Grade-3, DEO, Steno' } }

function Bar({ name, pct }: { name: string; pct: number | null }) {
  return <div className="hbar"><span>{name}</span><div className={`progress-line ${pct == null ? '' : pct < 50 ? 'low' : pct < 75 ? 'mid' : ''}`}><div style={{ width: `${pct ?? 0}%` }} /></div><span className="n">{pct == null ? '—' : pct + '%'}</span></div>
}
const subjAcc = (p: Progress, sid: string) => accOf(p, id => id.startsWith(sid + '.'))
const getCloud_title = (id?: string) => (getCloud().content.tests ?? []).find(x => x.id === id)?.title ?? t('ser.h')
/** Name of a test/practice in the interface language. */
export function kindName(kind: string, sid?: string, cid?: string, n?: number) {
  if (kind === 'mock') return t('k.mock', { n: n ?? 0 })
  if (kind === 'daily') return t('k.daily')
  if (kind === 'revise') return t('k.revise')
  if (kind === 'series') return getCloud_title(sid)
  if (kind === 'subject-test') { const s = subject(sid ?? ''); return `${t('k.subject-test')} · ${s ? nm(s) : ''}` }
  const c = chapter(cid ?? ''); return `${t(kind === 'practice' ? 'k.practice' : 'k.chapter-test')} · ${c ? nm(c.c) : ''}`
}


// ================================================================ HOME
export function Home({ go, start }: { go: Nav; start: Start }) {
  const { me, prog: p, content } = useCloud()
  const hour = new Date().getHours()
  const greet = hour < 12 ? t('g.morning') : hour < 17 ? t('g.day') : t('g.evening')
  const exam = { date: content.examDate || DEFAULT_EXAM.date, name: content.examName || nm(DEFAULT_EXAM.name) }
  const daysLeft = Math.ceil((new Date(exam.date + 'T00:00').getTime() - new Date(dayKey() + 'T00:00').getTime()) / 864e5)
  const all = accOf(p, () => true)
  const due = dueMistakes(p).length
  const todayDone = p.daily[dayKey()]
  const answeredToday = Object.values(p.att).filter(a => a.last === dayKey()).length
  const R = 46, C = 2 * Math.PI * R, ring = Math.min(100, pctOf(answeredToday, 20))
  const next = SUBJECTS.flatMap(s => s.chapters.map(c => ({ s, c, id: `${s.id}.${c.id}` }))).find(x => !p.chaptersRead[x.id]) ?? null
  const st = streak(p)
  return (
    <div className="page">
      {content.notice?.trim() && <div className="notice"><span className="badge-ic tone-orange"><Icon name="notice" /></span><div><b>{t('notice')}</b><p>{content.notice}</p></div></div>}
      <div className="hero">
        <div className="hero-text">
          <span className="hero-kicker"><Icon name={hour < 17 ? 'sun' : 'moon'} size={13} />{greet}, {me?.full_name}</span>
          <h1>{daysLeft > 0 ? t('home.days', { n: daysLeft }) : t('home.nodays')}</h1>
          <p>{exam.name} · {new Date(exam.date + 'T00:00').toLocaleDateString(getLang() === 'en' ? 'en-IN' : 'hi-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          <div className="hero-actions">
            <button className="btn primary lg" onClick={() => start('daily')}><Icon name="play" size={15} /> {t('daily20')} {todayDone != null && '✓'}</button>
            <button className="btn light lg" onClick={() => start('mock')}><Icon name="tests" size={15} /> {t('fullMock')}</button>
            {due > 0 && <button className="btn light lg" onClick={() => start('revise')}><Icon name="repeat" size={15} /> {t('reviseN', { n: due })}</button>}
          </div>
        </div>
        <div className="ring" aria-label={`${ring}% of today's 20 questions`}>
          <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r={R} className="ring-bg" /><circle cx="60" cy="60" r={R} className="ring-fg" strokeDasharray={C} strokeDashoffset={C * (1 - ring / 100)} /></svg>
          <div className="ring-label"><b>{answeredToday}</b><span>{t('ring')}</span></div>
        </div>
      </div>

      {next && <div className="continue-card">
        <div className="cc-left"><span className={`badge-ic tone-${next.s.tone}`} style={{ width: 52, height: 52, borderRadius: 16 }}><Icon name={next.s.icon} size={22} /></span>
          <div><span className="muted small">{nm(next.s)} · {t('nextCh')}</span><b>{nm(next.c)}</b><span className="muted small">{next.c.story ? t('flow.story') : t('flow.notes')}</span></div></div>
        <button className="btn primary" onClick={() => go('chapter:' + next.id)}>{t('startReading')} <Icon name="next" size={14} /></button>
      </div>}

      <div className="kpi-row">
        <div className="kpi kpi-blue"><div className="kpi-top"><span className="kpi-label">{t('k.acc')}</span><span className="kpi-ic"><Icon name="target" size={15} /></span></div>
          <div className="kpi-val">{all.pct == null ? '—' : all.pct + '%'}</div><div className="kpi-sub">{t('k.answered', { n: all.n })}</div></div>
        <div className="kpi kpi-violet"><div className="kpi-top"><span className="kpi-label">{t('k.seen')}</span><span className="kpi-ic"><Icon name="tests" size={15} /></span></div>
          <div className="kpi-val">{Object.keys(p.att).length}<small> / {allQuestions().length}</small></div>
          <div className="kpi-bar"><div style={{ width: `${pctOf(Object.keys(p.att).length, allQuestions().length)}%` }} /></div><div className="kpi-sub">{t('k.bank')}</div></div>
        <div className="kpi kpi-red"><div className="kpi-top"><span className="kpi-label">{t('k.mis')}</span><span className="kpi-ic"><Icon name="mistakes" size={15} /></span></div>
          <div className="kpi-val">{due}<small> {t('k.today')}</small></div><div className="kpi-sub">{t('k.toLearn', { n: Object.keys(p.mis).length })}</div></div>
        <div className="kpi kpi-orange"><div className="kpi-top"><span className="kpi-label">{t('k.streak')}</span><span className="kpi-ic"><Icon name="flame" size={15} /></span></div>
          <div className="kpi-val">{st}<small> {t('k.days')}</small></div>
          <div className="kpi-dots">{Array.from({ length: 7 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() - (6 - k)); const key = dayKey(d); const on = p.daily[key] != null || p.results.some(r => r.date.startsWith(key)); return <i key={k} className={on ? 'on' : ''} /> })}</div>
          <div className="kpi-sub">{t('k.last7')}</div></div>
      </div>

      <Section title={t('subjects')} icon="subjects" right={<button className="btn sm" onClick={() => go('subjects')}>{t('allSubjects')} <Icon name="next" size={12} /></button>}>
        <div className="tiles2">{SUBJECTS.map(s => { const a = subjAcc(p, s.id); return (
          <button key={s.id} className={`tile2 t-${s.tone === 'pink' ? 'red' : s.tone}`} onClick={() => go('subject:' + s.id)}>
            <span className={`tile2-ic tone-${s.tone}`}><Icon name={s.icon} size={22} /></span>
            <span className="tile2-body"><b className="hi">{nm(s)}</b><span>{t('chN', { n: s.chapters.length })} · {a.pct == null ? t('notStarted') : t('accN', { n: a.pct })}</span></span>
            <span className="tile2-go"><Icon name="next" size={12} /></span></button>) })}</div>
      </Section>
    </div>
  )
}

// ================================================================ SUBJECTS
export function SubjectsPage({ go }: { go: Nav }) {
  const { prog: p } = useCloud()
  return (
    <div className="page">
      <PageHead title={t('nav.subjects')} sub={t('subj.sub')} icon="subjects" />
      <div className="subj-grid">{SUBJECTS.map(s => { const a = subjAcc(p, s.id); const n = allQuestions().filter(q => q.s === s.id).length; return (
        <button key={s.id} className="ch-card" onClick={() => go('subject:' + s.id)}>
          <span className={`badge-ic tone-${s.tone}`} style={{ width: 52, height: 52, borderRadius: 16 }}><Icon name={s.icon} size={22} /></span>
          <span style={{ flex: 1 }}><b className="hi">{nm(s)}</b><span className="muted">{t('chN', { n: s.chapters.length })} · {t('qN', { n })}</span>
            <div className="progress-line"><div style={{ width: `${a.pct ?? 0}%` }} /></div></span>
        </button>) })}</div>
    </div>
  )
}

export function SubjectPage({ id, go, start }: { id: string; go: Nav; start: Start }) {
  const { prog: p } = useCloud()
  const s = subject(id)
  if (!s) return <div className="empty">{t('notFound')} <button className="link" onClick={() => go('subjects')}>{t('allSubjects')}</button></div>
  const a = subjAcc(p, s.id)
  const n = allQuestions().filter(q => q.s === s.id).length
  return (
    <div className="page">
      <div><button className="btn sm ghost" onClick={() => go('subjects')}><Icon name="back" size={12} /> {t('allSubjects')}</button></div>
      <PageHead title={nm(s)} sub={`${t('chN', { n: s.chapters.length })} · ${t('qN', { n })}${a.pct != null ? ` · ${t('yourAcc', { n: a.pct })}` : ''}`} icon={s.icon} tone={s.tone}>
        <button className="btn primary" onClick={() => start('subject-test', { s: s.id, n: 25 })}><Icon name="tests" size={14} /> {t('subjTest')}</button>
      </PageHead>
      <div className="ch-list">{s.chapters.map((c, i) => { const cid = `${s.id}.${c.id}`; const seen = seenPct(p, cid); const read = !!p.chaptersRead[cid]; return (
        <button key={c.id} className={`ch-card ${read && seen === 100 ? 'done' : ''}`} onClick={() => go('chapter:' + cid)}>
          <span className="ch-no">{read && seen === 100 ? <Icon name="check" size={16} /> : i + 1}</span>
          <span style={{ flex: 1 }}><b className="hi">{nm(c)}</b><span className="muted">{t('qN', { n: c.q.length })}{c.story ? ' · ' + t('hasStory') : ''}{read ? ' · ' + t('read') : ''}</span>
            <div className="progress-line"><div style={{ width: `${seen}%` }} /></div></span>
        </button>) })}</div>
    </div>
  )
}

// ================================================================ CHAPTER
export function ChapterPage({ id, go, start }: { id: string; go: Nav; start: Start }) {
  const { prog: p, content } = useCloud()
  const found = chapter(id)
  const [tab, setTab] = useState<'story' | 'notes' | 'practice'>(() => found?.c.story ? 'story' : 'notes')
  const [panel, setPanel] = useState(0)
  useEffect(() => { try { speechSynthesis.cancel() } catch { /* ignore */ } }, [panel, tab])
  if (!found) return <div className="empty">{t('notFound')} <button className="link" onClick={() => go('subjects')}>{t('allSubjects')}</button></div>
  const { s, c } = found
  const extra: Topic[] = (content.notes ?? []).filter(n => n.c === id).map(n => ({ t: n.t, te: t('addedByKaran'), pts: n.pts.map(x => [x, ''] as [string, string]) }))
  const topics = c.topics.concat(extra)
  const n = allQuestions().filter(q => q.c === id).length
  const a = accOf(p, qid => qid.startsWith(id + '.'))
  const idx = s.chapters.findIndex(x => x.id === c.id), nextC = s.chapters[idx + 1]
  const markRead = () => { if (!p.chaptersRead[id]) updateProgress(pp => ({ ...pp, chaptersRead: { ...pp.chaptersRead, [id]: dayKey() } })) }
  const tabs = ([['story', t('tab.story'), 'story'], ['notes', t('tab.notes'), 'read'], ['practice', t('tab.practice'), 'tests']] as const).filter(t => t[0] !== 'story' || c.story)
  const ps = c.story?.panels ?? [], pn = ps[Math.min(panel, ps.length - 1)]
  const bi = s.id === 'eng' /* General English is taught in both languages; all other material is Hindi only */
  const speak = () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(pn.t); u.lang = 'hi-IN'; u.rate = .95; speechSynthesis.speak(u) } catch { alert(t('noVoice')) } }
  return (
    <div className="page">
      <div><button className="btn sm ghost" onClick={() => go('subject:' + s.id)}><Icon name="back" size={12} /> {nm(s)}</button></div>
      <PageHead title={nm(c)} sub={`${t('qN', { n })}${a.pct != null ? ` · ${t('yourAcc', { n: a.pct })}` : ''}`} icon={s.icon} tone={s.tone} />
      <div className="seg" role="tablist" style={{ alignSelf: 'flex-start' }}>{tabs.map(([k, l, ic]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => { setTab(k); setPanel(0); if (k === 'practice') markRead() }}><Icon name={ic} size={14} />{l}</button>)}</div>

      {tab === 'story' && pn && <div className="two-col">
        <div className="story">
          <div className="stage panel-in" key={panel} dangerouslySetInnerHTML={{ __html: scene(pn.sc, pn.a, pn.b) }} />
          <div className="cap panel-in hi" key={'c' + panel}>{pn.t}</div>
          <div className="dots">{ps.map((_, i) => <i key={i} className={i === panel ? 'on' : ''} />)}</div>
          <div className="sctrl">
            <button className="btn" disabled={!panel} onClick={() => setPanel(panel - 1)}><Icon name="back" size={13} /> {t('prev')}</button>
            {panel < ps.length - 1 ? <button className="btn primary" onClick={() => setPanel(panel + 1)}>{t('next')} <Icon name="next" size={13} /></button>
              : <button className="btn primary" onClick={() => setTab('notes')}>{t('readNotes')} <Icon name="next" size={13} /></button>}
            <button className="btn ghost" onClick={speak}><Icon name="sound" size={14} /> {t('listen')}</button>
          </div>
        </div>
        <div className="notes-card"><h3>{c.story!.title}</h3><p className="muted small">{t('story.tip')}</p>
          <ul className="pts">{topics.map(tp => <li key={tp.t} className="hi">{tp.t}</li>)}</ul></div>
      </div>}

      {tab === 'notes' && <>
        {topics.map(tp => <div className="notes-card" key={tp.t}>
          <h3 className="hi">{tp.t}</h3>{bi && <span className="muted small">{tp.te}</span>}
          <ul className="pts">{tp.pts.map(([h, e], i) => <li key={i} className="hi">{h}{bi && e && <span className="en">{e}</span>}</li>)}</ul>
          {tp.trick && <div className="trick"><Icon name="magic" size={16} /><div><b>{t('trick')}</b> {tp.trick}</div></div>}
        </div>)}
        <div className="row gap wrap"><button className="btn primary lg" onClick={() => { markRead(); setTab('practice') }}><Icon name="ok" size={15} /> {t('doneReading')}</button></div>
      </>}

      {tab === 'practice' && <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div className="toggle-row" onClick={() => start('practice', { c: id })}><span className="badge-ic tone-green"><Icon name="practice" /></span><span className="tr-text"><b>{t('p.practice')}</b><span>{t('p.practice.d')}</span></span><Icon name="next" size={14} /></div>
        <div className="toggle-row" onClick={() => start('chapter-test', { c: id })}><span className="badge-ic tone-blue"><Icon name="timer" /></span><span className="tr-text"><b>{t('p.test')}</b><span>{t('p.test.d', { n })}</span></span><Icon name="next" size={14} /></div>
        {nextC && <div className="toggle-row" onClick={() => go(`chapter:${s.id}.${nextC.id}`)}><span className="badge-ic tone-violet"><Icon name="lessons" /></span><span className="tr-text"><b>{t('p.nextCh', { n: nm(nextC) })}</b></span><Icon name="next" size={14} /></div>}
      </div>}
    </div>
  )
}


// ================================================================ TEST SERIES (made by admin)
const fmtDT = (d?: string) => d ? new Date(d).toLocaleString(getLang() === 'en' ? 'en-IN' : 'hi-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : ''
function SeriesList({ start }: { start: Start }) {
  const { content, prog: p, me } = useCloud()
  const [rank, setRank] = useState<SeriesTest | null>(null)
  const tests = (content.tests ?? []).filter(T => T.published || me?.role === 'admin').slice().reverse()
  return <Section title={t('ser.h')} icon="trophy" sub={t('ser.sub')}>
    {!tests.length ? <div className="empty"><Icon name="info" /> {t('ser.none')}</div> :
      <div className="ser-list">{tests.map(T => {
        const w = testWindow(T), mine = p.results.filter(r => r.testId === T.id), used = mine.length
        const best = mine.length ? Math.max(...mine.map(r => r.marks ?? 0)) : null
        const left = !T.attempts || used < T.attempts
        const avail = testSize(T)
        return <div key={T.id} className={`ser-card ${w}`}>
          <div className="ser-main"><b className="hi">{T.title}{!T.published && <span className="tag">draft</span>}</b>
            {T.note && <span className="muted small hi">{T.note}</span>}
            <div className="ser-meta"><span><Icon name="tests" size={12} /> {t('ser.q', { n: avail })}</span><span><Icon name="clock" size={12} /> {t('ser.min', { n: T.mins })}</span>
              <span className={T.negOn ? 'neg' : ''}><Icon name="target" size={12} /> {T.negOn ? t('ser.neg', { n: T.neg }) : t('ser.noneg')}</span>
              {w === 'upcoming' && <span><Icon name="today" size={12} /> {t('ser.upcoming', { d: fmtDT(T.start) })}</span>}
              {w === 'live' && T.end && <span><Icon name="hourglass" size={12} /> {t('ser.until', { d: fmtDT(T.end) })}</span>}
              {w === 'ended' && <span className="neg">{t('ser.ended')}</span>}
              {T.attempts > 0 && <span>{t('ser.done', { n: used, m: T.attempts })}</span>}{best != null && <span className="ok-txt">{t('ser.best', { n: best })}</span>}</div></div>
          <div className="ser-acts"><button className="btn" onClick={() => setRank(T)}><Icon name="medal" size={13} /> {t('ser.rank')}</button>
            <button className="btn primary" disabled={w !== 'live' || !left || !avail} onClick={() => start('series', { test: T })}><Icon name="play" size={13} /> {left ? t('ser.start') : t('ser.limit')}</button></div>
        </div> })}</div>}
    {rank && <RankList test={rank} close={() => setRank(null)} />}
  </Section>
}
export function RankList({ test, close }: { test: SeriesTest; close: () => void }) {
  const { me } = useCloud()
  const [rows, setRows] = useState<AttemptRow[] | null>(null), [err, setErr] = useState('')
  useEffect(() => { attemptsFor(test.id).then(setRows).catch(e => setErr(e.message)) }, [test.id])
  // best attempt per student
  const best = rows ? Object.values(rows.reduce<Record<string, AttemptRow>>((m, r) => { const b = m[r.user_id]; if (!b || r.marks > b.marks || (r.marks === b.marks && r.secs < b.secs)) m[r.user_id] = r; return m }, {})).sort((a, b) => b.marks - a.marks || a.secs - b.secs) : []
  return <div className="cbt-modal" role="dialog" aria-modal="true" onClick={e => { if (e.target === e.currentTarget) close() }}><div className="cbt-dialog">
    <h2>{t('rank.h')} — <span className="hi">{test.title}</span></h2>
    {err ? <p className="bad-txt">{err}</p> : !rows ? <p className="muted">{t('loading')}</p> : !best.length ? <p className="muted">{t('rank.empty')}</p> :
      <div className="tbl-wrap"><table className="tbl"><thead><tr><th>#</th><th>{t('rank.name')}</th><th>{t('rank.marks')}</th><th>✓ / ✗</th><th>{t('rank.time')}</th></tr></thead><tbody>
        {best.map((r, i) => <tr key={r.user_id} className={r.user_id === me?.id ? 'me-row' : ''}><td>{i + 1}</td><td>{r.name}</td><td><b>{+r.marks}</b> / {+r.max_marks}</td><td>{r.correct} / {r.wrong}</td><td>{Math.floor(r.secs / 60)}:{String(r.secs % 60).padStart(2, '0')}</td></tr>)}
      </tbody></table></div>}
    <div><button className="btn" onClick={close}>{t('close')}</button></div>
  </div></div>
}

// ================================================================ TESTS
export function TestsPage({ start }: { start: Start }) {
  const { prog: p } = useCloud()
  const due = dueMistakes(p).length
  const total = allQuestions().length
  return (
    <div className="page">
      <PageHead title={t('tests.h')} sub={t('tests.sub')} icon="tests" />
      <SeriesList start={start} />
      <PatternList start={start} />
      <div className="tiles2">
        <button className="tile2 t-blue" onClick={() => start('mock', { n: 100 })}><span className="tile2-ic tone-grad"><Icon name="tests" size={22} /></span><span className="tile2-body"><b>{t('mock100')}</b><span>{t('mock100.d')}</span></span><span className="tile2-go"><Icon name="next" size={12} /></span></button>
        <button className="tile2 t-teal" onClick={() => start('mock', { n: 50 })}><span className="tile2-ic tone-teal"><Icon name="hourglass" size={22} /></span><span className="tile2-body"><b>{t('mock50')}</b><span>{t('mock50.d')}</span></span><span className="tile2-go"><Icon name="next" size={12} /></span></button>
        <button className="tile2 t-green" onClick={() => start('daily')}><span className="tile2-ic tone-green"><Icon name="today" size={22} /></span><span className="tile2-body"><b>{t('daily20')}</b><span>{t('daily.d')}</span></span><span className="tile2-go"><Icon name="next" size={12} /></span></button>
        <button className="tile2 t-red" onClick={() => start('revise')} disabled={!due}><span className="tile2-ic tone-red"><Icon name="repeat" size={22} /></span><span className="tile2-body"><b>{t('revise')}</b><span>{due ? t('revise.due', { n: due }) : t('revise.none')}</span></span><span className="tile2-go"><Icon name="next" size={12} /></span></button>
      </div>
      <Section title={t('subjTests')} icon="subjects" sub={t('subjTests.d')}>
        <div className="ch-list">{SUBJECTS.map(s => { const a = subjAcc(p, s.id); return (
          <button key={s.id} className="ch-card" onClick={() => start('subject-test', { s: s.id, n: 25 })}>
            <span className={`badge-ic tone-${s.tone}`}><Icon name={s.icon} size={18} /></span>
            <span style={{ flex: 1 }}><b className="hi">{nm(s)}</b><span className="muted">{t('subjTest')}{a.pct != null ? ` · ${t('accN', { n: a.pct })}` : ''}</span></span><Icon name="play" size={13} />
          </button>) })}</div>
      </Section>
      <Section title={t('style.h')} icon="info">
        <div className="two-col">
          <div className="panel"><ul className="pts">{(['style.1', 'style.2', 'style.3', 'style.4'] as const).map(k => <li key={k}>{t(k)}</li>)}</ul></div>
          <div className="panel"><h3 style={{ margin: 0 }}>{t('mix.h')}</h3>
            {Object.entries(MOCK_MIX).map(([k, v]) => <Bar key={k} name={subject(k) ? nm(subject(k)!) : k} pct={v} />)}
            <p className="muted small">{t('bank', { n: total })}</p></div>
        </div>
      </Section>
    </div>
  )
}

// ================================================================ QUIZ RUNNER
const mmss = (ms: number) => { const s = Math.max(0, Math.ceil(ms / 1000)); const h = Math.floor(s / 3600); const m = Math.floor(s % 3600 / 60); return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') }
export function QuizPage({ quiz, finish }: { quiz: Quiz; finish: (d: Done) => void }) {
  const [z, setZ] = useState<Quiz>(quiz)
  const [now, setNow] = useState(Date.now())
  const exam = z.mode === 'exam', q = z.qs[z.i], n = z.qs.length, ch = z.ans[z.i]
  const submit = (force = false) => {
    if (exam && !force && !z.armed && z.ans.some(a => a < 0)) { setZ({ ...z, armed: true }); return }
    if (exam) record(z.qs.map((qq, k) => ({ q: qq, ok: z.ans[k] === qq.a, skip: z.ans[k] < 0 })).filter(x => !x.skip))
    const score = z.qs.reduce((s, qq, k) => s + (z.ans[k] === qq.a ? 1 : 0), 0)
    const answered = z.ans.filter(a => a >= 0).length
    const secs = Math.round((Date.now() - z.start) / 1000)
    if (answered) updateProgress(p => ({ ...p,
      results: [...p.results, { kind: z.kind, s: z.s, c: z.c, score, total: exam ? n : answered, date: new Date().toISOString(), secs }].slice(-300),
      daily: z.kind === 'daily' ? { ...p.daily, [dayKey()]: score } : p.daily }))
    finish({ quiz: z, secs })
  }
  useEffect(() => { if (!exam) return; const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [exam])
  useEffect(() => { if (exam && now >= z.end) submit(true) })
  const pick = (j: number) => {
    if (!exam) { if (z.shown) return; record([{ q, ok: j === q.a }]); const ans = z.ans.slice(); ans[z.i] = j; setZ({ ...z, ans, shown: true }); return }
    const ans = z.ans.slice(); ans[z.i] = j; setZ({ ...z, ans, armed: false })
  }
  const move = (d: number) => setZ({ ...z, i: Math.max(0, Math.min(n - 1, z.i + d)), shown: false })
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,textarea,select')) return
      const k = e.key.toUpperCase()
      if (k.length === 1 && L.includes(k)) pick(L.indexOf(k))
      else if (e.key === 'ArrowRight' && (exam || z.shown) && z.i < n - 1) move(1)
      else if (e.key === 'ArrowLeft' && exam && z.i > 0) move(-1)
    }
    addEventListener('keydown', on); return () => removeEventListener('keydown', on)
  })
  const cls = (j: number) => !exam && z.shown ? (j === q.a ? 'right' : j === ch ? 'wrong' : '') : (ch === j ? 'sel' : '')
  const left = z.end - now
  const correct = z.qs.filter((qq, k) => z.ans[k] === qq.a).length
  return (
    <div className="page">
      <div className="runner-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', background: 'var(--panel)', border: '1px solid var(--line)' }}>
        <div className="rb-title"><span className="badge-ic tone-blue"><Icon name="tests" /></span><div><b className="hi">{kindName(z.kind, z.s, z.c, n)}</b><span className="muted">{t('q.answered', { a: z.ans.filter(a => a >= 0).length, n })}{!exam && ` · ${t('q.correct', { n: correct })}`}</span></div></div>
        {exam && <span className={`timer ${left < 60000 ? 'warn' : ''}`}><Icon name="clock" size={16} />{mmss(left)}</span>}
      </div>
      <div className="qcard">
        <div className="qhead"><span>{t('q.no', { i: z.i + 1, n })}</span><span className="muted small">{subject(q.s) ? nm(subject(q.s)!) : ''}</span></div>
        <div className="qbody">
          <p className="qtext hi">{q.q}</p>{q.s === 'eng' && q.qe ? <p className="qtext-en">{q.qe}</p> : <div style={{ height: 14 }} />}
          {q.o.map((o, j) => <button key={j} className={`opt ${cls(j)}`} onClick={() => pick(j)} disabled={!exam && z.shown} aria-pressed={ch === j}><span className="bub">{L[j]}</span><span className="hi">{o}</span></button>)}
          {!exam && z.shown && <div className="explain"><b className={ch === q.a ? 'ok-txt' : 'bad-txt2'}>{ch === q.a ? t('q.right') : t('q.wrongAns', { a: `${L[q.a]}. ${q.o[q.a]}` })}</b><div className="hi">{q.x}</div></div>}
        </div>
        <div className="qacts">
          {exam ? <>
            <button className="btn" disabled={!z.i} onClick={() => move(-1)}><Icon name="back" size={13} /> {t('prev')}</button>
            <button className="btn" disabled={z.i >= n - 1} onClick={() => move(1)}>{t('next')} <Icon name="next" size={13} /></button>
            <button className="btn ghost" onClick={() => { const ans = z.ans.slice(); ans[z.i] = -1; setZ({ ...z, ans }) }}><Icon name="eraser" size={13} /> {t('q.clear')}</button>
            <button className="btn primary" onClick={() => submit()}><Icon name="submit" size={14} /> {z.armed ? t('q.submitLeft', { n: z.ans.filter(a => a < 0).length }) : t('q.submit')}</button>
          </> : <>
            {z.shown ? (z.i < n - 1 ? <button className="btn primary" onClick={() => move(1)}>{t('q.nextQ')} <Icon name="next" size={13} /></button> : <button className="btn primary" onClick={() => submit(true)}>{t('q.result')} <Icon name="finish" size={13} /></button>)
              : <span className="muted">{t('q.hint')}</span>}
            <button className="btn ghost" onClick={() => submit(true)}><Icon name="finish" size={13} /> {t('q.stop')}</button>
          </>}
        </div>
        {exam && <div className="palette" aria-label={t('q.palette')}>{z.qs.map((_, k) => <button key={k} className={`${z.ans[k] >= 0 ? 'fill' : ''} ${k === z.i ? 'cur' : ''}`} onClick={() => setZ({ ...z, i: k })} aria-label={`${k + 1}`}>{k + 1}</button>)}</div>}
      </div>
    </div>
  )
}

// ================================================================ RESULT
export function ResultPage({ done, go, start }: { done: Done; go: Nav; start: Start }) {
  const z = done.quiz, exam = z.mode === 'exam'
  const mk = marksOf(z), showMarks = !!z.neg || z.marks !== 1 || z.kind === 'series'
  const showAns = !z.test || z.test.showAns
  const { me } = useCloud()
  const [rank, setRank] = useState<{ r: number; n: number } | null>(null)
  useEffect(() => { if (!z.test) return; const id = setTimeout(() => attemptsFor(z.test!.id).then(rows => {
    const best: Record<string, number> = {}; for (const r of rows) best[r.user_id] = Math.max(best[r.user_id] ?? -1e9, +r.marks)
    const vals = Object.values(best).sort((a, b) => b - a); const mine = best[me?.id ?? ''] ?? mk.marks
    setRank({ r: vals.indexOf(mine) + 1 || vals.length + 1, n: Math.max(vals.length, 1) }) }).catch(() => {}), 1500); return () => clearTimeout(id) }, [z.test, me?.id, mk.marks])
  const list = z.qs.map((q, k) => ({ q, a: z.ans[k] })).filter(x => exam || x.a >= 0)
  const score = list.filter(x => x.a === x.q.a).length, tot = list.length, pct = pctOf(score, tot)
  const wrong = list.filter(x => x.a >= 0 && x.a !== x.q.a).length, skipped = list.filter(x => x.a < 0).length
  const bySubj: Record<string, { c: number; t: number }> = {}
  for (const x of list) { const b = bySubj[x.q.s] ?? (bySubj[x.q.s] = { c: 0, t: 0 }); b.t++; if (x.a === x.q.a) b.c++ }
  const R = 64, C = 2 * Math.PI * R
  return (
    <div className="page">
      <div className={`result-hero ${pct >= 60 ? 'pass' : ''}`}>
        <div className="score-ring"><svg viewBox="0 0 150 150"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--g1)" /><stop offset="1" stopColor="var(--g2)" /></linearGradient></defs>
          <circle cx="75" cy="75" r={R} className="bg" /><circle cx="75" cy="75" r={R} className="fg" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} /></svg>
          <div className="lbl"><b>{showMarks ? mk.marks : pct + '%'}</b><span>{showMarks ? `${t('r.marks')} / ${mk.max}` : `${score} / ${tot}`}</span></div></div>
        <div className="rh-text"><h2 className="hi">{pct >= 80 ? t('r.great') : pct >= 60 ? t('r.good') : pct >= 40 ? t('r.ok') : t('r.low')}</h2>
          <p className="hi">{z.test ? z.test.title : kindName(z.kind, z.s, z.c, z.qs.length)}. {t('r.p')}</p>
          {rank && <p className="rank-line"><Icon name="medal" size={14} /> {t('r.rank', { r: rank.r, n: rank.n })}</p>}
          <div className="rh-chips"><span className="stat-pill"><Icon name="ok" size={12} /><b>{score}</b> {t('r.right')}</span><span className="stat-pill"><Icon name="bad" size={12} /><b>{wrong}</b> {t('r.wrong')}</span>
            {exam && <span className="stat-pill"><Icon name="info" size={12} /><b>{skipped}</b> {t('r.skip')}</span>}<span className="stat-pill"><Icon name="clock" size={12} /><b>{Math.floor(done.secs / 60)}:{String(done.secs % 60).padStart(2, '0')}</b> {t('r.min')}</span></div>
          <div className="row gap wrap" style={{ marginTop: 14 }}>
            {z.kind !== 'series' && <button className="btn primary" onClick={() => start(z.kind, { s: z.s, c: z.c, n: z.kind === 'mock' ? z.qs.length : undefined })}><Icon name="retry" size={13} /> {t('r.again')}</button>}
            {z.c && <button className="btn" onClick={() => go('chapter:' + z.c)}><Icon name="read" size={13} /> {t('readNotes')}</button>}
            <button className="btn ghost" onClick={() => go('home')}><Icon name="home" size={13} /> {t('nav.home')}</button></div></div>
      </div>
      {Object.keys(bySubj).length > 1 && <div className="panel"><h3 style={{ margin: 0 }}>{t('r.bySubj')}</h3>{Object.entries(bySubj).map(([k, v]) => <Bar key={k} name={`${subject(k) ? nm(subject(k)!) : k} (${v.c}/${v.t})`} pct={pctOf(v.c, v.t)} />)}</div>}
      <Section title={t('r.review')} icon="list">
        {showAns ? <div className="qcard">{list.map(({ q, a }, k) => <ReviewRow key={k} n={k + 1} q={q} a={a} />)}</div> : <div className="empty"><Icon name="lock" /> {t('r.hidden')}</div>}
      </Section>
    </div>
  )
}
function ReviewRow({ n, q, a }: { n: number; q: Q; a: number }) {
  return <div className="review"><div className="hi"><b>{n}.</b> {q.q}</div>
    <div className={a === q.a ? 'ok-txt' : 'bad-txt2'}>{a === q.a ? t('rv.right') : a < 0 ? t('rv.skip') : t('rv.yours', { a: `${L[a]}. ${q.o[a]}` })}</div>
    {a !== q.a && <div className="ok-txt">{t('rv.correct', { a: `${L[q.a]}. ${q.o[q.a]}` })}</div>}
    <div className="muted small hi">{q.x}</div></div>
}

// ================================================================ MISTAKES
export function MistakesPage({ start }: { start: Start }) {
  const { prog: p } = useCloud()
  const all = new Map(allQuestions().map(q => [q.id, q]))
  const items = Object.entries(p.mis).map(([id, m]) => ({ q: all.get(id), m })).filter(x => x.q).sort((a, b) => a.m.due.localeCompare(b.m.due))
  const due = dueMistakes(p).length
  return (
    <div className="page">
      <PageHead title={t('nav.mistakes')} sub={t('mis.sub')} icon="mistakes" tone="red">
        <button className="btn primary" disabled={!due} onClick={() => start('revise')}><Icon name="repeat" size={14} /> {t('mis.btn', { n: due })}</button>
      </PageHead>
      {!items.length ? <div className="empty"><Icon name="ok" /> {t('mis.empty')}</div> :
        <div className="tbl-wrap"><table className="tbl stack"><thead><tr><th>{t('col.q')}</th><th>{t('col.subj')}</th><th>{t('col.ans')}</th><th>{t('col.next')}</th></tr></thead><tbody>
          {items.map(({ q, m }) => <tr key={q!.id}><td className="hi">{q!.q}</td><td>{subject(q!.s) ? nm(subject(q!.s)!) : ''}</td><td className="hi">{q!.o[q!.a]}</td><td>{m.due <= dayKey() ? <span className="tag bad">{t('k.today')}</span> : fmtD(m.due)}</td></tr>)}
        </tbody></table></div>}
    </div>
  )
}

// ================================================================ PROGRESS
export function ProgressPage() {
  const { prog: p } = useCloud()
  const tests = p.results.filter(r => r.kind !== 'practice').slice().reverse()
  const name = (r: Progress['results'][number]) => kindName(r.kind, r.kind === 'series' ? r.testId : r.s, r.c, r.total)
  return (
    <div className="page">
      <PageHead title={t('nav.progress')} sub={t('prog.sub')} icon="progress" tone="green" />
      <div className="two-col">
        <div className="panel"><h3 style={{ margin: 0 }}>{t('prog.acc')}</h3>
          {SUBJECTS.map(s => <Bar key={s.id} name={nm(s)} pct={subjAcc(p, s.id).pct} />)}
          <h3 style={{ margin: '14px 0 0' }}>{t('prog.weak')}</h3>
          {(() => { const weak = SUBJECTS.flatMap(s => s.chapters.map(c => ({ n: nm(c), a: accOf(p, id => id.startsWith(`${s.id}.${c.id}.`)) }))).filter(x => x.a.n >= 3).sort((a, b) => (a.a.pct ?? 0) - (b.a.pct ?? 0)).slice(0, 5)
            return weak.length ? weak.map(w => <Bar key={w.n} name={w.n} pct={w.a.pct} />) : <p className="muted">{t('prog.weakEmpty')}</p> })()}
        </div>
        <div className="panel"><h3 style={{ margin: 0 }}>{t('prog.tests')}</h3>
          {tests.length ? <div className="tbl-wrap"><table className="tbl stack"><thead><tr><th>{t('col.test')}</th><th>{t('col.score')}</th><th>{t('col.date')}</th></tr></thead><tbody>
            {tests.slice(0, 40).map((r, i) => <tr key={i}><td className="hi">{name(r)}</td><td>{r.marks != null && r.max ? `${r.marks}/${r.max}` : `${r.score}/${r.total} (${pctOf(r.score, r.total)}%)`}</td><td>{fmtD(r.date)}</td></tr>)}</tbody></table></div>
            : <p className="muted">{t('prog.none')}</p>}
        </div>
      </div>
    </div>
  )
}

// ================================================================ PYQ — previous year papers
export function PyqPage({ start }: { start: Start }) {
  const { prog: p, me } = useCloud()
  const [list, setList] = useState<Pyq[] | null>(null), [err, setErr] = useState('')
  const [exam, setExam] = useState(''), [q, setQ] = useState(''), [busy, setBusy] = useState(''), [rank, setRank] = useState<SeriesTest | null>(null)
  useEffect(() => { pyqList().then(setList).catch(e => setErr(e.message)) }, [])
  const exams = [...new Set((list ?? []).map(x => x.exam).filter(Boolean))].sort()
  const shown = (list ?? []).filter(x => (x.published || me?.role === 'admin') && (!exam || x.exam === exam) && (!q || `${x.title} ${x.exam} ${x.year ?? ''}`.toLowerCase().includes(q.toLowerCase())))
  const openPdf = async (x: Pyq) => { setBusy('pdf' + x.id); try { window.open(await pyqPdfUrl(x.pdf_path!), '_blank', 'noopener') } catch (e) { alert((e as Error).message) } setBusy('') }
  const attempt = async (x: Pyq) => {
    setBusy('t' + x.id)
    try {
      const full = await pyqGet(x.id)
      const qs: Q[] = (full.questions ?? []).filter(y => y.a >= 0 && y.o.length === 4).map((y, i) => ({ id: `pyq.${x.id}.${i}`, s: y.s || 'pyq', c: 'pyq.' + x.id, q: y.q, qe: '', o: y.o, a: y.a, x: y.x ?? '' }))
      start('series', { test: pyqAsTest(full), qs })
    } catch (e) { alert((e as Error).message) }
    setBusy('')
  }
  return <div className="page">
    <PageHead title={t('pyq.h')} sub={t('pyq.sub')} icon="passage" />
    <div className="panel"><div className="form-grid">
      <label>{t('pyq.all')}<select className="inp" value={exam} onChange={e => setExam(e.target.value)}><option value="">{t('pyq.all')}</option>{exams.map(x => <option key={x}>{x}</option>)}</select></label>
      <label>{t('pyq.search')}<input className="inp" value={q} onChange={e => setQ(e.target.value)} /></label>
    </div></div>
    {err ? <div className="empty">{err}</div> : !list ? <div className="empty">{t('loading')}</div> : !shown.length ? <div className="empty"><Icon name="info" /> {t('pyq.none')}</div> :
      <div className="ser-list">{shown.map(x => { const T = pyqAsTest(x), mine = p.results.filter(r => r.testId === T.id), best = mine.length ? Math.max(...mine.map(r => r.marks ?? 0)) : null
        return <div key={x.id} className="ser-card live">
          <div className="ser-main"><b className="hi">{x.title}{!x.published && <span className="tag">draft</span>}</b>
            <span className="muted small hi">{[x.exam, x.year, x.note].filter(Boolean).join(' · ')}</span>
            <div className="ser-meta">{x.qcount > 0 && <><span><Icon name="tests" size={12} /> {t('ser.q', { n: x.qcount })}</span><span><Icon name="clock" size={12} /> {t('ser.min', { n: x.mins })}</span>
              <span className={x.neg_on ? 'neg' : ''}><Icon name="target" size={12} /> {x.neg_on ? t('ser.neg', { n: +x.neg }) : t('ser.noneg')}</span></>}
              {best != null && <span className="ok-txt">{t('ser.best', { n: best })}</span>}</div></div>
          <div className="ser-acts">
            {x.pdf_path && <button className="btn" disabled={busy === 'pdf' + x.id} onClick={() => openPdf(x)}><Icon name="passage" size={13} /> {t('pyq.pdf')}</button>}
            {x.qcount > 0 && <button className="btn" onClick={() => setRank(T)}><Icon name="medal" size={13} /> {t('ser.rank')}</button>}
            {x.qcount > 0 ? <button className="btn primary" disabled={busy === 't' + x.id} onClick={() => attempt(x)}><Icon name="play" size={13} /> {t('pyq.attempt')}</button> : <span className="muted small">{t('pyq.noq')}</span>}
          </div></div> })}</div>}
    {rank && <RankList test={rank} close={() => setRank(null)} />}
  </div>
}

// ================================================================ VYAPAM-PATTERN PAPERS (built in)
function PatternList({ start }: { start: Start }) {
  const { prog: p } = useCloud()
  const [rank, setRank] = useState<SeriesTest | null>(null)
  return <Section title={t('pat.h')} icon="passage" sub={t('pat.sub')}>
    <div className="ser-list">{PATTERNS.map(P => { const T = patternTest(P), mine = p.results.filter(r => r.testId === T.id), best = mine.length ? Math.max(...mine.map(r => r.marks ?? 0)) : null
      return <div key={P.id} className="ser-card live">
        <div className="ser-main"><b className="hi">{getLang() === 'en' ? P.en : P.hi}</b><span className="muted small hi">{P.note}</span>
          <div className="ser-meta"><span><Icon name="tests" size={12} /> {t('ser.q', { n: testSize(T) })}</span><span><Icon name="clock" size={12} /> {t('ser.min', { n: T.mins })}</span>
            <span className={T.negOn ? 'neg' : ''}><Icon name="target" size={12} /> {T.negOn ? t('ser.neg', { n: T.neg }) : t('ser.noneg')}</span>
            {best != null && <span className="ok-txt">{t('ser.best', { n: best })}</span>}</div></div>
        <div className="ser-acts"><button className="btn" onClick={() => setRank(T)}><Icon name="medal" size={13} /> {t('ser.rank')}</button>
          <button className="btn primary" onClick={() => start('series', { test: T })}><Icon name="play" size={13} /> {t('ser.start')}</button></div>
      </div> })}</div>
    {rank && <RankList test={rank} close={() => setRank(null)} />}
  </Section>
}
