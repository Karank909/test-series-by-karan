import { useCallback, useEffect, useRef, useState } from 'react'
import { Home, SubjectsPage, SubjectPage, ChapterPage, TestsPage, QuizPage, ResultPage, MistakesPage, ProgressPage, PyqPage, type Nav } from './pages'
import { Admin } from './admin'
import { ExamPage } from './exam'
import { Login } from './login'
import { initCloud, useCloud, logout, type SeriesTest } from './lib/cloud'
import { buildQuiz, type Kind, type Quiz } from './lib/engine'
import type { Q } from './data/types'
import { Icon } from './components/ui'
import { LogoMark, Wordmark } from './components/Logo'
import { SettingsPage } from './settings'
import { applyTheme, applyLook, initialTheme, useTheme } from './theme'
import { t, useLang, setLang, type TKey } from './lib/i18n'
import './extra.css'
import './theme.css'
import './design.css'
import './looks.css'
import './app.css'

applyTheme(initialTheme())
applyLook()

const TABS = ['home', 'subjects', 'tests', 'pyq', 'mistakes', 'progress', 'settings', 'admin'] as const
const ICON: Record<string, string> = { home: 'home', subjects: 'subjects', tests: 'tests', mistakes: 'mistakes', progress: 'progress', pyq: 'passage', settings: 'settings', admin: 'admin' }
const GROUP_START: Record<string, TKey> = { home: 'grp.study', tests: 'grp.tests', mistakes: 'grp.track', settings: 'grp.account' }
const SHORT: Record<string, TKey> = { subjects: 'nav.subjects.s', mistakes: 'nav.mistakes.s', pyq: 'nav.pyq.s' }
const readHash = () => decodeURIComponent(location.hash.replace('#', '')) || 'home'

export interface Done { quiz: Quiz; secs: number }

export default function App() {
  const [route, setRoute] = useState(readHash)
  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [done, setDone] = useState<Done | null>(null)
  const cloud = useCloud()
  const me = cloud.me
  const [theme, setTheme] = useTheme()
  const lang = useLang()
  const LEAVE = t('leave')
  const inTest = useRef(false)
  useEffect(() => { initCloud() }, [])
  const admin = me?.role === 'admin'

  const go: Nav = useCallback((r: string, force?: boolean) => {
    if (!force && inTest.current && !confirm(LEAVE)) return
    inTest.current = false
    setRoute(r)
    if (location.hash !== '#' + r) history.pushState(null, '', '#' + r)
    window.scrollTo({ top: 0 })
  }, [LEAVE])
  useEffect(() => {
    const onPop = () => { if (inTest.current && !confirm(LEAVE)) { history.pushState(null, '', '#quiz'); return } inTest.current = false; setRoute(readHash()) }
    const onUnload = (e: BeforeUnloadEvent) => { if (inTest.current) { e.preventDefault(); e.returnValue = '' } }
    addEventListener('popstate', onPop); addEventListener('beforeunload', onUnload)
    return () => { removeEventListener('popstate', onPop); removeEventListener('beforeunload', onUnload) }
  }, [LEAVE])

  const start = (kind: Kind, opts: { s?: string; c?: string; n?: number; test?: SeriesTest; qs?: Q[] } = {}) => {
    const q = buildQuiz(kind, opts)
    if (!q) { alert(t('noq')); return }
    setQuiz(q); setDone(null); go('quiz', true); inTest.current = q.mode === 'exam'
  }
  const finish = (d: Done) => { inTest.current = false; setQuiz(null); setDone(d); go('result', true) }

  useEffect(() => { document.title = 'Test Series · Karan Typing & Computer Institute' }, [route])

  const langBtn = (cls: string) => <button className={cls} onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')} title="हिंदी / English"><Icon name="lang" size={14} />{t('lang.switch')}</button>
  const corner = <div className="corner-btns">{langBtn('theme-btn')}<button className="theme-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={14} />{theme === 'dark' ? t('day') : t('night')}</button></div>
  if (cloud.status === 'loading') return <div className="login-wrap"><div className="muted">{t('loading')}</div></div>
  if (!me) return <Login corner={corner} />

  const top = route.split(':')[0]
  if (top === 'quiz' && quiz?.mode === 'exam') return <ExamPage key={quiz.start} quiz={quiz} finish={finish} quit={() => { inTest.current = false; setQuiz(null); history.back() }} />
  const highlighted = top === 'subject' || top === 'chapter' ? 'subjects' : top === 'quiz' || top === 'result' ? 'tests' : top
  const tabs = TABS.filter(k => k !== 'admin' || admin)
  const arg = route.slice(top.length + 1)

  return (
    <div className="shell">
      <aside className="side">
        <button className="logo" onClick={() => go('home')} aria-label="Karan Typing & Computer Institute — Test Series home">
          <LogoMark size={42} /><div><Wordmark /><span className="logo-sub">{t('logo.sub')}</span></div>
        </button>
        <nav aria-label="Main">{tabs.map(k => { const n = t(`nav.${k}` as TKey); return (<span key={k} style={{ display: 'contents' }}>
          {GROUP_START[k] && <div className="nav-label">{t(GROUP_START[k])}</div>}
          <button className={highlighted === k ? 'on' : ''} aria-current={highlighted === k ? 'page' : undefined} title={n} onClick={() => go(k)}>
            <Icon name={ICON[k]} size={18} /><span className="lbl-long">{n}</span><span className="lbl-short">{SHORT[k] ? t(SHORT[k]) : n}</span>
          </button></span>) })}</nav>
        <div className="side-foot">
          <div className="who"><span className="av">{me.full_name.trim()[0]?.toUpperCase()}</span><div><b>{me.full_name}</b>
            <span><i className={`sync-dot ${cloud.sync}`} />{cloud.sync === 'saving' ? t('sync.saving') : cloud.sync === 'offline' ? t('sync.offline') : t('sync.saved')} · {admin ? 'Admin' : me.batch || 'Student'}</span></div></div>
          {langBtn('theme-btn lang-btn')}
          <div className="row"><button className="theme-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={14} />{theme === 'dark' ? t('day') : t('night')}</button>
            <button className="theme-btn" onClick={async () => { if (inTest.current && !confirm(LEAVE)) return; inTest.current = false; await logout(); setRoute('home'); history.replaceState(null, '', '#home') }}><Icon name="logout" size={14} />{t('logout')}</button></div>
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
          {top === 'pyq' && <PyqPage start={start} />}
          {top === 'mistakes' && <MistakesPage start={start} />}
          {top === 'progress' && <ProgressPage />}
          {top === 'settings' && <SettingsPage />}
          {top === 'admin' && (admin ? <Admin /> : <div className="empty">{t('adminOnly')}</div>)}
          {!['home', 'subjects', 'subject', 'chapter', 'tests', 'pyq', 'quiz', 'result', 'mistakes', 'progress', 'settings', 'admin'].includes(top) && <Home go={go} start={start} />}
        </main>
        <footer>{t('footer')}</footer>
      </div>
    </div>
  )
}
