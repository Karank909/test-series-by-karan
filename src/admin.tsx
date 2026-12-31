import { MotiAdmin } from './moti'
import { useEffect, useMemo, useState } from 'react'
import { SUBJECTS, subject, chapter } from './data'
import type { Q } from './data/types'
import { PATTERNS } from './data/patterns'
import { pyqList, pyqGet, pyqSave, pyqDelete, pyqUploadPdf, pyqPdfUrl, attemptsFor as attemptsOf, type Pyq, type PyqQ } from './lib/cloud'
import { parseQuestions, parseKey } from './lib/parse'
import { adminCreate, adminList, adminResetProgress, adminSetActive, adminSetPassword, saveContent, useCloud, attemptsFor, deleteAttempts, type StudentRow, type SeriesTest, type AttemptRow } from './lib/cloud'
import { adminDevices, adminLogoutDevices, deviceName, getCloud, type DeviceRow } from './lib/cloud'
import { allQuestions, poolFor, testWindow, testSize } from './lib/engine'
import { Icon, PageHead, Section } from './components/ui'

const fmt = (d: string | null) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—'
const fmtDT = (d?: string) => d ? new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '—'
const L = 'ABCD'
type Flash = (m: string) => void
type Tab = 'students' | 'devices' | 'series' | 'pyq' | 'questions' | 'settings' | 'moti'

export function Admin() {
  const [msg, setMsg] = useState(''), [err, setErr] = useState('')
  const [tab, setTab] = useState<Tab>('series')
  const flash: Flash = m => { setMsg(m); setErr(''); setTimeout(() => setMsg(''), 6000) }
  const TABS: [Tab, string, string][] = [['series', 'Test series', 'trophy'], ['pyq', 'PYQ papers', 'passage'], ['questions', 'Question bank', 'list'], ['moti', 'Motivation', 'flame'], ['students', 'Students', 'users'], ['devices', 'Devices', 'laptop'], ['settings', 'Settings, notice & notes', 'rules']]
  return (
    <div className="page">
      <PageHead title="Admin panel" sub="Build test series, manage every question, set timing and negative marking, and follow your students." icon="admin" />
      {msg && <div className="day-note done"><Icon name="ok" size={14} /> {msg}</div>}
      {err && <div className="notice"><span className="badge-ic tone-red"><Icon name="bad" /></span><div><b>Error</b><p>{err}</p></div></div>}
      <div className="seg" style={{ alignSelf: 'flex-start', flexWrap: 'wrap' }}>{TABS.map(([k, l, ic]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}><Icon name={ic} size={14} />{l}</button>)}</div>
      {tab === 'series' && <SeriesAdmin flash={flash} setErr={setErr} />}
      {tab === 'pyq' && <PyqAdmin flash={flash} setErr={setErr} />}
      {tab === 'questions' && <QuestionAdmin flash={flash} setErr={setErr} />}
      {tab === 'moti' && <MotiAdmin flash={flash} setErr={setErr} />}
      {tab === 'students' && <StudentsAdmin flash={flash} setErr={setErr} />}
      {tab === 'devices' && <DevicesAdmin flash={flash} setErr={setErr} />}
      {tab === 'settings' && <SettingsAdmin flash={flash} setErr={setErr} />}
    </div>
  )
}
const useSave = (flash: Flash, setErr: (e: string) => void) => async (patch: Parameters<typeof saveContent>[0], m: string) => { try { await saveContent(patch); flash(m); return true } catch (e) { setErr((e as Error).message); return false } }

// ================================================================ SOURCE PICKER (subjects + chapters, multi-select)
function SourcePicker({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const set = new Set(value)
  const [open, setOpen] = useState<string | null>(value.find(v => v.includes('.'))?.split('.')[0] ?? null)
  const count = (src: string[]) => poolFor(src).length
  const toggleSubject = (sid: string) => {
    const next = value.filter(v => v !== sid && !v.startsWith(sid + '.'))
    onChange(set.has(sid) ? next : [...next, sid])
  }
  const toggleChapter = (sid: string, cid: string) => {
    const s = subject(sid)!
    let next = value.filter(v => v !== cid)
    if (set.has(sid)) next = [...next.filter(v => v !== sid), ...s.chapters.map(c => `${sid}.${c.id}`).filter(x => x !== cid)]
    else if (!set.has(cid)) next = [...next, cid]
    onChange(next)
  }
  return <div className="src-pick">
    {SUBJECTS.map(s => { const chosenCh = s.chapters.filter(c => set.has(`${s.id}.${c.id}`)).length; const all = set.has(s.id)
      return <div key={s.id} className="src-subj">
        <div className="src-row">
          <label className="chk"><input type="checkbox" checked={all} ref={el => { if (el) el.indeterminate = !all && chosenCh > 0 }} onChange={() => toggleSubject(s.id)} /> <b className="hi">{s.hi}</b> <span className="muted small">{s.en} · {count([s.id])} Q</span></label>
          <button type="button" className="btn sm ghost" onClick={() => setOpen(open === s.id ? null : s.id)}>{open === s.id ? 'Hide topics' : `Pick topics${chosenCh ? ` (${chosenCh})` : ''}`}</button>
        </div>
        {open === s.id && <div className="src-ch">{s.chapters.map(c => { const cid = `${s.id}.${c.id}`; return <label key={cid} className="chk"><input type="checkbox" checked={all || set.has(cid)} onChange={() => toggleChapter(s.id, cid)} /> <span className="hi">{c.hi}</span> <span className="muted small">{count([cid])}</span></label> })}</div>}
      </div> })}
  </div>
}
const srcLabel = (sources: string[]) => sources.map(x => x.includes('.') ? chapter(x)?.c.hi ?? x : subject(x)?.hi ?? x).join(', ')

// ================================================================ TEST SERIES
const blank = (): SeriesTest => ({ id: 't' + Date.now(), title: '', note: '', sources: [], count: 50, mins: 60, marks: 1, negOn: true, neg: 0.25, fixed: true, attempts: 1, published: false, showAns: true, created: new Date().toISOString() })
const toLocal = (iso?: string) => iso ? new Date(new Date(iso).getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16) : ''
function SeriesAdmin({ flash, setErr }: { flash: Flash; setErr: (e: string) => void }) {
  const { content } = useCloud()
  const save = useSave(flash, setErr)
  const tests = content.tests ?? []
  const [edit, setEdit] = useState<SeriesTest | null>(null)
  const [results, setResults] = useState<SeriesTest | null>(null)
  const [armed, setArmed] = useState('')
  const upsert = async (T: SeriesTest) => {
    const list = tests.some(x => x.id === T.id) ? tests.map(x => x.id === T.id ? T : x) : [...tests, T]
    if (await save({ tests: list }, `Test "${T.title}" saved${T.published ? ' and published' : ' as draft'}.`)) setEdit(null)
  }
  if (edit) return <TestEditor T={edit} onSave={upsert} onCancel={() => setEdit(null)} />
  return <>
    <Section title="Your test series" icon="trophy" sub="Each test draws questions at random from the subjects and topics you pick. Students see published tests on their Tests page." right={<button className="btn primary" onClick={() => setEdit(blank())}><Icon name="add" size={14} /> New test</button>}>
      {!tests.length ? <div className="empty"><Icon name="info" /> No tests yet. Press <b>New test</b> to make the first one — for example "CG GK Mock 1: 50 questions, 45 minutes, −0.25".</div> :
        <div className="tbl-wrap"><table className="tbl stack"><thead><tr><th>Test</th><th>Questions from</th><th>Q / time</th><th>Marking</th><th>Window</th><th>Status</th><th></th></tr></thead><tbody>
          {tests.slice().reverse().map(T => { const w = testWindow(T), avail = poolFor(T.sources).length
            return <tr key={T.id}><td><b className="hi">{T.title}</b>{T.note && <div className="muted small hi">{T.note}</div>}</td>
              <td className="hi small">{T.quota ? T.sources.map(src => `${srcLabel([src])} ×${T.quota![src] ?? 0}`).join(', ') : srcLabel(T.sources) || '—'}</td>
              <td>{testSize(T)}{T.quota && <span className="tag">per subject</span>}{!T.quota && avail < T.count && <span className="tag bad">only {avail}</span>} · {T.mins} min</td>
              <td>+{T.marks}{T.negOn ? ` / −${T.neg}` : ' · no negative'}</td>
              <td className="small">{T.start || T.end ? `${fmtDT(T.start)} → ${fmtDT(T.end)}` : 'Always open'}</td>
              <td>{T.published ? <span className="tag">{w === 'live' ? 'Live' : w === 'upcoming' ? 'Upcoming' : 'Ended'}</span> : <span className="tag bad">Draft</span>}<div className="muted small">{T.fixed ? 'Same Q for all' : 'Random each time'} · {T.attempts ? `${T.attempts} attempt(s)` : 'unlimited'}</div></td>
              <td><div className="row gap wrap">
                <button className="btn sm" onClick={() => setEdit({ ...T })}><Icon name="edit" size={12} /> Edit</button>
                <button className="btn sm" onClick={() => save({ tests: tests.map(x => x.id === T.id ? { ...x, published: !x.published } : x) }, T.published ? 'Unpublished.' : 'Published — students can see it now.')}><Icon name={T.published ? 'eyeoff' : 'eye'} size={12} /> {T.published ? 'Unpublish' : 'Publish'}</button>
                <button className="btn sm" onClick={() => setResults(T)}><Icon name="medal" size={12} /> Results</button>
                <button className="btn sm" onClick={() => setEdit({ ...T, id: 't' + Date.now(), title: T.title + ' (copy)', published: false, created: new Date().toISOString() })}><Icon name="copy" size={12} /> Copy</button>
                <button className="btn sm danger" onClick={() => { if (armed !== T.id) { setArmed(T.id); return } save({ tests: tests.filter(x => x.id !== T.id) }, 'Test deleted.'); setArmed('') }}><Icon name="trash" size={12} /> {armed === T.id ? 'Sure?' : 'Delete'}</button>
              </div></td></tr> })}
        </tbody></table></div>}
    </Section>
    {results && <TestResults T={results} close={() => setResults(null)} flash={flash} setErr={setErr} />}
  </>
}
function TestEditor({ T: T0, onSave, onCancel }: { T: SeriesTest; onSave: (T: SeriesTest) => void; onCancel: () => void }) {
  const [T, setT] = useState<SeriesTest>(T0)
  const avail = useMemo(() => poolFor(T.sources).length, [T.sources])
  const perSrc = !!T.quota
  const quotaSum = T.sources.reduce((n, s) => n + (T.quota?.[s] ?? 0), 0)
  const up = (p: Partial<SeriesTest>) => setT(prev => {
    const n = { ...prev, ...p }
    if (n.quota) { const q: Record<string, number> = {}; for (const s of n.sources) q[s] = n.quota[s] ?? 10; n.quota = q; n.count = Object.values(q).reduce((a, b) => a + b, 0) }
    return n
  })
  const valid = T.title.trim() && T.sources.length && (perSrc ? quotaSum > 0 : T.count > 0) && T.mins > 0
  return <Section title={T0.title ? `Edit test: ${T0.title}` : 'New test'} icon="edit">
    <form className="panel" onSubmit={e => { e.preventDefault(); if (valid) onSave({ ...T, title: T.title.trim() }) }}>
      <div className="form-grid">
        <label style={{ gridColumn: '1 / -1' }}>Test name<input className="inp" required value={T.title} placeholder="e.g. CG GK Mock Test 1" onChange={e => up({ title: e.target.value })} /></label>
        <label style={{ gridColumn: '1 / -1' }}>Note for students (optional)<input className="inp" value={T.note ?? ''} placeholder="e.g. Rivers + waterfalls revision" onChange={e => up({ note: e.target.value })} /></label>
      </div>
      <label className="lf"><span>Start from a real Vyapam paper pattern (optional)</span>
        <select className="inp" value="" onChange={e => { const P = PATTERNS.find(x => x.id === e.target.value); if (P) setT(prev => ({ ...prev, sources: P.parts.map(x => x[0]), quota: Object.fromEntries(P.parts), count: P.parts.reduce((n, x) => n + x[1], 0), mins: P.mins, marks: 1, negOn: true, neg: 0.25, title: prev.title || P.hi })) }}>
          <option value="">— choose a pattern —</option>{PATTERNS.map(P => <option key={P.id} value={P.id}>{P.hi} ({P.note})</option>)}</select></label>
      <h3 className="h-sub"><Icon name="subjects" size={15} /> Questions from — tick whole subjects, or open a subject and tick only some topics</h3>
      <SourcePicker value={T.sources} onChange={v => up({ sources: v })} />
      {!!T.sources.length && <label className="toggle-row"><span className="tr-text"><b>Set how many questions from each subject / topic</b><span>Off = random mix from everything you ticked</span></span>
        <input type="checkbox" className="switch" checked={perSrc} onChange={e => up({ quota: e.target.checked ? {} : undefined })} /></label>}
      {perSrc && T.sources.length > 0 && <div className="quota-list">{T.sources.map(src => { const have = poolFor([src]).length, want = T.quota?.[src] ?? 0
        return <label key={src} className="quota-row"><span className="hi">{srcLabel([src])}</span><span className="muted small">{have} available</span>
          <input className="inp" type="number" min={0} max={have} value={want} onChange={e => up({ quota: { ...T.quota, [src]: Math.max(0, +e.target.value) } })} />
          {want > have && <span className="bad-txt small">only {have}</span>}</label> })}
        <p className="muted" style={{ margin: 0 }}>Total: <b>{testSize(T)}</b> questions{quotaSum > testSize(T) ? ` (you asked for ${quotaSum}, but some topics have fewer)` : ''}</p></div>}
      {!perSrc && <p className={avail < T.count ? 'bad-txt' : 'muted'}>{avail} questions available in your selection{avail < T.count ? ` — the test will have only ${avail}.` : '.'}</p>}
      <div className="form-grid">
        {!perSrc && <label>Number of questions<input className="inp" type="number" min={1} max={500} value={T.count} onChange={e => up({ count: +e.target.value })} /></label>}
        <label>Time (minutes)<input className="inp" type="number" min={1} max={600} value={T.mins} onChange={e => up({ mins: +e.target.value })} /></label>
        <label>Marks per correct answer<input className="inp" type="number" min={0.25} step={0.25} value={T.marks} onChange={e => up({ marks: +e.target.value })} /></label>
        <label>Attempts allowed (0 = unlimited)<input className="inp" type="number" min={0} max={20} value={T.attempts} onChange={e => up({ attempts: +e.target.value })} /></label>
      </div>
      <div className="toggles">
        <label className="toggle-row"><span className="tr-text"><b>Negative marking</b><span>Cut marks for every wrong answer</span></span><input type="checkbox" className="switch" checked={T.negOn} onChange={e => up({ negOn: e.target.checked })} /></label>
        {T.negOn && <label className="toggle-row"><span className="tr-text"><b>Marks cut per wrong answer</b><span>Usual: 0.25 (¼) or 0.33 (⅓)</span></span>
          <select className="inp" style={{ width: 110 }} value={T.neg} onChange={e => up({ neg: +e.target.value })}>{[0.25, 0.33, 0.5, 1].map(v => <option key={v} value={v}>−{v}</option>)}</select></label>}
        <label className="toggle-row"><span className="tr-text"><b>Same questions for everyone</b><span>Fair rank list. Off = new random set every attempt</span></span><input type="checkbox" className="switch" checked={T.fixed} onChange={e => up({ fixed: e.target.checked })} /></label>
        <label className="toggle-row"><span className="tr-text"><b>Show answers after submit</b><span>Off = students see only their marks</span></span><input type="checkbox" className="switch" checked={T.showAns} onChange={e => up({ showAns: e.target.checked })} /></label>
      </div>
      <div className="form-grid">
        <label>Opens at (optional)<input className="inp" type="datetime-local" value={toLocal(T.start)} onChange={e => up({ start: e.target.value ? new Date(e.target.value).toISOString() : undefined })} /></label>
        <label>Closes at (optional)<input className="inp" type="datetime-local" value={toLocal(T.end)} onChange={e => up({ end: e.target.value ? new Date(e.target.value).toISOString() : undefined })} /></label>
      </div>
      <label className="toggle-row"><span className="tr-text"><b>Publish now</b><span>Students see it on their Tests page</span></span><input type="checkbox" className="switch" checked={T.published} onChange={e => up({ published: e.target.checked })} /></label>
      <div className="row gap wrap"><button className="btn primary" disabled={!valid}><Icon name="check" size={14} /> Save test</button><button type="button" className="btn" onClick={onCancel}>Cancel</button>
        {!T.sources.length && <span className="muted small">Pick at least one subject or topic.</span>}</div>
    </form>
  </Section>
}
function TestResults({ T, close, flash, setErr }: { T: SeriesTest; close: () => void; flash: Flash; setErr: (e: string) => void }) {
  const [rows, setRows] = useState<AttemptRow[] | null>(null), [armed, setArmed] = useState(false)
  const load = () => attemptsFor(T.id).then(setRows).catch(e => setErr(e.message))
  useEffect(() => { load() }, [T.id]) // eslint-disable-line
  const avg = rows?.length ? (rows.reduce((a, r) => a + +r.marks, 0) / rows.length).toFixed(1) : '—'
  return <div className="cbt-modal" role="dialog" aria-modal="true"><div className="cbt-dialog" style={{ width: 'min(900px,100%)' }}>
    <h2>Results — <span className="hi">{T.title}</span></h2>
    <p className="muted">{rows ? `${rows.length} attempt(s) · average ${avg} / ${testSize(T) * T.marks}` : 'Loading…'}</p>
    {rows && !!rows.length && <div className="tbl-wrap"><table className="tbl stack"><thead><tr><th>#</th><th>Student</th><th>Marks</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Time</th><th>Date</th></tr></thead><tbody>
      {rows.map((r, i) => <tr key={r.id}><td>{i + 1}</td><td>{r.name}</td><td><b>{+r.marks}</b> / {+r.max_marks}</td><td>{r.correct}</td><td>{r.wrong}</td><td>{r.skipped}</td><td>{Math.floor(r.secs / 60)} min</td><td>{fmtDT(r.created_at)}</td></tr>)}
    </tbody></table></div>}
    <div className="row gap wrap"><button className="btn" onClick={close}>Close</button>
      {!!rows?.length && <button className="btn danger" onClick={async () => { if (!armed) { setArmed(true); return } try { await deleteAttempts(T.id); flash('All results of this test cleared.'); load() } catch (e) { setErr((e as Error).message) } setArmed(false) }}><Icon name="eraser" size={12} /> {armed ? 'Sure? This clears the rank list' : 'Clear results'}</button>}</div>
  </div></div>
}

// ================================================================ QUESTION BANK
type Draft = { id?: string; c: string; q: string; qe: string; o: string[]; a: number; x: string }
function QuestionAdmin({ flash, setErr }: { flash: Flash; setErr: (e: string) => void }) {
  const { content } = useCloud()
  const save = useSave(flash, setErr)
  const [sid, setSid] = useState('cg'), [cid, setCid] = useState(''), [q, setQ] = useState(''), [showHidden, setShowHidden] = useState(false)
  const [draft, setDraft] = useState<Draft | null>(null), [bulk, setBulk] = useState(false)
  const [page, setPage] = useState(0)
  const hidden = new Set(content.hidden ?? [])
  const all = allQuestions(true)
  const list = all.filter(x => (!sid || x.s === sid) && (!cid || x.c === cid) && (showHidden || !hidden.has(x.id)) && (!q || (x.q + ' ' + x.o.join(' ')).toLowerCase().includes(q.toLowerCase())))
  const PER = 40, pages = Math.ceil(list.length / PER)
  const s = subject(sid)
  const newDraft = (): Draft => ({ c: cid || `${sid}.${s?.chapters[0].id}`, q: '', qe: '', o: ['', '', '', ''], a: 0, x: '' })
  const submit = async (d: Draft) => {
    const ch = chapter(d.c)!; const base: Q = { id: d.id ?? 'x' + Date.now(), s: ch.s.id, c: d.c, q: d.q.trim(), qe: d.qe.trim(), o: d.o.map(o => o.trim()), a: d.a, x: d.x.trim() }
    const isCustom = (content.questions ?? []).some(x => x.id === base.id) || !d.id
    const ok = isCustom
      ? await save({ questions: d.id ? (content.questions ?? []).map(x => x.id === d.id ? base : x) : [...(content.questions ?? []), base] }, d.id ? 'Question updated.' : 'Question added.')
      : await save({ edits: { ...(content.edits ?? {}), [base.id]: base } }, 'Built-in question updated.')
    if (ok) setDraft(null)
  }
  return <>
    <Section title="Question bank" icon="list" sub={`${all.length - hidden.size} active questions (${(content.questions ?? []).length} added by you, ${Object.keys(content.edits ?? {}).length} edited, ${hidden.size} hidden). Edit or hide any question — tests and practice use your version.`}
      right={<div className="row gap wrap"><button className="btn" onClick={() => setBulk(!bulk)}><Icon name="import" size={14} /> Paste many</button><button className="btn primary" onClick={() => setDraft(newDraft())}><Icon name="add" size={14} /> Add question</button></div>}>
      <div className="panel"><div className="form-grid">
        <label>Subject<select className="inp" value={sid} onChange={e => { setSid(e.target.value); setCid(''); setPage(0) }}><option value="">All subjects</option>{SUBJECTS.map(x => <option key={x.id} value={x.id}>{x.hi} / {x.en}</option>)}</select></label>
        <label>Topic<select className="inp" value={cid} onChange={e => { setCid(e.target.value); setPage(0) }} disabled={!sid}><option value="">All topics</option>{s?.chapters.map(c => <option key={c.id} value={`${sid}.${c.id}`}>{c.hi}</option>)}</select></label>
        <label>Search<input className="inp" value={q} placeholder="Type a word from the question" onChange={e => { setQ(e.target.value); setPage(0) }} /></label>
        <label className="chk" style={{ alignSelf: 'end' }}><input type="checkbox" checked={showHidden} onChange={e => setShowHidden(e.target.checked)} /> Show hidden</label>
      </div><p className="muted small" style={{ margin: 0 }}>{list.length} questions match.</p></div>
      {bulk && <BulkAdd defChapter={cid || `${sid || 'cg'}.${(s ?? SUBJECTS[0]).chapters[0].id}`} onAdd={async qs => { if (await save({ questions: [...(content.questions ?? []), ...qs] }, `${qs.length} questions added.`)) setBulk(false) }} onCancel={() => setBulk(false)} />}
      {draft && <QForm d={draft} onSave={submit} onCancel={() => setDraft(null)} />}
      <div className="qlist">{list.slice(page * PER, page * PER + PER).map(x => { const isHidden = hidden.has(x.id), edited = !!content.edits?.[x.id]
        return <div key={x.id} className={`qrow ${isHidden ? 'off' : ''}`}>
          <div className="qrow-main"><b className="hi">{x.q}</b>
            <div className="qrow-opts hi">{x.o.map((o, j) => <span key={j} className={j === x.a ? 'right' : ''}>{L[j]}. {o}</span>)}</div>
            <span className="muted small">{chapter(x.c)?.c.hi} {x.custom && <span className="tag">yours</span>}{edited && <span className="tag">edited</span>}{isHidden && <span className="tag bad">hidden</span>}</span></div>
          <div className="row gap wrap">
            <button className="btn sm" onClick={() => setDraft({ id: x.id, c: x.c, q: x.q, qe: x.qe, o: [...x.o], a: x.a, x: x.x })}><Icon name="edit" size={12} /> Edit</button>
            {x.custom ? <button className="btn sm danger" onClick={() => save({ questions: (content.questions ?? []).filter(y => y.id !== x.id) }, 'Question deleted.')}><Icon name="trash" size={12} /> Delete</button>
              : <button className="btn sm" onClick={() => save({ hidden: isHidden ? (content.hidden ?? []).filter(h => h !== x.id) : [...(content.hidden ?? []), x.id] }, isHidden ? 'Question shown again.' : 'Question hidden from tests and practice.')}><Icon name={isHidden ? 'eye' : 'eyeoff'} size={12} /> {isHidden ? 'Show' : 'Hide'}</button>}
            {edited && <button className="btn sm ghost" onClick={() => { const e = { ...(content.edits ?? {}) }; delete e[x.id]; save({ edits: e }, 'Original question restored.') }}>Undo edit</button>}
          </div></div> })}</div>
      {pages > 1 && <div className="row gap wrap"><button className="btn sm" disabled={!page} onClick={() => setPage(page - 1)}>← Prev</button><span className="muted">Page {page + 1} of {pages}</span><button className="btn sm" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Next →</button></div>}
    </Section>
  </>
}
function QForm({ d: d0, onSave, onCancel }: { d: Draft; onSave: (d: Draft) => void; onCancel: () => void }) {
  const [d, setD] = useState<Draft>(d0)
  return <form className="panel qform" onSubmit={e => { e.preventDefault(); onSave(d) }}>
    <h3 className="h-sub"><Icon name="edit" size={15} /> {d0.id ? 'Edit question' : 'New question'}</h3>
    <label className="lf"><span>Topic</span><select className="inp" value={d.c} onChange={e => setD({ ...d, c: e.target.value })}>{SUBJECTS.map(s => <optgroup key={s.id} label={s.en}>{s.chapters.map(c => <option key={c.id} value={`${s.id}.${c.id}`}>{c.hi}</option>)}</optgroup>)}</select></label>
    <label className="lf"><span>Question (Hindi)</span><textarea className="inp" rows={3} required value={d.q} onChange={e => setD({ ...d, q: e.target.value })} /></label>
    <div className="form-grid">{d.o.map((o, j) => <label key={j}>Option {L[j]}<input className="inp" required value={o} onChange={e => { const n = [...d.o]; n[j] = e.target.value; setD({ ...d, o: n }) }} /></label>)}
      <label>Correct option<select className="inp" value={d.a} onChange={e => setD({ ...d, a: +e.target.value })}>{[0, 1, 2, 3].map(j => <option key={j} value={j}>{L[j]}</option>)}</select></label></div>
    <label className="lf"><span>Explanation (shown after answering)</span><input className="inp" value={d.x} onChange={e => setD({ ...d, x: e.target.value })} /></label>
    <div className="row gap wrap"><button className="btn primary"><Icon name="check" size={14} /> Save</button><button type="button" className="btn" onClick={onCancel}>Cancel</button></div>
  </form>
}

// ================================================================ STUDENTS
function StudentsAdmin({ flash, setErr }: { flash: Flash; setErr: (e: string) => void }) {
  const { content } = useCloud()
  const [rows, setRows] = useState<StudentRow[] | null>(null)
  const load = () => adminList().then(setRows).catch(e => setErr(e.message))
  useEffect(() => { load() }, []) // eslint-disable-line
  const students = (rows ?? []).filter(r => r.role === 'student')
  const active = students.filter(r => r.summary?.answered)
  return <>
    <div className="kpi-row">
      <div className="kpi kpi-blue"><div className="kpi-top"><span className="kpi-label">Students</span><span className="kpi-ic"><Icon name="users" size={15} /></span></div><div className="kpi-val">{students.length}</div><div className="kpi-sub">{active.length} have started</div></div>
      <div className="kpi kpi-violet"><div className="kpi-top"><span className="kpi-label">Tests taken</span><span className="kpi-ic"><Icon name="tests" size={15} /></span></div><div className="kpi-val">{students.reduce((a, r) => a + (r.summary?.tests ?? 0), 0)}</div><div className="kpi-sub">by all students</div></div>
      <div className="kpi kpi-orange"><div className="kpi-top"><span className="kpi-label">Class accuracy</span><span className="kpi-ic"><Icon name="target" size={15} /></span></div><div className="kpi-val">{active.length ? Math.round(active.reduce((a, r) => a + (r.summary?.acc ?? 0), 0) / active.length) + '%' : '—'}</div><div className="kpi-sub">average of students</div></div>
      <div className="kpi kpi-red"><div className="kpi-top"><span className="kpi-label">Question bank</span><span className="kpi-ic"><Icon name="list" size={15} /></span></div><div className="kpi-val">{allQuestions().length}</div><div className="kpi-sub">{(content.tests ?? []).length} test series</div></div>
    </div>
    <Section title="Class weak subjects" icon="chart">
      <div className="panel">{SUBJECTS.map(s => { const vals = active.map(r => r.summary?.bySubject?.[s.id]).filter((v): v is number => typeof v === 'number'); const v = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null
        return <div key={s.id} className="hbar"><span>{s.en}</span><div className={`progress-line ${v == null ? '' : v < 50 ? 'low' : v < 75 ? 'mid' : ''}`}><div style={{ width: `${v ?? 0}%` }} /></div><span className="n">{v == null ? '—' : v + '%'}</span></div> })}</div>
    </Section>
    <Section title="Students" icon="users" right={<button className="btn sm" onClick={load}><Icon name="sync" size={12} /> Refresh</button>}>
      {!rows ? <div className="empty">Loading…</div> : !students.length ? <div className="empty">No students yet — create the first one below.</div> :
        <div className="tbl-wrap"><table className="tbl stack admin-tbl"><thead><tr><th>Name</th><th>Username</th><th>Accuracy</th><th>Seen</th><th>Tests</th><th>Best</th><th>Mistakes</th><th>Last</th><th></th></tr></thead><tbody>
          {students.map(r => <StudentLine key={r.id} r={r} onDone={m => { flash(m); load() }} onErr={setErr} />)}
        </tbody></table></div>}
    </Section>
    <CreateStudent onDone={m => { flash(m); load() }} />
  </>
}
const ago = (d: string) => { const m = Math.round((Date.now() - new Date(d).getTime()) / 60000); return m < 2 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago` }
function DevicesAdmin({ flash, setErr }: { flash: Flash; setErr: (e: string) => void }) {
  const { content, me } = useCloud()
  const [rows, setRows] = useState<DeviceRow[] | null>(null)
  const [people, setPeople] = useState<StudentRow[]>([])
  const [busy, setBusy] = useState('')
  const [onlyMulti, setOnlyMulti] = useState(true)
  const one = !!content.settings?.oneDevice
  const load = () => Promise.all([adminDevices(), adminList()]).then(([d, p]) => { setRows(d); setPeople(p) }).catch(e => setErr(e.message))
  useEffect(() => { load() }, []) // eslint-disable-line
  const byUser = useMemo(() => {
    const m = new Map<string, DeviceRow[]>()
    for (const r of rows ?? []) m.set(r.user_id, [...(m.get(r.user_id) ?? []), r])
    return [...m.entries()].map(([id, ds]) => ({ id, ds, p: people.find(x => x.id === id) }))
      .filter(x => x.p?.role !== 'admin')
      .sort((a, b) => b.ds.length - a.ds.length || (a.p?.full_name ?? '').localeCompare(b.p?.full_name ?? ''))
  }, [rows, people])
  const multi = byUser.filter(x => x.ds.length > 1)
  const shown = onlyMulti ? multi : byUser
  const setOne = async (v: boolean) => {
    try { await saveContent({ settings: { ...(getCloud().content.settings ?? {}), oneDevice: v } }); flash(v ? 'One-device rule is ON — a new login logs the student out of the old device.' : 'One-device rule is OFF') } catch (e) { setErr((e as Error).message) }
  }
  const out = async (uid: string, keep: string | undefined, label: string) => {
    setBusy(uid)
    try { const n = await adminLogoutDevices(uid, keep); flash(`${label}: ${n} device${n === 1 ? '' : 's'} logged out`); await load() } catch (e) { setErr((e as Error).message) } finally { setBusy('') }
  }
  return <>
    <div className="kpi-row">
      <div className="kpi kpi-blue"><div className="kpi-top"><span className="kpi-label">Students logged in</span><span className="kpi-ic"><Icon name="users" size={15} /></span></div><div className="kpi-val">{rows ? byUser.length : '—'}</div><div className="kpi-sub">used the site in the last 30 days</div></div>
      <div className="kpi kpi-red"><div className="kpi-top"><span className="kpi-label">On 2+ devices</span><span className="kpi-ic"><Icon name="laptop" size={15} /></span></div><div className="kpi-val">{rows ? multi.length : '—'}</div><div className="kpi-sub">possible account sharing</div></div>
    </div>
    <Section title="One device per student" icon="key">
      <div className="panel">
        <label className="toggle-row"><span className="tr-text"><b>Allow only one device per student</b><span>When a student logs in on a new phone or computer, the old one is logged out within a minute (it shows a message). Only this website — typing-website logins are not touched. Admins are never limited.</span></span><input type="checkbox" className="switch" checked={one} onChange={e => setOne(e.target.checked)} /></label>
      </div>
    </Section>
    <Section title="Logged-in devices" icon="laptop" right={<div className="row gap"><label className="row gap small"><input type="checkbox" checked={onlyMulti} onChange={e => setOnlyMulti(e.target.checked)} /> Only 2+ devices</label><button className="btn sm" onClick={load}><Icon name="sync" size={12} /> Refresh</button></div>}>
      {!rows ? <div className="empty">Loading…</div> : !shown.length ? <div className="empty">{onlyMulti ? 'No student is logged in on more than one device.' : 'No student has logged in yet.'}</div> :
        <div className="dev-list">{shown.map(({ id, ds, p }) => <div key={id} className={`panel dev-card ${ds.length > 1 ? 'warn' : ''}`}>
          <div className="row gap wrap" style={{ justifyContent: 'space-between' }}>
            <div><b>{p?.full_name ?? 'Unknown'}</b> <span className="muted small">{p?.username}</span>{p?.batch && <span className="tag">{p.batch}</span>} {ds.length > 1 && <span className="tag bad">{ds.length} devices</span>}</div>
            <div className="row gap wrap">
              {ds.length > 1 && <button className="btn sm" disabled={busy === id} onClick={() => out(id, ds[0].session_id, p?.username ?? 'Student')}><Icon name="logout" size={12} /> Keep latest, log out others</button>}
              <button className="btn sm danger" disabled={busy === id || id === me?.id} onClick={() => { if (confirm(`Log ${p?.full_name ?? 'this student'} out of every device on this site?`)) out(id, undefined, p?.username ?? 'Student') }}><Icon name="logout" size={12} /> Log out all</button>
            </div>
          </div>
          <div className="tbl-wrap"><table className="tbl stack"><thead><tr><th>Device</th><th>IP address</th><th>Logged in</th><th>Last active</th><th></th></tr></thead><tbody>
            {ds.map(d => <tr key={d.session_id}><td>{deviceName(d.ua)}</td><td>{d.ip ?? '—'}</td><td>{fmtDT(d.created_at)}</td><td>{ago(d.last_seen)}</td>
              <td>{d.active && <span className="tag">{one ? 'allowed device' : 'latest login'}</span>}</td></tr>)}
          </tbody></table></div>
        </div>)}</div>}
      <p className="muted small" style={{ marginTop: 8 }}>A device appears after the student opens this site on it. Same IP on two devices usually means the same house or Wi-Fi; very different places at the same time usually means the account is shared.</p>
    </Section>
  </>
}
function StudentLine({ r, onDone, onErr }: { r: StudentRow; onDone: (m: string) => void; onErr: (e: string) => void }) {
  const [armed, setArmed] = useState(false)
  const s = r.summary ?? {}
  const act = async (f: () => Promise<unknown>, m: string) => { try { await f(); onDone(m) } catch (e) { onErr((e as Error).message) } }
  return <tr className={r.active ? '' : 'off'}>
    <td><b>{r.full_name}</b>{r.batch && <span className="tag">{r.batch}</span>}{!r.active && <span className="tag bad">disabled</span>}</td>
    <td>{r.username}</td><td>{s.acc == null ? '—' : s.acc + '%'}</td><td>{s.seen ?? 0}</td><td>{s.tests ?? 0}</td><td>{s.best ? s.best + '%' : '—'}</td><td>{s.mistakes ?? 0}</td><td>{fmt(r.updated_at)}</td>
    <td><div className="row gap wrap">
      <button className="btn sm" onClick={() => { const pw = prompt(`New password for ${r.username} (6+ characters):`); if (pw && pw.length >= 6) act(() => adminSetPassword(r.id, pw), `Password changed for ${r.username}: ${pw}`) }}><Icon name="key" size={12} /> Password</button>
      <button className="btn sm" onClick={() => act(() => adminSetActive(r, !r.active), `${r.username} ${r.active ? 'disabled' : 'enabled'}`)}><Icon name={r.active ? 'disable' : 'ok'} size={12} /> {r.active ? 'Disable' : 'Enable'}</button>
      <button className="btn sm danger" onClick={() => { if (!armed) { setArmed(true); return } act(() => adminResetProgress(r.id), `Progress cleared for ${r.username}`); setArmed(false) }}><Icon name="eraser" size={12} /> {armed ? 'Sure?' : 'Reset progress'}</button>
    </div></td></tr>
}
function CreateStudent({ onDone }: { onDone: (m: string) => void }) {
  const [f, setF] = useState({ full_name: '', username: '', password: '', batch: '', phone: '' })
  const [busy, setBusy] = useState(false), [err, setErr] = useState('')
  const sub = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr('')
    try { await adminCreate(f); onDone(`Account created — username: ${f.username}, password: ${f.password}. Works on the typing website too.`); setF({ full_name: '', username: '', password: '', batch: '', phone: '' }) }
    catch (x) { setErr((x as Error).message) } finally { setBusy(false) }
  }
  const field = (k: keyof typeof f, label: string, extra: Record<string, unknown> = {}) => <label>{label}<input className="inp" value={f[k]} onChange={e => setF({ ...f, [k]: k === 'username' ? e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, '') : e.target.value })} {...extra} /></label>
  return <Section title="Create a student account" icon="adduser" sub="The same username and password also work on the typing website.">
    <form className="panel" onSubmit={sub}>
      <div className="form-grid">{field('full_name', 'Full name', { required: true })}{field('username', 'Username', { required: true, autoCapitalize: 'off' })}{field('password', 'Password (6+)', { required: true, minLength: 6 })}{field('batch', 'Batch (optional)')}{field('phone', 'Phone (optional)', { inputMode: 'tel' })}</div>
      {err && <p className="bad-txt">{err}</p>}
      <div><button className="btn primary" disabled={busy}><Icon name="adduser" size={14} /> {busy ? 'Creating…' : 'Create account'}</button></div>
    </form></Section>
}

// ================================================================ SETTINGS, NOTICE, NOTES
function SettingsAdmin({ flash, setErr }: { flash: Flash; setErr: (e: string) => void }) {
  const { content } = useCloud()
  const save = useSave(flash, setErr)
  const st = content.settings ?? {}
  const [S, setS] = useState({ mockMinsPerQ: st.mockMinsPerQ ?? 1.35, chapterMinsPerQ: st.chapterMinsPerQ ?? 1, mockNegOn: st.mockNegOn ?? true, mockNeg: st.mockNeg ?? 0.25 })
  const [notice, setNotice] = useState(content.notice ?? '')
  const [examDate, setExamDate] = useState(content.examDate ?? '2027-01-10')
  const [examName, setExamName] = useState(content.examName ?? 'CGSSB संयुक्त भर्ती परीक्षा — सहायक ग्रेड-3, DEO, स्टेनो')
  const [nt, setNt] = useState({ c: 'cg.intro', t: '', p: '' })
  const [armed, setArmed] = useState('')
  return <>
    <Section title="Timing and marking for built-in tests" icon="timer" sub="Applies to the full mock, mini mock, subject tests and chapter tests. Your own test series have their own settings.">
      <div className="panel">
        <div className="form-grid">
          <label>Minutes per question — mock & subject tests<input className="inp" type="number" step={0.05} min={0.25} max={5} value={S.mockMinsPerQ} onChange={e => setS({ ...S, mockMinsPerQ: +e.target.value })} /></label>
          <label>Minutes per question — chapter tests<input className="inp" type="number" step={0.05} min={0.25} max={5} value={S.chapterMinsPerQ} onChange={e => setS({ ...S, chapterMinsPerQ: +e.target.value })} /></label>
        </div>
        <p className="muted small">100-question mock = {Math.round(100 * S.mockMinsPerQ)} minutes. (CGSSB paper: 2 h 15 min ≈ 1.35 min per question.)</p>
        <div className="toggles">
          <label className="toggle-row"><span className="tr-text"><b>Negative marking in built-in tests</b><span>Cut marks for wrong answers in mocks and subject/chapter tests</span></span><input type="checkbox" className="switch" checked={S.mockNegOn} onChange={e => setS({ ...S, mockNegOn: e.target.checked })} /></label>
          {S.mockNegOn && <label className="toggle-row"><span className="tr-text"><b>Marks cut per wrong answer</b></span><select className="inp" style={{ width: 110 }} value={S.mockNeg} onChange={e => setS({ ...S, mockNeg: +e.target.value })}>{[0.25, 0.33, 0.5, 1].map(v => <option key={v} value={v}>−{v}</option>)}</select></label>}
        </div>
        <div><button className="btn primary" onClick={() => save({ settings: S }, 'Timing and marking saved.')}><Icon name="check" size={14} /> Save</button></div>
      </div>
    </Section>
    <Section title="Notice and exam date" icon="notice" sub="Shown at the top of every student's home page.">
      <div className="panel">
        <label className="lf"><span>Notice (leave empty to hide)</span><textarea className="inp" rows={3} value={notice} onChange={e => setNotice(e.target.value)} /></label>
        <div className="form-grid"><label>Exam name<input className="inp" value={examName} onChange={e => setExamName(e.target.value)} /></label><label>Exam date<input className="inp" type="date" value={examDate} onChange={e => setExamDate(e.target.value)} /></label></div>
        <div><button className="btn primary" onClick={() => save({ notice, examDate, examName }, 'Notice and exam date saved.')}><Icon name="check" size={14} /> Save</button></div>
      </div>
    </Section>
    <Section title="Add a notes topic" icon="read">
      <form className="panel" onSubmit={e => { e.preventDefault(); const pts = nt.p.split('\n').map(x => x.trim()).filter(Boolean); if (!pts.length) return; save({ notes: [...(content.notes ?? []), { id: 'n' + Date.now(), c: nt.c, t: nt.t.trim(), pts }] }, 'Notes topic added.'); setNt({ ...nt, t: '', p: '' }) }}>
        <label className="lf"><span>Chapter</span><select className="inp" value={nt.c} onChange={e => setNt({ ...nt, c: e.target.value })}>{SUBJECTS.map(s => <optgroup key={s.id} label={s.en}>{s.chapters.map(c => <option key={c.id} value={`${s.id}.${c.id}`}>{c.hi}</option>)}</optgroup>)}</select></label>
        <label className="lf"><span>Topic title</span><input className="inp" required value={nt.t} onChange={e => setNt({ ...nt, t: e.target.value })} /></label>
        <label className="lf"><span>Points — one per line</span><textarea className="inp" rows={5} required value={nt.p} onChange={e => setNt({ ...nt, p: e.target.value })} /></label>
        <div><button className="btn primary"><Icon name="add" size={14} /> Add topic</button></div>
      </form>
      {!!content.notes?.length && <div className="panel">{content.notes.map(x => <div key={x.id} className="row between gap" style={{ borderBottom: '1px dashed var(--line)', padding: '8px 0' }}><span className="hi">{x.t}<span className="muted small"> · {chapter(x.c)?.c.hi} · {x.pts.length} points</span></span>
        <button className="btn sm danger" onClick={() => { if (armed !== x.id) { setArmed(x.id); return } save({ notes: (content.notes ?? []).filter(y => y.id !== x.id) }, 'Topic deleted.'); setArmed('') }}>{armed === x.id ? 'Sure?' : 'Delete'}</button></div>)}</div>}
    </Section>
  </>
}

// ================================================================ PASTE PARSER UI (shared)
const PASTE_HELP = `1. प्रश्न का पाठ…
(A) विकल्प 1
(B) विकल्प 2
(C) विकल्प 3
(D) विकल्प 4
उत्तर: B
व्याख्या: (वैकल्पिक)`
function PasteBox({ onParsed, withKey = true }: { onParsed: (qs: PyqQ[], note: string) => void; withKey?: boolean }) {
  const [text, setText] = useState(''), [key, setKey] = useState('')
  const read = () => {
    const { qs, skipped } = parseQuestions(text), k = parseKey(key)
    const out = qs.map((q, i) => { const n = q.n ?? i + 1; return { q: q.q, o: q.o, a: k[n] ?? q.a, ...(q.x ? { x: q.x } : {}) } })
    const noAns = out.filter(q => q.a < 0).length
    onParsed(out, `Read ${out.length} questions${skipped ? `, ${skipped} blocks could not be read (check their options)` : ''}${noAns ? `, ${noAns} without an answer — set them below or paste the answer key` : ''}.`)
  }
  return <div className="panel">
    <label className="lf"><span>Paste questions (from a PDF/Word/website). Numbered questions with (A)–(D), (a)–(d), (अ)–(द) or (क)–(घ) options all work.</span>
      <textarea className="inp hi" rows={10} value={text} placeholder={PASTE_HELP} onChange={e => setText(e.target.value)} /></label>
    {withKey && <label className="lf"><span>Answer key (optional) — e.g. <code>1-B 2-C 3-A</code> or one per line</span><textarea className="inp" rows={2} value={key} onChange={e => setKey(e.target.value)} /></label>}
    <div className="row gap wrap"><button type="button" className="btn primary" disabled={!text.trim()} onClick={read}><Icon name="magic" size={14} /> Read questions</button></div>
  </div>
}
function BulkAdd({ defChapter, onAdd, onCancel }: { defChapter: string; onAdd: (qs: Q[]) => void; onCancel: () => void }) {
  const [c, setC] = useState(defChapter), [qs, setQs] = useState<PyqQ[]>([]), [note, setNote] = useState('')
  const ok = qs.filter(q => q.a >= 0)
  return <div className="panel qform">
    <h3 className="h-sub"><Icon name="import" size={15} /> Paste many questions into one topic</h3>
    <label className="lf"><span>Topic</span><select className="inp" value={c} onChange={e => setC(e.target.value)}>{SUBJECTS.map(s => <optgroup key={s.id} label={s.en}>{s.chapters.map(ch => <option key={ch.id} value={`${s.id}.${ch.id}`}>{ch.hi}</option>)}</optgroup>)}</select></label>
    <PasteBox onParsed={(q, n) => { setQs(q); setNote(n) }} />
    {note && <p className="muted small">{note}</p>}
    {!!qs.length && <QAnswerList qs={qs} setQs={setQs} />}
    <div className="row gap wrap"><button className="btn primary" disabled={!ok.length} onClick={() => { const sid = c.split('.')[0], base = Date.now(); onAdd(ok.map((q, i) => ({ id: `x${base}_${i}`, s: sid, c, q: q.q, qe: '', o: q.o, a: q.a, x: q.x ?? '' }))) }}><Icon name="check" size={14} /> Add {ok.length} questions</button>
      <button className="btn" onClick={onCancel}>Cancel</button></div>
  </div>
}
function QAnswerList({ qs, setQs }: { qs: PyqQ[]; setQs: (q: PyqQ[]) => void }) {
  const [page, setPage] = useState(0), PER = 20, pages = Math.ceil(qs.length / PER)
  const upd = (i: number, p: Partial<PyqQ>) => setQs(qs.map((q, j) => j === i ? { ...q, ...p } : q))
  return <>
    <div className="qlist">{qs.slice(page * PER, page * PER + PER).map((x, k) => { const i = page * PER + k
      return <div key={i} className={`qrow ${x.a < 0 ? 'off' : ''}`}>
        <div className="qrow-main"><b className="hi">{i + 1}. {x.q}</b>
          <div className="qrow-opts hi">{x.o.map((o, j) => <span key={j} className={j === x.a ? 'right' : ''}>{L[j]}. {o}</span>)}</div>
          {x.x && <span className="muted small hi">{x.x}</span>}</div>
        <div className="row gap wrap"><select className="inp" value={x.a} onChange={e => upd(i, { a: +e.target.value })}><option value={-1}>Answer?</option>{[0, 1, 2, 3].map(j => <option key={j} value={j}>{L[j]}</option>)}</select>
          <button className="btn sm danger" onClick={() => setQs(qs.filter((_, j) => j !== i))}><Icon name="trash" size={12} /></button></div>
      </div> })}</div>
    {pages > 1 && <div className="row gap wrap"><button className="btn sm" disabled={!page} onClick={() => setPage(page - 1)}>← Prev</button><span className="muted">Page {page + 1} of {pages}</span><button className="btn sm" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Next →</button></div>}
  </>
}

// ================================================================ PYQ PAPERS
const EXAMS = ['CGSSB (व्यापम)', 'पटवारी', 'ग्रामीण कृषि विस्तार अधिकारी (RAEO)', 'ADEO', 'छात्रावास अधीक्षक', 'सहायक ग्रेड-3', 'शिक्षक / सहायक शिक्षक', 'आरक्षक (पुलिस)', 'CGPSC', 'अन्य']
function PyqAdmin({ flash, setErr }: { flash: Flash; setErr: (e: string) => void }) {
  const [list, setList] = useState<Pyq[] | null>(null), [edit, setEdit] = useState<Pyq | null>(null)
  const load = () => pyqList().then(setList).catch(e => setErr(e.message))
  useEffect(() => { load() }, [])
  const blank = (): Pyq => ({ id: '', title: '', exam: EXAMS[0], year: new Date().getFullYear(), note: '', pdf_path: null, qcount: 0, mins: 120, marks: 1, neg_on: true, neg: 0.25, published: false, questions: [] })
  const open = async (p: Pyq) => { try { setEdit(await pyqGet(p.id)) } catch (e) { setErr((e as Error).message) } }
  if (edit) return <PyqEditor P={edit} flash={flash} setErr={setErr} close={() => { setEdit(null); load() }} />
  return <Section title="Previous year papers (PYQ)" icon="passage" sub="Upload the paper PDF so students can read it, and paste its questions + answer key so they can attempt it as a timed test with rank list."
    right={<button className="btn primary" onClick={() => setEdit(blank())}><Icon name="add" size={14} /> Add paper</button>}>
    {!list ? <p className="muted">Loading…</p> : !list.length ? <div className="empty"><Icon name="info" /> No papers yet. Click “Add paper”.</div> :
      <div className="tbl-wrap"><table className="tbl stack"><thead><tr><th>Paper</th><th>Exam</th><th>Year</th><th>PDF</th><th>Online test</th><th>Status</th><th></th></tr></thead><tbody>
        {list.map(p => <tr key={p.id}><td data-l="Paper"><b className="hi">{p.title}</b></td><td data-l="Exam" className="hi">{p.exam}</td><td data-l="Year">{p.year ?? '—'}</td>
          <td data-l="PDF">{p.pdf_path ? '✓' : '—'}</td><td data-l="Online test">{p.qcount ? `${p.qcount} Q · ${p.mins} min` : '—'}</td>
          <td data-l="Status">{p.published ? <span className="tag ok">Published</span> : <span className="tag">Draft</span>}</td>
          <td><div className="row gap wrap"><button className="btn sm" onClick={() => open(p)}><Icon name="edit" size={12} /> Edit</button>
            <button className="btn sm" onClick={async () => { try { await pyqSave({ id: p.id, title: p.title, published: !p.published }); load() } catch (e) { setErr((e as Error).message) } }}>{p.published ? 'Unpublish' : 'Publish'}</button>
            <button className="btn sm danger" onClick={async () => { if (!confirm(`Delete “${p.title}” and its PDF? This cannot be undone.`)) return; try { await pyqDelete(p); flash('Paper deleted.'); load() } catch (e) { setErr((e as Error).message) } }}><Icon name="trash" size={12} /></button></div></td></tr>)}
      </tbody></table></div>}
  </Section>
}
function PyqEditor({ P, flash, setErr, close }: { P: Pyq; flash: Flash; setErr: (e: string) => void; close: () => void }) {
  const [p, setP] = useState<Pyq>(P), [qs, setQs] = useState<PyqQ[]>(P.questions ?? []), [note, setNote] = useState(''), [busy, setBusy] = useState(''), [mode, setMode] = useState<'replace' | 'append'>('replace')
  const [taken, setTaken] = useState(0)
  useEffect(() => { if (P.id) attemptsOf('pyq:' + P.id).then(r => setTaken(r.length)).catch(() => {}) }, [P.id])
  const persist = async (extra: Partial<Pyq> = {}) => {
    const { questions: _q, ...rest } = p; void _q
    const saved = await pyqSave({ ...rest, ...extra, id: p.id || undefined, questions: qs })
    setP({ ...saved, questions: qs }); return saved
  }
  const save = async () => { if (!p.title.trim()) { setErr('Give the paper a title.'); return } setBusy('save'); try { await persist(); flash('Paper saved.') } catch (e) { setErr((e as Error).message) } setBusy('') }
  const upload = async (f: File | undefined) => {
    if (!f) return; if (!p.title.trim()) { setErr('Type the paper title first, then choose the PDF.'); return }
    setBusy('pdf'); try { const saved = p.id ? p : await persist(); const path = await pyqUploadPdf(saved.id, f); await pyqSave({ id: saved.id, title: saved.title, pdf_path: path }); setP(x => ({ ...x, id: saved.id, pdf_path: path })); flash('PDF uploaded.') } catch (e) { setErr((e as Error).message) } setBusy('')
  }
  const withAns = qs.filter(q => q.a >= 0).length
  return <Section title={P.id ? 'Edit paper' : 'Add paper'} icon="passage" right={<button className="btn" onClick={close}><Icon name="back" size={14} /> Back to papers</button>}>
    <div className="panel"><div className="form-grid">
      <label>Title<input className="inp hi" value={p.title} placeholder="जैसे: पटवारी भर्ती परीक्षा 2023" onChange={e => setP({ ...p, title: e.target.value })} /></label>
      <label>Exam<input className="inp hi" list="pyq-exams" value={p.exam} onChange={e => setP({ ...p, exam: e.target.value })} /><datalist id="pyq-exams">{EXAMS.map(x => <option key={x} value={x} />)}</datalist></label>
      <label>Year<input className="inp" type="number" value={p.year ?? ''} onChange={e => setP({ ...p, year: e.target.value ? +e.target.value : null })} /></label>
      <label>Note (shift, date…)<input className="inp hi" value={p.note} onChange={e => setP({ ...p, note: e.target.value })} /></label>
      <label>Minutes<input className="inp" type="number" min={1} value={p.mins} onChange={e => setP({ ...p, mins: +e.target.value })} /></label>
      <label>Marks per question<input className="inp" type="number" step={0.25} min={0.25} value={p.marks} onChange={e => setP({ ...p, marks: +e.target.value })} /></label>
      <label className="chk" style={{ alignSelf: 'end' }}><input type="checkbox" checked={p.neg_on} onChange={e => setP({ ...p, neg_on: e.target.checked })} /> Negative marking</label>
      {p.neg_on && <label>Minus per wrong<select className="inp" value={p.neg} onChange={e => setP({ ...p, neg: +e.target.value })}>{[0.25, 0.33, 0.5, 1].map(n => <option key={n} value={n}>−{n}</option>)}</select></label>}
      <label className="chk" style={{ alignSelf: 'end' }}><input type="checkbox" checked={p.published} onChange={e => setP({ ...p, published: e.target.checked })} /> Published (students can see it)</label>
    </div></div>
    <div className="panel">
      <h3 className="h-sub"><Icon name="upload" size={15} /> Question paper PDF</h3>
      <div className="row gap wrap">{p.pdf_path ? <><span className="tag ok">PDF uploaded</span><button className="btn sm" onClick={async () => window.open(await pyqPdfUrl(p.pdf_path!), '_blank', 'noopener')}><Icon name="eye" size={12} /> View</button></> : <span className="muted">No PDF yet.</span>}
        <label className="btn sm"><Icon name="upload" size={12} /> {busy === 'pdf' ? 'Uploading…' : p.pdf_path ? 'Replace PDF' : 'Choose PDF'}<input type="file" accept="application/pdf,image/*" hidden onChange={e => upload(e.target.files?.[0])} /></label></div>
      <p className="muted small" style={{ margin: 0 }}>Up to 50 MB. Students open it inside the site.</p>
    </div>
    <div className="panel">
      <h3 className="h-sub"><Icon name="tests" size={15} /> Online test — {qs.length} questions, {withAns} with answers</h3>
      {taken > 0 && <p className="notice small">{taken} attempts already exist. Changing questions now makes old scores not comparable.</p>}
      <div className="seg" style={{ alignSelf: 'flex-start' }}><button className={mode === 'replace' ? 'on' : ''} onClick={() => setMode('replace')}>Replace questions</button><button className={mode === 'append' ? 'on' : ''} onClick={() => setMode('append')}>Add to the end</button></div>
    </div>
    <PasteBox onParsed={(q, n) => { setQs(mode === 'append' ? [...qs, ...q] : q); setNote(n) }} />
    {note && <p className="muted small">{note}</p>}
    {!!qs.length && <QAnswerList qs={qs} setQs={setQs} />}
    <div className="row gap wrap"><button className="btn primary" disabled={busy === 'save'} onClick={save}><Icon name="check" size={14} /> {busy === 'save' ? 'Saving…' : 'Save paper'}</button><button className="btn" onClick={close}>Close</button></div>
  </Section>
}
