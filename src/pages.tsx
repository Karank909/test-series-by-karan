import { useEffect, useState } from 'react'
import { SUBJECTS, subject, chapter, MOCK_MIX } from './data'
import type { Q, Topic } from './data/types'
import { useCloud, updateProgress, type Progress } from './lib/cloud'
import { accOf, allQuestions, dayKey, dueMistakes, record, seenPct, streak, type Kind, type Quiz } from './lib/engine'
import { Icon, PageHead, Section } from './components/ui'
import { scene } from './components/scene'
import type { Done } from './App'

export type Nav = (route: string, force?: boolean) => void
type Start = (k: Kind, o?: { s?: string; c?: string; n?: number }) => void
const L = 'ABCD'
const pctOf = (a: number, b: number) => b ? Math.round(a * 100 / b) : 0
const fmtD = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
const DEFAULT_EXAM = { date: '2027-01-10', name: 'CGSSB संयुक्त भर्ती परीक्षा — सहायक ग्रेड-3, DEO, स्टेनो' }

function Bar({ name, pct }: { name: string; pct: number | null }) {
  return <div className="hbar"><span>{name}</span><div className={`progress-line ${pct == null ? '' : pct < 50 ? 'low' : pct < 75 ? 'mid' : ''}`}><div style={{ width: `${pct ?? 0}%` }} /></div><span className="n">{pct == null ? '—' : pct + '%'}</span></div>
}
const subjAcc = (p: Progress, sid: string) => accOf(p, id => id.startsWith(sid + '.'))

// ================================================================ HOME
export function Home({ go, start }: { go: Nav; start: Start }) {
  const { me, prog: p, content } = useCloud()
  const hour = new Date().getHours()
  const greet = hour < 12 ? 'सुप्रभात' : hour < 17 ? 'नमस्ते' : 'शुभ संध्या'
  const exam = { date: content.examDate || DEFAULT_EXAM.date, name: content.examName || DEFAULT_EXAM.name }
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
      {content.notice?.trim() && <div className="notice"><span className="badge-ic tone-orange"><Icon name="notice" /></span><div><b>Karan की सूचना</b><p>{content.notice}</p></div></div>}
      <div className="hero">
        <div className="hero-text">
          <span className="hero-kicker"><Icon name={hour < 17 ? 'sun' : 'moon'} size={13} />{greet}, {me?.full_name}</span>
          <h1>{daysLeft > 0 ? <>परीक्षा में <b>{daysLeft}</b> दिन बाकी — रोज़ 20 प्रश्न, एक अध्याय।</> : 'आज की तैयारी शुरू करें — रोज़ 20 प्रश्न, एक अध्याय।'}</h1>
          <p>{exam.name} · {new Date(exam.date + 'T00:00').toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          <div className="hero-actions">
            <button className="btn primary lg" onClick={() => start('daily')}><Icon name="play" size={15} /> डेली 20 {todayDone != null && '✓'}</button>
            <button className="btn light lg" onClick={() => start('mock')}><Icon name="tests" size={15} /> फुल मॉक टेस्ट</button>
            {due > 0 && <button className="btn light lg" onClick={() => start('revise')}><Icon name="repeat" size={15} /> {due} गलतियाँ दोहराएँ</button>}
          </div>
        </div>
        <div className="ring" aria-label={`${ring}% of today's 20 questions`}>
          <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r={R} className="ring-bg" /><circle cx="60" cy="60" r={R} className="ring-fg" strokeDasharray={C} strokeDashoffset={C * (1 - ring / 100)} /></svg>
          <div className="ring-label"><b>{answeredToday}</b><span>आज के प्रश्न / 20</span></div>
        </div>
      </div>

      {next && <div className="continue-card">
        <div className="cc-left"><span className={`badge-ic tone-${next.s.tone}`} style={{ width: 52, height: 52, borderRadius: 16 }}><Icon name={next.s.icon} size={22} /></span>
          <div><span className="muted small">{next.s.hi} · अगला अध्याय</span><b>{next.c.hi}</b><span className="muted small">{next.c.story ? 'कहानी → नोट्स → अभ्यास' : 'नोट्स → अभ्यास'}</span></div></div>
        <button className="btn primary" onClick={() => go('chapter:' + next.id)}>पढ़ना शुरू करें <Icon name="next" size={14} /></button>
      </div>}

      <div className="kpi-row">
        <div className="kpi kpi-blue"><div className="kpi-top"><span className="kpi-label">सटीकता</span><span className="kpi-ic"><Icon name="target" size={15} /></span></div>
          <div className="kpi-val">{all.pct == null ? '—' : all.pct + '%'}</div><div className="kpi-sub">{all.n} उत्तर दिए</div></div>
        <div className="kpi kpi-violet"><div className="kpi-top"><span className="kpi-label">प्रश्न देखे</span><span className="kpi-ic"><Icon name="tests" size={15} /></span></div>
          <div className="kpi-val">{Object.keys(p.att).length}<small> / {allQuestions().length}</small></div>
          <div className="kpi-bar"><div style={{ width: `${pctOf(Object.keys(p.att).length, allQuestions().length)}%` }} /></div><div className="kpi-sub">पूरे प्रश्न बैंक में से</div></div>
        <div className="kpi kpi-red"><div className="kpi-top"><span className="kpi-label">गलतियों की कॉपी</span><span className="kpi-ic"><Icon name="mistakes" size={15} /></span></div>
          <div className="kpi-val">{due}<small> आज</small></div><div className="kpi-sub">{Object.keys(p.mis).length} प्रश्न अभी सीखने हैं</div></div>
        <div className="kpi kpi-orange"><div className="kpi-top"><span className="kpi-label">लगातार दिन</span><span className="kpi-ic"><Icon name="flame" size={15} /></span></div>
          <div className="kpi-val">{st}<small> दिन</small></div>
          <div className="kpi-dots">{Array.from({ length: 7 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() - (6 - k)); const key = dayKey(d); const on = p.daily[key] != null || p.results.some(r => r.date.startsWith(key)); return <i key={k} className={on ? 'on' : ''} /> })}</div>
          <div className="kpi-sub">पिछले 7 दिन</div></div>
      </div>

      <Section title="विषय" icon="subjects" right={<button className="btn sm" onClick={() => go('subjects')}>सभी विषय <Icon name="next" size={12} /></button>}>
        <div className="tiles2">{SUBJECTS.map(s => { const a = subjAcc(p, s.id); return (
          <button key={s.id} className={`tile2 t-${s.tone === 'pink' ? 'red' : s.tone}`} onClick={() => go('subject:' + s.id)}>
            <span className={`tile2-ic tone-${s.tone}`}><Icon name={s.icon} size={22} /></span>
            <span className="tile2-body"><b className="hi">{s.hi}</b><span>{s.chapters.length} अध्याय · {a.pct == null ? 'अभी शुरू नहीं' : `सटीकता ${a.pct}%`}</span></span>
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
      <PageHead title="विषय और नोट्स" sub="हर अध्याय में नोट्स, याद रखने की ट्रिक और अभ्यास। छत्तीसगढ़ GK में कहानी से समझें।" icon="subjects" />
      <div className="subj-grid">{SUBJECTS.map(s => { const a = subjAcc(p, s.id); const n = allQuestions().filter(q => q.s === s.id).length; return (
        <button key={s.id} className="ch-card" onClick={() => go('subject:' + s.id)}>
          <span className={`badge-ic tone-${s.tone}`} style={{ width: 52, height: 52, borderRadius: 16 }}><Icon name={s.icon} size={22} /></span>
          <span style={{ flex: 1 }}><b className="hi">{s.hi}</b><span className="muted">{s.en} · {s.chapters.length} अध्याय · {n} प्रश्न</span>
            <div className="progress-line"><div style={{ width: `${a.pct ?? 0}%` }} /></div></span>
        </button>) })}</div>
    </div>
  )
}

export function SubjectPage({ id, go, start }: { id: string; go: Nav; start: Start }) {
  const { prog: p } = useCloud()
  const s = subject(id)
  if (!s) return <div className="empty">विषय नहीं मिला। <button className="link" onClick={() => go('subjects')}>सभी विषय</button></div>
  const a = subjAcc(p, s.id)
  const n = allQuestions().filter(q => q.s === s.id).length
  return (
    <div className="page">
      <div><button className="btn sm ghost" onClick={() => go('subjects')}><Icon name="back" size={12} /> सभी विषय</button></div>
      <PageHead title={s.hi} sub={`${s.en} · ${s.chapters.length} अध्याय · ${n} प्रश्न${a.pct != null ? ` · आपकी सटीकता ${a.pct}%` : ''}`} icon={s.icon} tone={s.tone}>
        <button className="btn primary" onClick={() => start('subject-test', { s: s.id, n: 25 })}><Icon name="tests" size={14} /> विषय टेस्ट (25 प्रश्न)</button>
      </PageHead>
      <div className="ch-list">{s.chapters.map((c, i) => { const cid = `${s.id}.${c.id}`; const seen = seenPct(p, cid); const read = !!p.chaptersRead[cid]; return (
        <button key={c.id} className={`ch-card ${read && seen === 100 ? 'done' : ''}`} onClick={() => go('chapter:' + cid)}>
          <span className="ch-no">{read && seen === 100 ? <Icon name="check" size={16} /> : i + 1}</span>
          <span style={{ flex: 1 }}><b className="hi">{c.hi}</b><span className="muted">{c.en} · {c.q.length} प्रश्न{c.story ? ' · कहानी' : ''}{read ? ' · पढ़ा ✓' : ''}</span>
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
  if (!found) return <div className="empty">अध्याय नहीं मिला। <button className="link" onClick={() => go('subjects')}>सभी विषय</button></div>
  const { s, c } = found
  const extra: Topic[] = (content.notes ?? []).filter(n => n.c === id).map(n => ({ t: n.t, te: 'Karan ने जोड़ा', pts: n.pts.map(x => [x, ''] as [string, string]) }))
  const topics = c.topics.concat(extra)
  const n = allQuestions().filter(q => q.c === id).length
  const a = accOf(p, qid => qid.startsWith(id + '.'))
  const idx = s.chapters.findIndex(x => x.id === c.id), nextC = s.chapters[idx + 1]
  const markRead = () => { if (!p.chaptersRead[id]) updateProgress(pp => ({ ...pp, chaptersRead: { ...pp.chaptersRead, [id]: dayKey() } })) }
  const tabs = ([['story', 'कहानी', 'story'], ['notes', 'नोट्स', 'read'], ['practice', 'अभ्यास', 'tests']] as const).filter(t => t[0] !== 'story' || c.story)
  const ps = c.story?.panels ?? [], pn = ps[Math.min(panel, ps.length - 1)]
  const speak = () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(pn.t); u.lang = 'hi-IN'; u.rate = .95; speechSynthesis.speak(u) } catch { alert('इस डिवाइस पर आवाज़ उपलब्ध नहीं है।') } }
  return (
    <div className="page">
      <div><button className="btn sm ghost" onClick={() => go('subject:' + s.id)}><Icon name="back" size={12} /> {s.hi}</button></div>
      <PageHead title={c.hi} sub={`${c.en} · ${n} प्रश्न${a.pct != null ? ` · आपकी सटीकता ${a.pct}%` : ''}`} icon={s.icon} tone={s.tone} />
      <div className="seg" role="tablist" style={{ alignSelf: 'flex-start' }}>{tabs.map(([k, l, ic]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => { setTab(k); setPanel(0); if (k === 'practice') markRead() }}><Icon name={ic} size={14} />{l}</button>)}</div>

      {tab === 'story' && pn && <div className="two-col">
        <div className="story">
          <div className="stage panel-in" key={panel} dangerouslySetInnerHTML={{ __html: scene(pn.sc, pn.a, pn.b) }} />
          <div className="cap panel-in hi" key={'c' + panel}>{pn.t}<small>{pn.te}</small></div>
          <div className="dots">{ps.map((_, i) => <i key={i} className={i === panel ? 'on' : ''} />)}</div>
          <div className="sctrl">
            <button className="btn" disabled={!panel} onClick={() => setPanel(panel - 1)}><Icon name="back" size={13} /> पिछला</button>
            {panel < ps.length - 1 ? <button className="btn primary" onClick={() => setPanel(panel + 1)}>आगे <Icon name="next" size={13} /></button>
              : <button className="btn primary" onClick={() => setTab('notes')}>नोट्स पढ़ें <Icon name="next" size={13} /></button>}
            <button className="btn ghost" onClick={speak}><Icon name="sound" size={14} /> सुनें</button>
          </div>
        </div>
        <div className="notes-card"><h3>{c.story!.title}</h3><p className="muted small">कहानी देखें, फिर नोट्स पढ़ें। कहानी याद रहेगी तो तथ्य भी याद रहेंगे।</p>
          <ul className="pts">{topics.map(t => <li key={t.t}>{t.t}<span className="en">{t.te}</span></li>)}</ul></div>
      </div>}

      {tab === 'notes' && <>
        {topics.map(t => <div className="notes-card" key={t.t}>
          <h3 className="hi">{t.t}</h3><span className="muted small">{t.te}</span>
          <ul className="pts">{t.pts.map(([h, e], i) => <li key={i} className="hi">{h}{e && <span className="en">{e}</span>}</li>)}</ul>
          {t.trick && <div className="trick"><Icon name="magic" size={16} /><div><b>याद रखने की ट्रिक:</b> {t.trick}</div></div>}
        </div>)}
        <div className="row gap wrap"><button className="btn primary lg" onClick={() => { markRead(); setTab('practice') }}><Icon name="ok" size={15} /> पढ़ लिया — अभ्यास करें</button></div>
      </>}

      {tab === 'practice' && <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div className="toggle-row" onClick={() => start('practice', { c: id })}><span className="badge-ic tone-green"><Icon name="practice" /></span><span className="tr-text"><b>अभ्यास (Practice)</b><span>हर प्रश्न के बाद तुरंत सही उत्तर और कारण · कोई टाइमर नहीं</span></span><Icon name="next" size={14} /></div>
        <div className="toggle-row" onClick={() => start('chapter-test', { c: id })}><span className="badge-ic tone-blue"><Icon name="timer" /></span><span className="tr-text"><b>अध्याय टेस्ट</b><span>{n} प्रश्न · टाइमर · OMR जैसे गोले · अंत में परिणाम</span></span><Icon name="next" size={14} /></div>
        {nextC && <div className="toggle-row" onClick={() => go(`chapter:${s.id}.${nextC.id}`)}><span className="badge-ic tone-violet"><Icon name="lessons" /></span><span className="tr-text"><b>अगला अध्याय: {nextC.hi}</b><span>{nextC.en}</span></span><Icon name="next" size={14} /></div>}
      </div>}
    </div>
  )
}

// ================================================================ TESTS
export function TestsPage({ start }: { start: Start }) {
  const { prog: p } = useCloud()
  const due = dueMistakes(p).length
  const total = allQuestions().length
  return (
    <div className="page">
      <PageHead title="टेस्ट सीरीज़" sub="CGSSB (पूर्व व्यापम) शैली: हिंदी + अंग्रेज़ी में प्रश्न, A/B/C/D विकल्प, OMR जैसे गोले, टाइमर।" icon="tests" />
      <div className="tiles2">
        <button className="tile2 t-blue" onClick={() => start('mock', { n: 100 })}><span className="tile2-ic tone-grad"><Icon name="tests" size={22} /></span><span className="tile2-body"><b>फुल मॉक टेस्ट — 100 प्रश्न</b><span>2 घंटे 15 मिनट · सभी विषय, परीक्षा के अनुपात में</span></span><span className="tile2-go"><Icon name="next" size={12} /></span></button>
        <button className="tile2 t-teal" onClick={() => start('mock', { n: 50 })}><span className="tile2-ic tone-teal"><Icon name="hourglass" size={22} /></span><span className="tile2-body"><b>मिनी मॉक — 50 प्रश्न</b><span>लगभग 68 मिनट · जल्दी अभ्यास के लिए</span></span><span className="tile2-go"><Icon name="next" size={12} /></span></button>
        <button className="tile2 t-green" onClick={() => start('daily')}><span className="tile2-ic tone-green"><Icon name="today" size={22} /></span><span className="tile2-body"><b>डेली 20</b><span>पुरानी गलतियाँ + नए प्रश्न, तुरंत जवाब</span></span><span className="tile2-go"><Icon name="next" size={12} /></span></button>
        <button className="tile2 t-red" onClick={() => start('revise')} disabled={!due}><span className="tile2-ic tone-red"><Icon name="repeat" size={22} /></span><span className="tile2-body"><b>गलतियाँ दोहराएँ</b><span>{due ? `${due} प्रश्न आज दोहराने हैं` : 'आज कोई बाकी नहीं'}</span></span><span className="tile2-go"><Icon name="next" size={12} /></span></button>
      </div>
      <Section title="विषय-वार टेस्ट" icon="subjects" sub="हर टेस्ट में उस विषय के 25 प्रश्न (या जितने उपलब्ध हों)।">
        <div className="ch-list">{SUBJECTS.map(s => { const a = subjAcc(p, s.id); return (
          <button key={s.id} className="ch-card" onClick={() => start('subject-test', { s: s.id, n: 25 })}>
            <span className={`badge-ic tone-${s.tone}`}><Icon name={s.icon} size={18} /></span>
            <span style={{ flex: 1 }}><b className="hi">{s.hi}</b><span className="muted">{s.en}{a.pct != null ? ` · सटीकता ${a.pct}%` : ''}</span></span><Icon name="play" size={13} />
          </button>) })}</div>
      </Section>
      <Section title="परीक्षा शैली — CGSSB / व्यापम पेपर कैसे बनता है" icon="info">
        <div className="two-col">
          <div className="panel"><ul className="pts">
            <li>हर प्रश्न हिंदी और अंग्रेज़ी दोनों में छपता है; विकल्प A, B, C, D; उत्तर OMR शीट पर गोला भरकर।<span className="en">Bilingual questions, options A–D, OMR answer sheet.</span></li>
            <li>प्रश्नों के प्रकार: सीधा तथ्य, "निम्न में से कौन सही नहीं है", कथन (1) और (2), सुमेलन (युग्म), कथन–कारण, कालक्रम, "उपर्युक्त सभी"।<span className="en">Types: direct fact, NOT-correct, statements, matching, assertion–reason, chronology, all of the above.</span></li>
            <li>छत्तीसगढ़ GK सबसे ज़्यादा अंक देता है — नदियाँ, जनजातियाँ, त्योहार, इतिहास, पर्यटन, योजनाएँ।<span className="en">CG GK carries the most weight.</span></li>
            <li>नकारात्मक अंकन, प्रश्न संख्या और समय हर विज्ञापन में अलग हो सकते हैं — आधिकारिक विज्ञापन ज़रूर पढ़ें।<span className="en">Negative marking and pattern vary by notification.</span></li>
          </ul></div>
          <div className="panel"><h3 style={{ margin: 0 }}>मॉक टेस्ट में विषयों का अनुपात</h3>
            {Object.entries(MOCK_MIX).map(([k, v]) => <Bar key={k} name={subject(k)?.hi ?? k} pct={v} />)}
            <p className="muted small">प्रश्न बैंक में अभी {total} प्रश्न हैं। Admin नए प्रश्न जोड़ सकते हैं।</p></div>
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
        <div className="rb-title"><span className="badge-ic tone-blue"><Icon name="tests" /></span><div><b className="hi">{z.title}</b><span className="muted">{z.ans.filter(a => a >= 0).length}/{n} उत्तर दिए{!exam && ` · ${correct} सही`}</span></div></div>
        {exam && <span className={`timer ${left < 60000 ? 'warn' : ''}`}><Icon name="clock" size={16} />{mmss(left)}</span>}
      </div>
      <div className="qcard">
        <div className="qhead"><span>प्रश्न {z.i + 1} / {n}</span><span className="muted small">{subject(q.s)?.hi}</span></div>
        <div className="qbody">
          <p className="qtext hi">{q.q}</p><p className="qtext-en">{q.qe}</p>
          {q.o.map((o, j) => <button key={j} className={`opt ${cls(j)}`} onClick={() => pick(j)} disabled={!exam && z.shown} aria-pressed={ch === j}><span className="bub">{L[j]}</span><span className="hi">{o}</span></button>)}
          {!exam && z.shown && <div className="explain"><b className={ch === q.a ? 'ok-txt' : 'bad-txt2'}>{ch === q.a ? '✓ सही!' : `✗ सही उत्तर: ${L[q.a]}. ${q.o[q.a]}`}</b><div className="hi">{q.x}</div></div>}
        </div>
        <div className="qacts">
          {exam ? <>
            <button className="btn" disabled={!z.i} onClick={() => move(-1)}><Icon name="back" size={13} /> पिछला</button>
            <button className="btn" disabled={z.i >= n - 1} onClick={() => move(1)}>अगला <Icon name="next" size={13} /></button>
            <button className="btn ghost" onClick={() => { const ans = z.ans.slice(); ans[z.i] = -1; setZ({ ...z, ans }) }}><Icon name="eraser" size={13} /> उत्तर हटाएँ</button>
            <button className="btn primary" onClick={() => submit()}><Icon name="submit" size={14} /> {z.armed ? `${z.ans.filter(a => a < 0).length} प्रश्न बाकी — फिर भी जमा करें?` : 'टेस्ट जमा करें'}</button>
          </> : <>
            {z.shown ? (z.i < n - 1 ? <button className="btn primary" onClick={() => move(1)}>अगला प्रश्न <Icon name="next" size={13} /></button> : <button className="btn primary" onClick={() => submit(true)}>परिणाम देखें <Icon name="finish" size={13} /></button>)
              : <span className="muted">उत्तर चुनें — तुरंत पता चलेगा सही है या नहीं। (कुंजी A, B, C, D भी चलती हैं)</span>}
            <button className="btn ghost" onClick={() => submit(true)}><Icon name="finish" size={13} /> रोकें और परिणाम</button>
          </>}
        </div>
        {exam && <div className="palette" aria-label="प्रश्न सूची">{z.qs.map((_, k) => <button key={k} className={`${z.ans[k] >= 0 ? 'fill' : ''} ${k === z.i ? 'cur' : ''}`} onClick={() => setZ({ ...z, i: k })} aria-label={`प्रश्न ${k + 1}`}>{k + 1}</button>)}</div>}
      </div>
    </div>
  )
}

// ================================================================ RESULT
export function ResultPage({ done, go, start }: { done: Done; go: Nav; start: Start }) {
  const z = done.quiz, exam = z.mode === 'exam'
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
          <div className="lbl"><b>{pct}%</b><span>{score} / {tot}</span></div></div>
        <div className="rh-text"><h2 className="hi">{pct >= 80 ? 'शानदार!' : pct >= 60 ? 'अच्छा प्रदर्शन' : pct >= 40 ? 'ठीक है — और अभ्यास करें' : 'नोट्स दोबारा पढ़ें'}</h2>
          <p className="hi">{z.title}. गलत उत्तर आपकी "गलतियों की कॉपी" में चले गए हैं — वे 1, 3 और 7 दिन बाद फिर आएँगे।</p>
          <div className="rh-chips"><span className="stat-pill"><Icon name="ok" size={12} /><b>{score}</b> सही</span><span className="stat-pill"><Icon name="bad" size={12} /><b>{wrong}</b> गलत</span>
            {exam && <span className="stat-pill"><Icon name="info" size={12} /><b>{skipped}</b> छोड़े</span>}<span className="stat-pill"><Icon name="clock" size={12} /><b>{Math.floor(done.secs / 60)}:{String(done.secs % 60).padStart(2, '0')}</b> मिनट</span></div>
          <div className="row gap wrap" style={{ marginTop: 14 }}>
            <button className="btn primary" onClick={() => start(z.kind, { s: z.s, c: z.c, n: z.kind === 'mock' ? z.qs.length : undefined })}><Icon name="retry" size={13} /> फिर से दें</button>
            {z.c && <button className="btn" onClick={() => go('chapter:' + z.c)}><Icon name="read" size={13} /> नोट्स पढ़ें</button>}
            <button className="btn ghost" onClick={() => go('home')}><Icon name="home" size={13} /> होम</button></div></div>
      </div>
      {Object.keys(bySubj).length > 1 && <div className="panel"><h3 style={{ margin: 0 }}>विषय-वार अंक</h3>{Object.entries(bySubj).map(([k, v]) => <Bar key={k} name={`${subject(k)?.hi ?? k} (${v.c}/${v.t})`} pct={pctOf(v.c, v.t)} />)}</div>}
      <Section title="उत्तर जाँच" icon="list">
        <div className="qcard">{list.map(({ q, a }, k) => <ReviewRow key={k} n={k + 1} q={q} a={a} />)}</div>
      </Section>
    </div>
  )
}
function ReviewRow({ n, q, a }: { n: number; q: Q; a: number }) {
  return <div className="review"><div className="hi"><b>{n}.</b> {q.q}</div>
    <div className={a === q.a ? 'ok-txt' : 'bad-txt2'}>{a === q.a ? '✓ सही' : a < 0 ? '— छोड़ा' : `✗ आपका उत्तर: ${L[a]}. ${q.o[a]}`}</div>
    {a !== q.a && <div className="ok-txt">सही उत्तर: {L[q.a]}. {q.o[q.a]}</div>}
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
      <PageHead title="मेरी गलतियाँ" sub="हर गलत उत्तर यहाँ आता है और 1, 3, 7 दिन बाद दोबारा पूछा जाता है। तीन बार सही करने पर यह सूची से हट जाता है।" icon="mistakes" tone="red">
        <button className="btn primary" disabled={!due} onClick={() => start('revise')}><Icon name="repeat" size={14} /> आज की {due} दोहराएँ</button>
      </PageHead>
      {!items.length ? <div className="empty"><Icon name="ok" /> अभी कोई गलती नहीं। अभ्यास या टेस्ट दें — गलत उत्तर यहाँ अपने आप आएँगे।</div> :
        <div className="tbl-wrap"><table className="tbl stack"><thead><tr><th>प्रश्न</th><th>विषय</th><th>सही उत्तर</th><th>अगली बार</th></tr></thead><tbody>
          {items.map(({ q, m }) => <tr key={q!.id}><td className="hi">{q!.q}</td><td>{subject(q!.s)?.hi}</td><td className="hi">{q!.o[q!.a]}</td><td>{m.due <= dayKey() ? <span className="tag bad">आज</span> : fmtD(m.due)}</td></tr>)}
        </tbody></table></div>}
    </div>
  )
}

// ================================================================ PROGRESS
export function ProgressPage() {
  const { prog: p } = useCloud()
  const tests = p.results.filter(r => r.kind !== 'practice').slice().reverse()
  const name = (r: Progress['results'][number]) => r.kind === 'mock' ? `मॉक टेस्ट (${r.total})` : r.kind === 'daily' ? 'डेली 20' : r.kind === 'revise' ? 'गलतियाँ दोहराईं' : r.kind === 'subject-test' ? `विषय टेस्ट · ${subject(r.s ?? '')?.hi ?? ''}` : `अध्याय टेस्ट · ${chapter(r.c ?? '')?.c.hi ?? ''}`
  return (
    <div className="page">
      <PageHead title="मेरी प्रगति" sub="विषय-वार सटीकता — लाल वाले विषय पर ज़्यादा समय दें।" icon="progress" tone="green" />
      <div className="two-col">
        <div className="panel"><h3 style={{ margin: 0 }}>विषय-वार सटीकता</h3>
          {SUBJECTS.map(s => <Bar key={s.id} name={s.hi} pct={subjAcc(p, s.id).pct} />)}
          <h3 style={{ margin: '14px 0 0' }}>कमज़ोर अध्याय</h3>
          {(() => { const weak = SUBJECTS.flatMap(s => s.chapters.map(c => ({ n: c.hi, a: accOf(p, id => id.startsWith(`${s.id}.${c.id}.`)) }))).filter(x => x.a.n >= 3).sort((a, b) => (a.a.pct ?? 0) - (b.a.pct ?? 0)).slice(0, 5)
            return weak.length ? weak.map(w => <Bar key={w.n} name={w.n} pct={w.a.pct} />) : <p className="muted">कुछ प्रश्न हल करने के बाद यहाँ दिखेगा।</p> })()}
        </div>
        <div className="panel"><h3 style={{ margin: 0 }}>सभी टेस्ट</h3>
          {tests.length ? <div className="tbl-wrap"><table className="tbl stack"><thead><tr><th>टेस्ट</th><th>अंक</th><th>तारीख</th></tr></thead><tbody>
            {tests.slice(0, 40).map((r, i) => <tr key={i}><td className="hi">{name(r)}</td><td>{r.score}/{r.total} ({pctOf(r.score, r.total)}%)</td><td>{fmtD(r.date)}</td></tr>)}</tbody></table></div>
            : <p className="muted">अभी कोई टेस्ट नहीं दिया।</p>}
        </div>
      </div>
    </div>
  )
}
