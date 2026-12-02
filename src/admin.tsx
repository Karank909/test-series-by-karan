import { useEffect, useState } from 'react'
import { SUBJECTS, subject } from './data'
import type { Q } from './data/types'
import { adminCreate, adminList, adminResetProgress, adminSetActive, adminSetPassword, saveContent, useCloud, type StudentRow } from './lib/cloud'
import { allQuestions } from './lib/engine'
import { Icon, PageHead, Section } from './components/ui'

const fmt = (d: string | null) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—'
const L = 'ABCD'

export function Admin() {
  const { content } = useCloud()
  const [rows, setRows] = useState<StudentRow[] | null>(null)
  const [err, setErr] = useState('')
  const [msg, setMsg] = useState('')
  const [tab, setTab] = useState<'students' | 'content'>('students')
  const load = () => adminList().then(setRows).catch(e => setErr(e.message))
  useEffect(() => { load() }, [])
  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(''), 6000) }
  const students = (rows ?? []).filter(r => r.role === 'student')
  const active = students.filter(r => r.summary?.answered)
  return (
    <div className="page">
      <PageHead title="Admin panel" sub="Students share one account with Typing by Karan. Here you see their test-series progress and manage questions and notes." icon="admin" />
      {msg && <div className="day-note done"><Icon name="ok" size={14} /> {msg}</div>}
      {err && <div className="notice"><span className="badge-ic tone-red"><Icon name="bad" /></span><div><b>Error</b><p>{err}</p></div></div>}
      <div className="seg" style={{ alignSelf: 'flex-start' }}>
        <button className={tab === 'students' ? 'on' : ''} onClick={() => setTab('students')}><Icon name="users" size={14} />Students</button>
        <button className={tab === 'content' ? 'on' : ''} onClick={() => setTab('content')}><Icon name="edit" size={14} />Questions, notes & notice</button>
      </div>

      {tab === 'students' && <>
        <div className="kpi-row">
          <div className="kpi kpi-blue"><div className="kpi-top"><span className="kpi-label">Students</span><span className="kpi-ic"><Icon name="users" size={15} /></span></div><div className="kpi-val">{students.length}</div><div className="kpi-sub">{active.length} have started</div></div>
          <div className="kpi kpi-violet"><div className="kpi-top"><span className="kpi-label">Tests taken</span><span className="kpi-ic"><Icon name="tests" size={15} /></span></div><div className="kpi-val">{students.reduce((a, r) => a + (r.summary?.tests ?? 0), 0)}</div><div className="kpi-sub">by all students</div></div>
          <div className="kpi kpi-orange"><div className="kpi-top"><span className="kpi-label">Class accuracy</span><span className="kpi-ic"><Icon name="target" size={15} /></span></div><div className="kpi-val">{active.length ? Math.round(active.reduce((a, r) => a + (r.summary?.acc ?? 0), 0) / active.length) + '%' : '—'}</div><div className="kpi-sub">average of students</div></div>
          <div className="kpi kpi-red"><div className="kpi-top"><span className="kpi-label">Question bank</span><span className="kpi-ic"><Icon name="list" size={15} /></span></div><div className="kpi-val">{allQuestions().length}</div><div className="kpi-sub">{(content.questions ?? []).length} added by you</div></div>
        </div>
        <Section title="Class weak subjects" icon="chart">
          <div className="panel">{SUBJECTS.map(s => { const vals = active.map(r => r.summary?.bySubject?.[s.id]).filter((v): v is number => typeof v === 'number'); const v = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null
            return <div key={s.id} className="hbar"><span>{s.en}</span><div className={`progress-line ${v == null ? '' : v < 50 ? 'low' : v < 75 ? 'mid' : ''}`}><div style={{ width: `${v ?? 0}%` }} /></div><span className="n">{v == null ? '—' : v + '%'}</span></div> })}</div>
        </Section>
        <Section title="Students" icon="users" right={<button className="btn sm" onClick={load}><Icon name="sync" size={12} /> Refresh</button>}>
          {!rows ? <div className="empty">Loading…</div> : !students.length ? <div className="empty">No students yet — create the first one below (you can make one for yourself too).</div> :
            <div className="tbl-wrap"><table className="tbl stack admin-tbl"><thead><tr><th>Name</th><th>Username</th><th>Accuracy</th><th>Seen</th><th>Tests</th><th>Best</th><th>Mistakes</th><th>Last</th><th></th></tr></thead><tbody>
              {students.map(r => <StudentLine key={r.id} r={r} onDone={(m) => { flash(m); load() }} onErr={setErr} />)}
            </tbody></table></div>}
        </Section>
        <CreateStudent onDone={(m) => { flash(m); load() }} />
      </>}

      {tab === 'content' && <ContentAdmin flash={flash} setErr={setErr} />}
    </div>
  )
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
      <button className="btn sm danger" onClick={() => { if (!armed) { setArmed(true); return } act(() => adminResetProgress(r.id), `Test-series progress cleared for ${r.username}`); setArmed(false) }}><Icon name="eraser" size={12} /> {armed ? 'Sure?' : 'Reset progress'}</button>
    </div></td></tr>
}

function CreateStudent({ onDone }: { onDone: (m: string) => void }) {
  const [f, setF] = useState({ full_name: '', username: '', password: '', batch: '', phone: '' })
  const [busy, setBusy] = useState(false), [err, setErr] = useState('')
  const sub = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr('')
    try { await adminCreate(f); onDone(`Account created — username: ${f.username}, password: ${f.password}. Works on Typing by Karan too.`); setF({ full_name: '', username: '', password: '', batch: '', phone: '' }) }
    catch (x) { setErr((x as Error).message) } finally { setBusy(false) }
  }
  const field = (k: keyof typeof f, label: string, extra: Record<string, unknown> = {}) => <label>{label}<input className="inp" value={f[k]} onChange={e => setF({ ...f, [k]: k === 'username' ? e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, '') : e.target.value })} {...extra} /></label>
  return <Section title="Create a student account" icon="adduser" sub="The same username and password will work on Typing by Karan.">
    <form className="panel" onSubmit={sub}>
      <div className="form-grid">{field('full_name', 'Full name', { required: true })}{field('username', 'Username', { required: true, autoCapitalize: 'off' })}{field('password', 'Password (6+)', { required: true, minLength: 6 })}{field('batch', 'Batch (optional)')}{field('phone', 'Phone (optional)', { inputMode: 'tel' })}</div>
      {err && <p className="bad-txt">{err}</p>}
      <div><button className="btn primary" disabled={busy}><Icon name="adduser" size={14} /> {busy ? 'Creating…' : 'Create account'}</button></div>
    </form></Section>
}

function ContentAdmin({ flash, setErr }: { flash: (m: string) => void; setErr: (e: string) => void }) {
  const { content } = useCloud()
  const chapters = SUBJECTS.flatMap(s => s.chapters.map(c => ({ id: `${s.id}.${c.id}`, s: s.id, label: `${s.en} — ${c.hi}` })))
  const [notice, setNotice] = useState(content.notice ?? '')
  const [examDate, setExamDate] = useState(content.examDate ?? '2027-01-10')
  const [examName, setExamName] = useState(content.examName ?? 'CGSSB संयुक्त भर्ती परीक्षा — सहायक ग्रेड-3, DEO, स्टेनो')
  const [q, setQ] = useState({ c: chapters[0].id, q: '', qe: '', o0: '', o1: '', o2: '', o3: '', a: 0, x: '' })
  const [nt, setNt] = useState({ c: chapters[0].id, t: '', p: '' })
  const [armed, setArmed] = useState('')
  const save = async (patch: Parameters<typeof saveContent>[0], m: string) => { try { await saveContent(patch); flash(m) } catch (e) { setErr((e as Error).message) } }
  const addQ = (e: React.FormEvent) => {
    e.preventDefault()
    const ch = chapters.find(c => c.id === q.c)!
    const nq: Q = { id: 'x' + Date.now(), s: ch.s, c: ch.id, q: q.q.trim(), qe: q.qe.trim(), o: [q.o0, q.o1, q.o2, q.o3].map(x => x.trim()), a: +q.a, x: q.x.trim() }
    save({ questions: [...(content.questions ?? []), nq] }, 'Question added — students see it right away.')
    setQ({ ...q, q: '', qe: '', o0: '', o1: '', o2: '', o3: '', a: 0, x: '' })
  }
  const addN = (e: React.FormEvent) => {
    e.preventDefault()
    const pts = nt.p.split('\n').map(x => x.trim()).filter(Boolean); if (!pts.length) return
    save({ notes: [...(content.notes ?? []), { id: 'n' + Date.now(), c: nt.c, t: nt.t.trim(), pts }] }, 'Notes topic added.')
    setNt({ ...nt, t: '', p: '' })
  }
  const chSel = (v: string, on: (v: string) => void) => <select className="inp" value={v} onChange={e => on(e.target.value)}>{SUBJECTS.map(s => <optgroup key={s.id} label={s.en}>{s.chapters.map(c => <option key={c.id} value={`${s.id}.${c.id}`}>{c.hi} / {c.en}</option>)}</optgroup>)}</select>
  return <>
    <Section title="Notice and exam date" icon="notice" sub="Shown at the top of every student's home page.">
      <div className="panel">
        <label className="lf"><span>Notice (leave empty to hide)</span><textarea className="inp" rows={3} value={notice} onChange={e => setNotice(e.target.value)} /></label>
        <div className="form-grid"><label>Exam name<input className="inp" value={examName} onChange={e => setExamName(e.target.value)} /></label><label>Exam date<input className="inp" type="date" value={examDate} onChange={e => setExamDate(e.target.value)} /></label></div>
        <div><button className="btn primary" onClick={() => save({ notice, examDate, examName }, 'Notice and exam date saved.')}><Icon name="check" size={14} /> Save</button></div>
      </div>
    </Section>
    <Section title="Add a question" icon="add" sub="Goes into the chapter's practice, the subject test, the mock tests and Daily 20.">
      <form className="panel" onSubmit={addQ}>
        <label className="lf"><span>Chapter</span>{chSel(q.c, v => setQ({ ...q, c: v }))}</label>
        <label className="lf"><span>Question (Hindi)</span><textarea className="inp" rows={2} required value={q.q} onChange={e => setQ({ ...q, q: e.target.value })} /></label>
        <label className="lf"><span>Question (English, optional)</span><input className="inp" value={q.qe} onChange={e => setQ({ ...q, qe: e.target.value })} /></label>
        <div className="form-grid">{([0, 1, 2, 3] as const).map(j => <label key={j}>Option {L[j]}<input className="inp" required value={q[`o${j}`]} onChange={e => setQ({ ...q, [`o${j}`]: e.target.value })} /></label>)}
          <label>Correct option<select className="inp" value={q.a} onChange={e => setQ({ ...q, a: +e.target.value })}>{[0, 1, 2, 3].map(j => <option key={j} value={j}>{L[j]}</option>)}</select></label></div>
        <label className="lf"><span>Explanation (shown after answering)</span><input className="inp" value={q.x} onChange={e => setQ({ ...q, x: e.target.value })} /></label>
        <div><button className="btn primary"><Icon name="add" size={14} /> Add question</button></div>
      </form>
    </Section>
    <Section title="Add a notes topic" icon="read">
      <form className="panel" onSubmit={addN}>
        <label className="lf"><span>Chapter</span>{chSel(nt.c, v => setNt({ ...nt, c: v }))}</label>
        <label className="lf"><span>Topic title</span><input className="inp" required value={nt.t} onChange={e => setNt({ ...nt, t: e.target.value })} /></label>
        <label className="lf"><span>Points — one per line</span><textarea className="inp" rows={5} required value={nt.p} onChange={e => setNt({ ...nt, p: e.target.value })} /></label>
        <div><button className="btn primary"><Icon name="add" size={14} /> Add topic</button></div>
      </form>
    </Section>
    {(content.questions?.length || content.notes?.length) ? <Section title="Your added content" icon="list">
      <div className="panel">
        {(content.questions ?? []).map(x => <div key={x.id} className="row between gap" style={{ borderBottom: '1px dashed var(--line)', padding: '8px 0' }}><span className="hi">{x.q}<span className="muted small"> · {subject(x.s)?.en} · answer {L[x.a]}</span></span>
          <button className="btn sm danger" onClick={() => { if (armed !== x.id) { setArmed(x.id); return } save({ questions: (content.questions ?? []).filter(y => y.id !== x.id) }, 'Question deleted.'); setArmed('') }}>{armed === x.id ? 'Sure?' : 'Delete'}</button></div>)}
        {(content.notes ?? []).map(x => <div key={x.id} className="row between gap" style={{ borderBottom: '1px dashed var(--line)', padding: '8px 0' }}><span className="hi">{x.t}<span className="muted small"> · notes, {x.pts.length} points</span></span>
          <button className="btn sm danger" onClick={() => { if (armed !== x.id) { setArmed(x.id); return } save({ notes: (content.notes ?? []).filter(y => y.id !== x.id) }, 'Topic deleted.'); setArmed('') }}>{armed === x.id ? 'Sure?' : 'Delete'}</button></div>)}
      </div></Section> : null}
  </>
}
