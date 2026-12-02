import { useCallback, useEffect, useRef, useState } from 'react'
import { Home, SubjectsPage, SubjectPage, ChapterPage, TestsPage, QuizPage, ResultPage, MistakesPage, ProgressPage, type Nav } from './pages'
import { Admin } from './admin'
import { Login } from './login'
import { initCloud, useCloud, logout } from './lib/cloud'
import { buildQuiz, type Kind, type Quiz } from './lib/engine'
import { Icon } from './components/ui'
import { LogoMark, Wordmark } from './components/Logo'
import { applyTheme, applyLook, initialTheme, useTheme } from './theme'
import './extra.css'
import './theme.css'
import './design.css'
import './looks.css'
import './app.css'

applyTheme(initialTheme())
applyLook()

const TABS = [['home', 'होम', 'home'], ['subjects', 'विषय और नोट्स', 'subjects'], ['tests', 'टेस्ट', 'tests'], ['mistakes', 'मेरी गलतियाँ', 'mistakes'], ['progress', 'प्रगति', 'progress'], ['admin', 'Admin', 'admin']] as const
const SHORT: Record<string, string> = { subjects: 'विषय', mistakes: 'गलतियाँ' }
const readHash = () => decodeURIComponent(location.hash.replace('#', '')) || 'home'
const LEAVE = 'टेस्ट छोड़ें? आपके उत्तर सेव नहीं होंगे। / Leave the test? Answers will not be saved.'

export interface Done { quiz: Quiz; secs: number }

export default function App() {
  const [route, setRoute] = useState(readHash)
  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [done, setDone] = useState<Done | null>(null)
  const cloud = useCloud()
  const me = cloud.me
  const [theme, setTheme] = useTheme()
  const inTest = useRef(false)
  useEffect(() => { initCloud() }, [])
  const admin = me?.role === 'admin'

  const go: Nav = useCallback((r: string, force?: boolean) => {
    if (!force && inTest.current && !confirm(LEAVE)) return
    inTest.current = false
    setRoute(r)
    if (location.hash !== '#' + r) history.pushState(null, '', '#' + r)
    window.scrollTo({ top: 0 })
  }, [])
  useEffect(() => {
    const onPop = () => { if (inTest.current && !confirm(LEAVE)) { history.pushState(null, '', '#quiz'); return } inTest.current = false; setRoute(readHash()) }
    const onUnload = (e: BeforeUnloadEvent) => { if (inTest.current) { e.preventDefault(); e.returnValue = '' } }
    addEventListener('popstate', onPop); addEventListener('beforeunload', onUnload)
    return () => { removeEventListener('popstate', onPop); removeEventListener('beforeunload', onUnload) }
  }, [])

  const start = (kind: Kind, opts: { s?: string; c?: string; n?: number } = {}) => {
    const q = buildQuiz(kind, opts)
    if (!q) { alert('यहाँ अभी प्रश्न नहीं हैं।'); return }
    setQuiz(q); setDone(null); go('quiz', true); inTest.current = q.mode === 'exam'
  }
  const finish = (d: Done) => { inTest.current = false; setQuiz(null); setDone(d); go('result', true) }

  useEffect(() => { document.title = 'Test Series by Karan' }, [route])

  const corner = <button className="theme-btn corner" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={14} />{theme === 'dark' ? 'Day' : 'Night'}</button>
  if (cloud.status === 'loading') return <div className="login-wrap"><div className="muted">लोड हो रहा है…</div></div>
  if (!me) return <Login corner={corner} />

  const top = route.split(':')[0]
  const highlighted = top === 'subject' || top === 'chapter' ? 'subjects' : top === 'quiz' || top === 'result' ? 'tests' : top
  const tabs = TABS.filter(([k]) => k !== 'admin' || admin)
  const arg = route.slice(top.length + 1)

  return (
    <div className="shell">
      <aside className="side">
        <button className="logo" onClick={() => go('home')} aria-label="Test Series by Karan home">
          <LogoMark size={42} /><div><Wordmark /><span className="logo-sub">CGSSB / व्यापम तैयारी</span></div>
        </button>
        <nav aria-label="Main">{tabs.map(([k, n, ic]) => (
          <button key={k} className={highlighted === k ? 'on' : ''} aria-current={highlighted === k ? 'page' : undefined} title={n} onClick={() => go(k)}>
            <Icon name={ic} size={18} /><span className="lbl-long">{n}</span><span className="lbl-short">{SHORT[k] ?? n}</span>
          </button>))}</nav>
        <div className="side-foot">
          <div className="who"><span className="av">{me.full_name.trim()[0]?.toUpperCase()}</span><div><b>{me.full_name}</b>
            <span><i className={`sync-dot ${cloud.sync}`} />{cloud.sync === 'saving' ? 'सेव हो रहा है…' : cloud.sync === 'offline' ? 'ऑफ़लाइन — बाद में सेव होगा' : 'ऑनलाइन सेव'} · {admin ? 'Admin' : me.batch || 'Student'}</span></div></div>
          <div className="row"><button className="theme-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={14} />{theme === 'dark' ? 'Day' : 'Night'}</button>
            <button className="theme-btn" onClick={async () => { if (inTest.current && !confirm(LEAVE)) return; inTest.current = false; await logout(); setRoute('home'); history.replaceState(null, '', '#home') }}><Icon name="logout" size={14} />Log out</button></div>
        </div>
      </aside>
      <div className="main">
        <main>
          {top === 'home' && <Home go={go} start={start} />}
          {top === 'subjects' && <SubjectsPage go={go} />}
          {top === 'subject' && <SubjectPage id={arg} go={go} start={start} />}
          {top === 'chapter' && <ChapterPage key={arg} id={arg} go={go} start={start} />}
          {top === 'tests' && <TestsPage start={start} />}
          {top === 'quiz' && (quiz ? <QuizPage key={quiz.start} quiz={quiz} finish={finish} /> : <TestsPage start={start} />)}
          {top === 'result' && (done ? <ResultPage done={done} go={go} start={start} /> : <TestsPage start={start} />)}
          {top === 'mistakes' && <MistakesPage start={start} />}
          {top === 'progress' && <ProgressPage />}
          {top === 'admin' && (admin ? <Admin /> : <div className="empty">यह पेज केवल Admin के लिए है।</div>)}
          {!['home', 'subjects', 'subject', 'chapter', 'tests', 'quiz', 'result', 'mistakes', 'progress', 'admin'].includes(top) && <Home go={go} start={start} />}
        </main>
        <footer>Test Series by Karan · नोट्स और प्रश्न हमारे अपने शब्दों में, CGSSB (पूर्व व्यापम) परीक्षा शैली में। परीक्षा पैटर्न के लिए हमेशा cgssb.cgstate.gov.in पर आधिकारिक विज्ञापन देखें।</footer>
      </div>
    </div>
  )
}
