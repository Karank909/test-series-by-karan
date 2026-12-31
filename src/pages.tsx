import { MotiStrip } from './moti'
import { useEffect, useState } from 'react'
import { SUBJECTS, subject, chapter, MOCK_MIX } from './data'
import { PATTERNS } from './data/patterns'
import type { Q, Topic } from './data/types'
import { useCloud, getCloud, isAdminView, updateProgress, attemptsFor, pyqList, pyqGet, pyqPdfUrl, pyqAsTest, type Progress, type SeriesTest, type AttemptRow, type Pyq } from './lib/cloud'
import { accOf, allQuestions, dayKey, dueMistakes, record, seenPct, streak, marksOf, testWindow, testSize, patternTest, setCount, type Kind, type Quiz } from './lib/engine'
import { GROUPS } from './data/groups'
import { qText, oText } from './lib/qlang'
import { Icon, PageHead, Section } from './components/ui'
import { t, nm, getLang, useLang, useQLang, setQLang, getQLang, type TKey } from './lib/i18n'
import { scene } from './components/scene'
import type { Done } from './App'

export type Nav = (route: string, force?: boolean) => void
export type Start = (k: Kind, o?: { s?: string; c?: string; n?: number; test?: SeriesTest; qs?: Q[]; set?: number }) => void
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
/** "x/y chapters read" for a subject */
const readCount = (p: Progress, sid: string) => { const s = subject(sid); return s ? s.chapters.filter(c => p.chaptersRead[`${sid}.${c.id}`]).length : 0 }
export function Home({ go, start }: { go: Nav; start: Start }) {
  const { me, prog: p, content } = useCloud()
  const lang = getLang()
  const examName = content.examName || nm(DEFAULT_EXAM.name)
  const [examTitle, examPosts] = examName.split(' — ')
  const examDate = content.examDate || DEFAULT_EXAM.date
  const daysLeft = Math.ceil((new Date(examDate + 'T00:00').getTime() - new Date(dayKey() + 'T00:00').getTime()) / 864e5)
  const all = accOf(p, () => true)
  const due = dueMistakes(p).length
  const answeredToday = Object.values(p.att).filter(a => a.last === dayKey()).length
  const filled = Math.min(20, answeredToday)
  const next = SUBJECTS.flatMap(s => s.chapters.map(c => ({ s, c, id: `${s.id}.${c.id}` }))).find(x => !p.chaptersRead[x.id]) ?? null
  const st = streak(p)
  const solved = Object.keys(p.att).length
  const fresh = solved === 0
  const dateTxt = new Date(examDate + 'T00:00').toLocaleDateString(lang === 'en' ? 'en-IN' : 'hi-IN', { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <div className="page home">
      {content.notice?.trim() && <div className="notice"><span className="badge-ic tone-orange"><Icon name="notice" /></span><div><b>{t('notice')}</b><p>{content.notice}</p></div></div>}

      <section className="admit" aria-label={examTitle}>
        <div className="admit-top">
          <div className="admit-id">
            <span className="admit-org">{t('u.admit.org')}</span>
            <h1 className="admit-title">{examTitle}</h1>
            {examPosts && <p className="admit-posts">{examPosts}</p>}
            <dl className="admit-fields">
              <div><dt>{t('u.admit.cand')}</dt><dd>{me?.full_name}</dd></div>
              <div><dt>{t('u.admit.roll')}</dt><dd>{me?.username || '—'}</dd></div>
              <div><dt>{t('u.admit.date')}</dt><dd>{dateTxt}</dd></div>
            </dl>
          </div>
          <div className="admit-count">
            {daysLeft > 0 ? <><b>{daysLeft}</b><span>{t('u.admit.left')}</span></> : <span className="admit-count-txt">{daysLeft === 0 ? t('u.admit.today') : t('u.admit.over')}</span>}
          </div>
        </div>
        <div className="admit-omr">
          <div className="omr-head"><span>{t('u.omr')}</span><b>{filled}/20</b></div>
          <ol className="omr-row" aria-label={`${filled} / 20`}>
            {Array.from({ length: 20 }, (_, k) => <li key={k} className={k < filled ? 'on' : ''}><span>{k + 1}</span><i /></li>)}
          </ol>
          <div className="omr-acts">
            <button className="btn primary" onClick={() => start('daily')}><Icon name="play" size={14} /> {filled >= 20 ? t('u.omr.more') : t('u.omr.start')}</button>
            {filled >= 20 && <span className="ok-txt"><Icon name="ok" size={14} /> {t('u.omr.done')}</span>}
            {due > 0 && <button className="btn" onClick={() => start('revise')}><Icon name="repeat" size={14} /> {t('u.rev', { n: due })}</button>}
          </div>
        </div>
      </section>

      <MotiStrip />

      <div className="home-next">
        {next && <button className="next-card" onClick={() => go('chapter:' + next.id)}>
          <span className={`badge-ic tone-${next.s.tone}`}><Icon name={next.s.icon} size={20} /></span>
          <span className="next-body"><span className="next-k">{t('u.cont')}</span><b className="hi">{nm(next.c)}</b><span className="muted">{nm(next.s)}</span></span>
          <span className="btn sm">{t('u.cont.btn')}</span>
        </button>}
        <button className="next-card mock" onClick={() => start('mock', { n: 100 })}>
          <span className="badge-ic tone-blue"><Icon name="tests" size={20} /></span>
          <span className="next-body"><span className="next-k">{t('u.mock')}</span><b>{t('fullMock')}</b><span className="muted">{t('u.mock.d')}</span></span>
          <span className="btn sm">{t('u.mock.btn')}</span>
        </button>
      </div>

      {fresh ? <section className="guide">
        <h2>{t('u.guide')}</h2>
        <ol className="guide-steps">
          {(['1', '2', '3'] as const).map(k => <li key={k}><b>{t(`u.g${k}` as 'u.g1')}</b><span>{t(`u.g${k}.d` as 'u.g1.d')}</span></li>)}
        </ol>
      </section> : <section className="stat-band" aria-label={t('nav.progress')}>
        <div><span>{t('u.s.acc')}</span><b>{all.pct == null ? '—' : all.pct + '%'}</b></div>
        <div><span>{t('u.s.solved')}</span><b>{solved}<small>/{allQuestions().length}</small></b></div>
        <div><span>{t('u.s.rev')}</span><b className={due ? 'bad-txt2' : ''}>{due}</b></div>
        <div><span>{t('u.s.streak')}</span><b>{st}</b><span className="streak-dots" aria-hidden="true">{Array.from({ length: 7 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() - (6 - k)); const key = dayKey(d); const on = p.daily[key] != null || p.results.some(r => r.date.startsWith(key)); return <i key={k} className={on ? 'on' : ''} /> })}</span></div>
      </section>}

      <section className="home-subj">
        <div className="sec-head"><h2>{t('subjects')}</h2><button className="btn sm ghost" onClick={() => go('subjects')}>{t('allSubjects')}</button></div>
        <div className="subj-rows">{SUBJECTS.map(s => { const a = subjAcc(p, s.id), r = readCount(p, s.id); return (
          <button key={s.id} className="subj-row" onClick={() => go('subject:' + s.id)}>
            <span className={`badge-ic tone-${s.tone}`}><Icon name={s.icon} size={18} /></span>
            <span className="subj-row-main"><b className="hi">{nm(s)}</b>
              <span className="subj-meter"><i style={{ width: `${pctOf(r, s.chapters.length)}%` }} /></span></span>
            <span className="subj-row-meta"><span>{t('u.subj.read', { r, n: s.chapters.length })}</span>{a.pct != null && <span className={a.pct < 50 ? 'bad-txt2' : 'ok-txt'}>{t('u.subj.acc', { n: a.pct })}</span>}</span>
          </button>) })}</div>
      </section>
    </div>
  )
}

// ================================================================ SUBJECTS
export function SubjectsPage({ go }: { go: Nav }) {
  const { prog: p } = useCloud()
  return (
    <div className="page">
      <PageHead title={t('nav.subjects')} sub={t('subj.sub')} icon="subjects" />
      <div className="subj-rows">{SUBJECTS.map(s => { const a = subjAcc(p, s.id), r = readCount(p, s.id), n = allQuestions().filter(q => q.s === s.id).length; return (
        <button key={s.id} className="subj-row" onClick={() => go('subject:' + s.id)}>
          <span className={`badge-ic tone-${s.tone}`}><Icon name={s.icon} size={18} /></span>
          <span className="subj-row-main"><b className="hi">{nm(s)}</b><span className="muted small">{t('chN', { n: s.chapters.length })}, {t('qN', { n })}</span>
            <span className="subj-meter"><i style={{ width: `${pctOf(r, s.chapters.length)}%` }} /></span></span>
          <span className="subj-row-meta"><span>{t('u.subj.read', { r, n: s.chapters.length })}</span>{a.pct != null && <span className={a.pct < 50 ? 'bad-txt2' : 'ok-txt'}>{t('u.subj.acc', { n: a.pct })}</span>}</span>
        </button>) })}</div>
    </div>
  )
}

/** Chapters of a subject in display order, split into groups. */
function groupsOf(sid: string) {
  const s = subject(sid)!, gs = GROUPS[sid] ?? [], used = new Set(gs.flatMap(g => g.ids))
  const out = gs.map(g => ({ name: getLang() === 'en' ? g.en : g.hi, chs: g.ids.map(id => s.chapters.find(c => c.id === id)).filter(Boolean) as typeof s.chapters }))
  const rest = s.chapters.filter(c => !used.has(c.id))
  if (rest.length) out.push({ name: gs.length ? t('subjects') : '', chs: rest })
  return out.filter(g => g.chs.length)
}
export function SubjectPage({ id, go, start }: { id: string; go: Nav; start: Start }) {
  const { prog: p } = useCloud()
  const [q, setQ] = useState('')
  const s = subject(id)
  if (!s) return <div className="empty">{t('notFound')} <button className="link" onClick={() => go('subjects')}>{t('allSubjects')}</button></div>
  const a = subjAcc(p, s.id)
  const n = allQuestions().filter(qq => qq.s === s.id).length
  const needle = q.trim().toLowerCase()
  const hit = (c: typeof s.chapters[number]) => !needle || `${c.hi} ${c.en} ${c.topics.map(tp => tp.t + ' ' + tp.te).join(' ')}`.toLowerCase().includes(needle)
  let no = 0
  const groups = groupsOf(s.id).map(g => ({ ...g, chs: g.chs.map(c => ({ c, no: ++no })).filter(x => hit(x.c)) })).filter(g => g.chs.length)
  return (
    <div className="page">
      <div><button className="btn sm ghost" onClick={() => go('subjects')}><Icon name="back" size={12} /> {t('allSubjects')}</button></div>
      <PageHead title={nm(s)} sub={`${t('chN', { n: s.chapters.length })}, ${t('qN', { n })}${a.pct != null ? ` — ${t('yourAcc', { n: a.pct })}` : ''}`} icon={s.icon} tone={s.tone}>
        <button className="btn primary" onClick={() => start('subject-test', { s: s.id, n: 25 })}><Icon name="tests" size={14} /> {t('subjTest')}</button>
      </PageHead>
      {s.chapters.length > 8 && <label className="search-field"><Icon name="search" size={16} /><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={t('u.search')} aria-label={t('u.search')} /></label>}
      {!groups.length && <div className="empty">{t('u.search.none', { q })}</div>}
      {groups.map(g => <section key={g.name} className="ch-group">
        {g.name && <h2 className="ch-group-h">{g.name}<span>{g.chs.length}</span></h2>}
        <div className="ch-rows">{g.chs.map(({ c, no }) => { const cid = `${s.id}.${c.id}`, seen = seenPct(p, cid), read = !!p.chaptersRead[cid], ca = accOf(p, qid => qid.startsWith(cid + '.')), qn = allQuestions().filter(qq => qq.c === cid).length
          const st = read && seen >= 100 ? 'done' : read ? 'read' : 'new'
          return (
          <button key={c.id} className={`ch-row st-${st}`} onClick={() => go('chapter:' + cid)}>
            <span className="ch-row-no">{st === 'done' ? <Icon name="check" size={14} /> : no}</span>
            <span className="ch-row-main"><b className="hi">{nm(c)}</b>
              <span className="ch-row-sub"><span>{t('qN', { n: qn })}</span>{seen > 0 && <span>{seen}% {t('u.seen')}</span>}{ca.pct != null && <span className={ca.pct < 50 ? 'bad-txt2' : 'ok-txt'}>{t('u.subj.acc', { n: ca.pct })}</span>}</span></span>
            <span className={`ch-pill ${st}`}>{t(`u.st.${st}` as 'u.st.new')}</span>
          </button>) })}</div>
      </section>)}
    </div>
  )
}

// ================================================================ CHAPTER
/** Make years, amounts and counts in a note line stand out. */
function marked(line: string) {
  const parts = line.split(/(\d[\d,.]*(?:\s?(?:ई\.|किमी|वर्ग किमी|हेक्टेयर|%|मीटर|किग्रा|करोड़|लाख))?)/)
  return parts.map((x, k) => k % 2 ? <b key={k} className="num">{x}</b> : x)
}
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
  const readOn = p.chaptersRead[id]
  const markRead = () => { if (!p.chaptersRead[id]) updateProgress(pp => ({ ...pp, chaptersRead: { ...pp.chaptersRead, [id]: dayKey() } })) }
  const tabs = ([['story', t('tab.story'), 'story'], ['notes', t('tab.notes'), 'read'], ['practice', t('tab.practice'), 'tests']] as const).filter(t => t[0] !== 'story' || c.story)
  const ps = c.story?.panels ?? [], pn = ps[Math.min(panel, ps.length - 1)]
  const bi = s.id === 'eng' /* General English is taught in both languages; all other material is Hindi only */
  const speak = () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(pn.t); u.lang = 'hi-IN'; u.rate = .95; speechSynthesis.speak(u) } catch { alert(t('noVoice')) } }
  const sets = setCount(id)
  const lastSet = (k: number) => [...p.results].reverse().find(r => r.kind === 'practice' && r.c === id && r.set === k)
  const jump = (k: number) => document.getElementById(`tp-${k}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return (
    <div className="page chapter">
      <div><button className="btn sm ghost" onClick={() => go('subject:' + s.id)}><Icon name="back" size={12} /> {nm(s)}</button></div>
      <PageHead title={nm(c)} sub={`${t('qN', { n })}${a.pct != null ? ` — ${t('yourAcc', { n: a.pct })}` : ''}`} icon={s.icon} tone={s.tone} />
      <div className="tabs-line" role="tablist">{tabs.map(([k, l, ic]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => { setTab(k); setPanel(0) }}><Icon name={ic} size={15} />{l}</button>)}</div>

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
        {!topics.length ? <div className="empty"><Icon name="info" /> {t('u.notesSoon')}</div> : <>
          {topics.length > 1 && <nav className="topic-chips" aria-label={t('u.topics')}><span>{t('u.topics')}</span>{topics.map((tp, k) => <button key={k} onClick={() => jump(k)}>{tp.t}</button>)}</nav>}
          <div className="notes-flow">{topics.map((tp, k) => <article className="note-sec" id={`tp-${k}`} key={k}>
            <h3 className="hi">{tp.t}</h3>{bi && <span className="muted small">{tp.te}</span>}
            <ul className="note-pts">{tp.pts.map(([h, e], i) => <li key={i} className="hi">{marked(h)}{bi && e && <span className="en">{e}</span>}</li>)}</ul>
            {tp.trick && <div className="trick"><Icon name="magic" size={16} /><div><b>{t('trick')}</b> {tp.trick}</div></div>}
          </article>)}</div>
        </>}
        <div className="read-done">
          {readOn ? <span className="ok-txt"><Icon name="ok" size={15} /> {t('u.readOn', { d: fmtD(readOn) })}</span> : null}
          <button className="btn primary lg" onClick={() => { markRead(); setTab('practice'); window.scrollTo({ top: 0 }) }}><Icon name="ok" size={15} /> {t('u.markRead')}</button>
        </div>
      </>}

      {tab === 'practice' && <>
        <section className="sect">
          <div className="sec-head"><div><h2>{t('u.sets')}</h2><p className="muted small" style={{ margin: 0 }}>{t('u.sets.d')}</p></div></div>
          <div className="set-grid">{Array.from({ length: sets }, (_, k) => { const r = lastSet(k), from = k * 20 + 1, to = Math.min(n, (k + 1) * 20); const pct = r ? pctOf(r.score, r.total) : null; return (
            <button key={k} className={`set-card ${r ? (pct! >= 60 ? 'good' : 'weak') : ''}`} onClick={() => start('practice', { c: id, set: k })}>
              <b>{t('u.set', { n: k + 1 })}</b><span className="muted small">{t('u.set.q', { a: from, b: to })}</span>
              <span className="set-score">{r ? t('u.set.score', { c: r.score, t: r.total }) : <Icon name="play" size={13} />}</span>
            </button>) })}</div>
        </section>
        <div className="next-card as-row" role="button" tabIndex={0} onClick={() => start('chapter-test', { c: id, n: 25 })} onKeyDown={e => { if (e.key === 'Enter') start('chapter-test', { c: id, n: 25 }) }}>
          <span className="badge-ic tone-blue"><Icon name="timer" size={20} /></span>
          <span className="next-body"><span className="next-k">{t('u.chtest')}</span><b>{t('u.chtest.d', { n: Math.min(25, n) })}</b></span>
          <span className="btn sm">{t('ser.start')}</span>
        </div>
        {nextC && <button className="btn ghost" style={{ alignSelf: 'flex-start' }} onClick={() => go(`chapter:${s.id}.${nextC.id}`)}><Icon name="lessons" size={14} /> {t('p.nextCh', { n: nm(nextC) })}</button>}
      </>}
    </div>
  )
}


// ================================================================ TEST SERIES (made by admin)
const fmtDT = (d?: string) => d ? new Date(d).toLocaleString(getLang() === 'en' ? 'en-IN' : 'hi-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : ''
function SeriesList({ start }: { start: Start }) {
  const { content, prog: p, me } = useCloud()
  const [rank, setRank] = useState<SeriesTest | null>(null)
  const tests = (content.tests ?? []).filter(T => T.published || isAdminView(me)).slice().reverse()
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
function TestTabs({ on, go }: { on: 'tests' | 'pyq'; go?: Nav }) {
  return <div className="tabs-line" role="tablist">
    <button role="tab" aria-selected={on === 'tests'} className={on === 'tests' ? 'on' : ''} onClick={() => go?.('tests')}><Icon name="tests" size={15} />{t('u.testsTab')}</button>
    <button role="tab" aria-selected={on === 'pyq'} className={on === 'pyq' ? 'on' : ''} onClick={() => go?.('pyq')}><Icon name="passage" size={15} />{t('u.pyqTab')}</button>
  </div>
}
function ActRow({ icon, tone, title, sub, onClick, disabled }: { icon: string; tone: string; title: string; sub: string; onClick: () => void; disabled?: boolean }) {
  return <button className="subj-row act-row" onClick={onClick} disabled={disabled}>
    <span className={`badge-ic tone-${tone}`}><Icon name={icon} size={18} /></span>
    <span className="subj-row-main"><b>{title}</b><span className="muted small">{sub}</span></span>
    <Icon name="play" size={14} />
  </button>
}
export function TestsPage({ start, go }: { start: Start; go?: Nav }) {
  const { prog: p, content, me } = useCloud()
  const due = dueMistakes(p).length
  const total = allQuestions().length
  const hasSeries = (content.tests ?? []).some(T => T.published || isAdminView(me))
  return (
    <div className="page">
      <PageHead title={t('tests.h')} sub={t('tests.sub')} icon="tests" />
      <TestTabs on="tests" go={go} />
      {hasSeries && <SeriesList start={start} />}
      <div className="test-cols">
        <section className="sect"><h2 className="ch-group-h">{t('u.papers')}</h2>
          <div className="subj-rows">
            <ActRow icon="tests" tone="blue" title={t('mock100')} sub={t('mock100.d')} onClick={() => start('mock', { n: 100 })} />
            <ActRow icon="hourglass" tone="teal" title={t('mock50')} sub={t('mock50.d')} onClick={() => start('mock', { n: 50 })} />
          </div></section>
        <section className="sect"><h2 className="ch-group-h">{t('u.daily')}</h2>
          <div className="subj-rows">
            <ActRow icon="today" tone="green" title={t('daily20')} sub={t('daily.d')} onClick={() => start('daily')} />
            <ActRow icon="repeat" tone="red" title={t('revise')} sub={due ? t('revise.due', { n: due }) : t('revise.none')} onClick={() => start('revise')} disabled={!due} />
          </div></section>
      </div>
      <section className="sect"><h2 className="ch-group-h">{t('subjTests')}</h2><p className="muted small" style={{ margin: '0 0 10px' }}>{t('subjTests.d')}</p>
        <div className="subj-rows">{SUBJECTS.map(s => { const a = subjAcc(p, s.id); return (
          <ActRow key={s.id} icon={s.icon} tone={s.tone} title={nm(s)} sub={`${t('subjTest')}${a.pct != null ? ` — ${t('accN', { n: a.pct })}` : ''}`} onClick={() => start('subject-test', { s: s.id, n: 25 })} />) })}</div>
      </section>
      <section className="sect"><h2 className="ch-group-h">{t('style.h')}</h2>
        <div className="two-col">
          <div className="panel"><ul className="pts">{(['style.1', 'style.2', 'style.3', 'style.4'] as const).map(k => <li key={k}>{t(k)}</li>)}</ul></div>
          <div className="panel"><h3 style={{ margin: 0 }}>{t('mix.h')}</h3>
            <table className="mix-tbl"><tbody>{Object.entries(MOCK_MIX).map(([k, v]) => <tr key={k}><td>{subject(k) ? nm(subject(k)!) : k}</td><td><span className="mix-bar"><i style={{ width: `${v * 3}%` }} /></span></td><td>{v}%</td></tr>)}</tbody></table>
            <p className="muted small">{t('bank', { n: total })}</p></div>
        </div>
      </section>
    </div>
  )
}

// ================================================================ QUIZ RUNNER
const mmss = (ms: number) => { const s = Math.max(0, Math.ceil(ms / 1000)); const h = Math.floor(s / 3600); const m = Math.floor(s % 3600 / 60); return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') }
export function QuizPage({ quiz, finish }: { quiz: Quiz; finish: (d: Done) => void }) {
  const [z, setZ] = useState<Quiz>(quiz)
  const [now, setNow] = useState(Date.now())
  const exam = z.mode === 'exam', q = z.qs[z.i], n = z.qs.length, ch = z.ans[z.i]
  useLang()
  const lang = useQLang() // question language only — does not change buttons and menus
  const submit = (force = false) => {
    if (exam && !force && !z.armed && z.ans.some(a => a < 0)) { setZ({ ...z, armed: true }); return }
    if (exam) record(z.qs.map((qq, k) => ({ q: qq, ok: z.ans[k] === qq.a, skip: z.ans[k] < 0 })).filter(x => !x.skip))
    const score = z.qs.reduce((s, qq, k) => s + (z.ans[k] === qq.a ? 1 : 0), 0)
    const answered = z.ans.filter(a => a >= 0).length
    const secs = Math.round((Date.now() - z.start) / 1000)
    if (answered) updateProgress(p => ({ ...p,
      results: [...p.results, { kind: z.kind, s: z.s, c: z.c, score, total: exam ? n : answered, date: new Date().toISOString(), secs, set: z.set }].slice(-300),
      daily: z.kind === 'daily' ? { ...p.daily, [dayKey()]: score } : p.daily }))
    finish({ quiz: z, secs })
  }
  useEffect(() => { if (!exam) return; const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [exam])
  useEffect(() => { if (z.shown) document.querySelector('.explain')?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }, [z.shown, z.i])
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
      <div className="runner-top">
        <div className="runner-head"><b className="hi">{kindName(z.kind, z.s, z.c, n)}{z.set != null ? ` — ${t('u.set', { n: z.set + 1 })}` : ''}</b>
          <span className="qlang-sw" role="group" aria-label={t('cbt.lang')}>{(['hi', 'en'] as const).map(l => <button key={l} className={lang === l ? 'on' : ''} aria-pressed={lang === l} onClick={() => setQLang(l)}>{l === 'hi' ? 'हिं' : 'EN'}</button>)}</span>
          <span className="runner-count"><span className="ok-txt">✓ {correct}</span><span className="bad-txt2">✗ {z.qs.filter((qq, k) => z.ans[k] >= 0 && z.ans[k] !== qq.a).length}</span><span>{z.i + 1}/{n}</span></span>
          {exam && <span className={`timer ${left < 60000 ? 'warn' : ''}`}><Icon name="clock" size={16} />{mmss(left)}</span>}</div>
        {n <= 40 ? <ol className="runner-track" aria-hidden="true">{z.qs.map((qq, k) => <li key={k} className={`${k === z.i ? 'cur' : ''} ${exam ? (z.ans[k] >= 0 ? 'fill' : '') : z.ans[k] < 0 ? '' : z.ans[k] === qq.a ? 'ok' : 'bad'}`} />)}</ol>
          : <div className="runner-line" aria-hidden="true"><i style={{ width: `${pctOf(z.ans.filter(a => a >= 0).length, n)}%` }} /></div>}
      </div>
      <div className="qcard">
        <div className="qhead"><span>{t('q.no', { i: z.i + 1, n })}</span><span className="muted small">{subject(q.s) ? nm(subject(q.s)!) : ''}</span></div>
        <div className="qbody">
          <p className="qtext hi">{qText(q, lang)}</p>{q.s === 'eng' && q.qe && lang !== 'en' ? <p className="qtext-en">{q.qe}</p> : <div style={{ height: 14 }} />}
          {q.o.map((_, j) => <button key={j} className={`opt ${cls(j)}`} onClick={() => pick(j)} disabled={!exam && z.shown} aria-pressed={ch === j}><span className="bub">{L[j]}</span><span className="hi">{oText(q, j, lang)}</span></button>)}
          {!exam && z.shown && <div className="explain"><b className={ch === q.a ? 'ok-txt' : 'bad-txt2'}>{ch === q.a ? t('q.right') : t('q.wrongAns', { a: `${L[q.a]}. ${oText(q, q.a, lang)}` })}</b><div className="hi">{q.x}</div></div>}
        </div>
        <div className={`qacts ${!exam ? 'sticky-acts' : ''}`}>
          {exam ? <>
            <button className="btn" disabled={!z.i} onClick={() => move(-1)}><Icon name="back" size={13} /> {t('prev')}</button>
            <button className="btn" disabled={z.i >= n - 1} onClick={() => move(1)}>{t('next')} <Icon name="next" size={13} /></button>
            <button className="btn ghost" onClick={() => { const ans = z.ans.slice(); ans[z.i] = -1; setZ({ ...z, ans }) }}><Icon name="eraser" size={13} /> {t('q.clear')}</button>
            <button className="btn primary" onClick={() => submit()}><Icon name="submit" size={14} /> {z.armed ? t('q.submitLeft', { n: z.ans.filter(a => a < 0).length }) : t('q.submit')}</button>
          </> : <>
            {z.shown ? (z.i < n - 1 ? <button className="btn primary" onClick={() => move(1)}>{t('q.nextQ')} <Icon name="next" size={13} /></button> : <button className="btn primary" onClick={() => submit(true)}>{t('q.result')} <Icon name="finish" size={13} /></button>)
              : <span className="muted q-hint">{t('q.hint')}</span>}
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
            {z.kind !== 'series' && <button className="btn primary" onClick={() => start(z.kind, { s: z.s, c: z.c, n: z.kind === 'mock' ? z.qs.length : undefined, set: z.set })}><Icon name="retry" size={13} /> {t('r.again')}</button>}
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
  const lang = useQLang()
  return <div className="review"><div className="hi"><b>{n}.</b> {qText(q, lang)}</div>
    <div className={a === q.a ? 'ok-txt' : 'bad-txt2'}>{a === q.a ? t('rv.right') : a < 0 ? t('rv.skip') : t('rv.yours', { a: `${L[a]}. ${oText(q, a, lang)}` })}</div>
    {a !== q.a && <div className="ok-txt">{t('rv.correct', { a: `${L[q.a]}. ${oText(q, q.a, lang)}` })}</div>}
    <div className="muted small hi">{q.x}</div></div>
}

// ================================================================ MISTAKES
export function MistakesPage({ start }: { start: Start }) {
  const { prog: p } = useCloud()
  useQLang()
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
          {items.map(({ q, m }) => <tr key={q!.id}><td className="hi">{qText(q!, getQLang())}</td><td>{subject(q!.s) ? nm(subject(q!.s)!) : ''}</td><td className="hi">{oText(q!, q!.a, getQLang())}</td><td>{m.due <= dayKey() ? <span className="tag bad">{t('k.today')}</span> : fmtD(m.due)}</td></tr>)}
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
export function PyqPage({ start, go }: { start: Start; go?: Nav }) {
  const { prog: p, me } = useCloud()
  const [list, setList] = useState<Pyq[] | null>(null), [err, setErr] = useState('')
  const [exam, setExam] = useState(''), [year, setYear] = useState(0), [q, setQ] = useState(''), [busy, setBusy] = useState(''), [rank, setRank] = useState<SeriesTest | null>(null)
  useEffect(() => { pyqList().then(setList).catch(e => setErr(e.message)) }, [])
  const shown = (list ?? []).filter(x => (x.published || isAdminView(me)) && (!exam || x.exam === exam) && (!year || x.year === year) && (!q || `${x.title} ${x.exam} ${x.year ?? ''}`.toLowerCase().includes(q.toLowerCase())))
  const openPdf = async (x: Pyq) => { setBusy('pdf' + x.id); try { window.open(await pyqPdfUrl(x.pdf_path!), '_blank', 'noopener') } catch (e) { alert((e as Error).message) } setBusy('') }
  const attempt = async (x: Pyq) => {
    setBusy('t' + x.id)
    try {
      const full = await pyqGet(x.id)
      const qs: Q[] = (full.questions ?? []).filter(y => y.a >= 0 && y.o.length === 4).map((y, i) => ({ id: `pyq.${x.id}.${i}`, s: y.s || 'pyq', c: 'pyq.' + x.id, q: y.q, qe: y.qe ?? '', o: y.o, oe: y.oe, a: y.a, x: y.x ?? '' }))
      start('series', { test: pyqAsTest(full), qs })
    } catch (e) { alert((e as Error).message) }
    setBusy('')
  }
  // papers sorted into exam sections (CGSSB/Vyapam, CGPSC, …), and inside each section by year — newest first
  const famOf = (x: Pyq) => /cgpsc|पीएससी|लोक सेवा/i.test(x.exam) ? 'cgpsc' : 'cgssb'
  const FAMS: [string, TKey, TKey][] = [['cgssb', 'pyqf.cgssb', 'pyqf.cgssbS'], ['cgpsc', 'pyqf.cgpsc', 'pyqf.cgpscS']]
  const [fam, setFam] = useState('all')
  const NK = 'tsbk-notify-cgpsc'
  const [notify, setNotify] = useState(() => { try { return !!localStorage.getItem(NK) } catch { return false } })
  const toggleNotify = () => { const v = !notify; setNotify(v); try { if (v) localStorage.setItem(NK, '1'); else localStorage.removeItem(NK) } catch { /* ignore */ } }
  const cgpscNew = notify && (list ?? []).some(x => x.published && famOf(x) === 'cgpsc')
  const visible = (list ?? []).filter(x => x.published || isAdminView(me))
  const years0 = [...new Set(visible.map(x => x.year).filter((y): y is number => !!y))].sort((a, b) => b - a).slice(0, 5)
  const count = (f: string) => visible.filter(x => famOf(x) === f).length
  const card = (x: Pyq) => { const T = pyqAsTest(x), mine = p.results.filter(r => r.testId === T.id), best = mine.length ? Math.max(...mine.map(r => r.marks ?? 0)) : null
    return <article key={x.id} className="paper-card">
      <h4 className="hi">{x.title}{!x.published && <span className="tag">draft</span>}</h4>
      <div className="pc-sub hi">{[x.exam, x.year, x.note].filter(Boolean).join(' · ')}</div>
      {x.qcount > 0 && <div className="pc-meta"><span><Icon name="questions" size={15} /> {t('ser.q', { n: x.qcount })}</span><span><Icon name="duration" size={15} /> {t('ser.min', { n: x.mins })}</span>{mine.length > 0 && <span><Icon name="repeat" size={15} /> {t('pyqf.tries', { n: mine.length })}</span>}</div>}
      {(best != null || x.qcount > 0) && <div className="pills">
        {best != null && <span className="pill-s ok"><Icon name="trophy" size={14} /> {t('pc.best')}: {best} / {x.qcount * (+x.marks || 1)}</span>}
        {x.qcount > 0 && (x.neg_on ? <span className="pill-s bad"><Icon name="warn" size={14} /> {t('pc.neg')}: −{+x.neg}</span> : <span className="pill-s neutral">{t('ser.noneg')}</span>)}</div>}
      <div className="pc-acts">
        {x.qcount > 0 ? <button className="btn primary" disabled={busy === 't' + x.id} onClick={() => attempt(x)}><Icon name="play" size={15} /> {t('pc.attempt')}</button> : <span className="pill-s warn"><Icon name="hourglass" size={14} /> {t('pyq.noq')}</span>}
        {x.pdf_path && <button className="btn" disabled={busy === 'pdf' + x.id} onClick={() => openPdf(x)}><Icon name="pdf" size={15} /> {t('pyq.pdf')}</button>}
        {x.qcount > 0 && <button className="btn" onClick={() => setRank(T)}><Icon name="rank" size={15} /> {t('ser.rank')}</button>}
      </div></article> }
  const soon = <div className="soon-box">
    <div className="soon-top"><span className="pill-s warn"><Icon name="hourglass" size={15} /> {t('soon.h')}</span>
      <button className={`bell-btn ${notify ? 'on' : ''}`} aria-pressed={notify} onClick={toggleNotify}><Icon name={notify ? 'bellon' : 'bell'} size={15} /> {t(notify ? 'soon.notifyOn' : 'soon.notify')}</button></div>
    <p>{t('soon.sub')}</p>
    <div className="soon-inner"><b>{t('soon.cgpsc')}</b><span className="muted small">{t('soon.cgpscP')}</span>
      <div className="pc-meta"><span><Icon name="pdf" size={14} /> {t('soon.p1')}</span><span><Icon name="pdf" size={14} /> {t('soon.p2')}</span></div></div></div>
  return <div className="page">
    <PageHead title={t('tests.h')} sub={t('pyq.sub')} icon="tests" />
    <TestTabs on="pyq" go={go} />
    {cgpscNew && <div className="notify-bar" role="status"><Icon name="bellon" size={18} /> {t('soon.arrived')}<button className="btn sm" onClick={() => { toggleNotify(); setFam('cgpsc') }}>{t('soon.see')}</button></div>}
    <div className="pyq-bar"><div className="topic-chips pyq-fams" role="tablist">
      <button role="tab" aria-selected={fam === 'all'} className={fam === 'all' ? 'on' : ''} onClick={() => { setFam('all'); setExam('') }}>{t('pyq.all')} <i>{visible.length}</i></button>
      {FAMS.map(([f, k]) => <button key={f} role="tab" aria-selected={fam === f} className={fam === f ? 'on' : ''} onClick={() => { setFam(f); setExam('') }}>{t(k)} <i>{count(f) || t('soon.tag')}</i></button>)}
    </div></div>
    <div className="find-card"><label htmlFor="pyq-find">{t('pyq.search')}</label>
      <div className="find-box">
        <button className={`fchip ${!year && !exam ? 'on' : ''}`} onClick={() => { setYear(0); setExam('') }}>{t('pyq.all')}</button>
        {years0.map(y => <button key={y} className={`fchip ${year === y ? 'on' : ''}`} aria-pressed={year === y} onClick={() => setYear(year === y ? 0 : y)}>{y}</button>)}
        {exam && <button className="fchip on" onClick={() => setExam('')} aria-label={`${exam} ×`}>{exam} ×</button>}
        <input id="pyq-find" value={q} onChange={e => setQ(e.target.value)} />
        <Icon name="search" size={18} /></div></div>
    {err ? <div className="empty">{err}</div> : !list ? <div className="empty">{t('loading')}</div> :
      FAMS.filter(([f]) => fam === 'all' || fam === f).map(([f, k, ks]) => {
        const inFam = shown.filter(x => famOf(x) === f)
        const exs = [...new Set(visible.filter(x => famOf(x) === f).map(x => x.exam))].sort()
        const years = [...new Set(inFam.map(x => x.year ?? 0))].sort((a, b) => b - a)
        if (!inFam.length && f !== 'cgpsc' && (q || exam || year)) return null
        return <section key={f} className="pyq-fam">
          <div className="pyq-fam-head"><h2>{t(k)}</h2><span className="muted small">{t(ks)}</span>
            {exs.length > 1 && <div className="pyq-exams">{['', ...exs].map(e => <button key={e || 'all'} className={exam === e ? 'on' : ''} onClick={() => setExam(e)}>{e ? e.replace(/^(CGSSB|CGPSC)[^—]*—\s*/, '') : t('pyq.all')}</button>)}</div>}</div>
          {!inFam.length ? (f === 'cgpsc' && !q ? soon : <div className="empty"><Icon name="info" /> {t('pyq.none')}</div>) :
            years.map(y => <div key={y} className="pyq-year">{(y || years.length > 1) && <h3>{y || t('pyqf.noyear')}<span className="muted small"> · {t('pyqf.papers', { n: inFam.filter(x => (x.year ?? 0) === y).length })}</span></h3>}
              <div className="paper-list">{inFam.filter(x => (x.year ?? 0) === y).map(card)}</div></div>)}
          {f === 'cgssb' && !q && !exam && !year && <PatternList start={start} />}
        </section> })}
    {rank && <RankList test={rank} close={() => setRank(null)} />}
  </div>
}

// ================================================================ VYAPAM-PATTERN PAPERS (built in)
function PatternList({ start }: { start: Start }) {
  const { prog: p } = useCloud()
  const [rank, setRank] = useState<SeriesTest | null>(null)
  return <Section title={t('pat.h')} icon="passage" sub={t('pat.sub')}>
    <div className="paper-list">{PATTERNS.map(P => { const T = patternTest(P), mine = p.results.filter(r => r.testId === T.id), best = mine.length ? Math.max(...mine.map(r => r.marks ?? 0)) : null
      return <article key={P.id} className="paper-card">
        <h4 className="hi">{getLang() === 'en' ? P.en : P.hi}</h4><div className="pc-sub hi">{P.note}</div>
        <div className="pc-meta"><span><Icon name="questions" size={15} /> {t('ser.q', { n: testSize(T) })}</span><span><Icon name="duration" size={15} /> {t('ser.min', { n: T.mins })}</span>{mine.length > 0 && <span><Icon name="repeat" size={15} /> {t('pyqf.tries', { n: mine.length })}</span>}</div>
        <div className="pills">{best != null && <span className="pill-s ok"><Icon name="trophy" size={14} /> {t('pc.best')}: {best} / {testSize(T) * (T.marks || 1)}</span>}
          {T.negOn ? <span className="pill-s bad"><Icon name="warn" size={14} /> {t('pc.neg')}: −{T.neg}</span> : <span className="pill-s neutral">{t('ser.noneg')}</span>}</div>
        <div className="pc-acts"><button className="btn primary" onClick={() => start('series', { test: T })}><Icon name="play" size={15} /> {t('pc.attempt')}</button>
          <button className="btn" onClick={() => setRank(T)}><Icon name="rank" size={15} /> {t('ser.rank')}</button></div>
      </article> })}</div>
    {rank && <RankList test={rank} close={() => setRank(null)} />}
  </Section>
}
