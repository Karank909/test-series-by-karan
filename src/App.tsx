import { useCallback, useEffect, useRef, useState } from 'react'
import { Home, SubjectsPage, SubjectPage, ChapterPage, TestsPage, QuizPage, ResultPage, MistakesPage, ProgressPage, PyqPage, type Nav } from './pages'
import { Admin } from './admin'
import { ExamPage } from './exam'
import { Login } from './login'
import { initCloud, useCloud, logout, isAdminView, type SeriesTest } from './lib/cloud'
import { buildQuiz, type Kind, type Quiz } from './lib/engine'
import type { Q } from './data/types'
import { Icon } from './components/ui'
import { LogoMark, Wordmark } from './components/Logo'
import { SettingsPage } from './settings'
import { applyTheme, applyLook, applyWarm, initialTheme, useTheme, useWarm } from './theme'
import { t, useLang, setLang, useQLang, setQLang, type TKey } from './lib/i18n'
import './extra.css'
import './theme.css'
import './design.css'
import './looks.css'
import './app.css'
import './studio.css'
import './system.css'

applyTheme(initialTheme())
applyLook()
applyWarm()

const TABS = ['home', 'subjects', 'tests', 'pyq', 'mistakes', 'progress', 'settings', 'admin'] as const
const ICON: Record<string, string> = { home: 'home', subjects: 'subjects', tests: 'tests', mistakes: 'mistakes', progress: 'progress', pyq: 'papers', settings: 'settings', admin: 'admin' }
const GROUP_START: Record<string, TKey> = { home: 'grp.study', tests: 'grp.tests', mistakes: 'grp.track', settings: 'grp.account' }
/** On phones the bottom bar keeps 5 tabs; these open from the profile sheet or inside Tests. */
const PHONE_HIDE = new Set(['pyq', 'settings', 'admin'])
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
  const [sheet, setSheet] = useState(false)
  useEffect(() => { initCloud() }, [])
  const admin = isAdminView(me)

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

  const start = (kind: Kind, opts: { s?: string; c?: string; n?: number; test?: SeriesTest; qs?: Q[]; set?: number } = {}) => {
    const q = buildQuiz(kind, opts)
    if (!q) { alert(t('noq')); return }
    setQuiz(q); setDone(null); go('quiz', true); inTest.current = q.mode === 'exam'
  }
  const finish = (d: Done) => { inTest.current = false; setQuiz(null); setDone(d); go('result', true) }

  useEffect(() => { document.title = 'Test Series · Karan Typing & Computer Institute' }, [route])

  const ql = useQLang(), [warm, , toggleWarm] = useWarm()
  // quick switches live in the sidebar footer toolbar and the phone profile sheet
  const warmTip = `${t('eye')}: ${warm !== 'off' ? 'ON' : 'OFF'}`
  if (cloud.status === 'loading') return <div className="login-wrap"><div className="muted">{t('loading')}</div></div>
  // login screen: only the menu-language switch and day/night, kept small
  const loginCorner = <div className="corner-btns login-corner"><button className="theme-btn" onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')} aria-label="हिंदी / English">{lang === 'hi' ? 'English' : 'हिंदी'}</button>
    <button className="theme-btn icon-only" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? t('day') : t('night')}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={14} /></button></div>
  if (!me) return <Login corner={loginCorner} />

  const top = route.split(':')[0]
  if (top === 'quiz' && quiz?.mode === 'exam') return <ExamPage key={quiz.start} quiz={quiz} finish={finish} quit={() => { inTest.current = false; setQuiz(null); history.back() }} />
  const highlighted = top === 'subject' || top === 'chapter' ? 'subjects' : top === 'quiz' || top === 'result' ? 'tests' : top
  const tabs = TABS.filter(k => k !== 'admin' || admin)
  const arg = route.slice(top.length + 1)
  const phoneOn = highlighted === 'pyq' ? 'tests' : highlighted
  const pageTitle = t(`nav.${['home', 'subjects', 'tests', 'pyq', 'mistakes', 'progress', 'settings', 'admin'].includes(highlighted) ? highlighted : 'home'}` as TKey)
  const doLogout = async () => { if (inTest.current && !confirm(LEAVE)) return; inTest.current = false; setSheet(false); await logout(); setRoute('home'); history.replaceState(null, '', '#home') }
  const initial = me.full_name.trim()[0]?.toUpperCase()

  return (
    <div className="shell">
      <aside className="side">
        <button className="logo" onClick={() => go('home')} aria-label="Karan Typing & Computer Institute — Test Series home">
          <LogoMark size={42} /><div><Wordmark /><span className="logo-sub">{t('logo.sub')}</span></div>
        </button>
        <nav aria-label="Main">{tabs.map(k => { const n = t(`nav.${k}` as TKey); return (<span key={k} style={{ display: 'contents' }}>
          {GROUP_START[k] && <div className="nav-label">{t(GROUP_START[k])}</div>}
          <button className={`${highlighted === k ? 'on' : ''} ${phoneOn === k ? 'm-on' : ''} ${PHONE_HIDE.has(k) ? 'm-hide' : ''}`} aria-current={highlighted === k ? 'page' : undefined} title={n} onClick={() => go(k)}>
            <Icon name={ICON[k]} size={18} /><span className="lbl-long">{n}</span><span className="lbl-short">{SHORT[k] ? t(SHORT[k]) : n}</span>
          </button></span>) })}</nav>
        <div className="side-foot">
          <div className="who"><span className="av">{me.full_name.trim()[0]?.toUpperCase()}</span><div><b>{me.full_name}</b>
            <span><i className={`sync-dot ${cloud.sync}`} />{cloud.sync === 'saving' ? t('sync.saving') : cloud.sync === 'offline' ? t('sync.offline') : t('sync.saved')} · {admin ? 'Admin' : me.batch || 'Student'}</span></div></div>
          <div className="foot-tools" role="toolbar" aria-label={t('u.menu')}>
            <button className="ft-btn ft-lang" onClick={() => setQLang(ql === 'hi' ? 'en' : 'hi')} data-tip={t(ql === 'hi' ? 'qlang.hi' : 'qlang.en')} aria-label={t(ql === 'hi' ? 'qlang.hi' : 'qlang.en')}><Icon name="lang" size={15} /><span>{ql === 'hi' ? 'हिं' : 'EN'}</span></button>
            <button className={`ft-btn ${warm !== 'off' ? 'on' : ''}`} onClick={toggleWarm} data-tip={warmTip} aria-label={warmTip} aria-pressed={warm !== 'off'}><Icon name="eye" size={16} /></button>
            <button className="ft-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} data-tip={theme === 'dark' ? t('day') : t('night')} aria-label={theme === 'dark' ? t('day') : t('night')}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} /></button>
            <button className="ft-btn ft-out" onClick={doLogout} data-tip={t('logout')} aria-label={t('logout')}><Icon name="logout" size={16} /></button>
          </div>
        </div>
      </aside>
      <header className="appbar">
        <button className="appbar-logo" onClick={() => go('home')} aria-label="Home"><LogoMark size={34} /></button>
        <b className="appbar-title">{pageTitle}</b>
        <button className="appbar-av" onClick={() => setSheet(true)} aria-label={t('u.menu')} aria-haspopup="dialog"><span className="av">{initial}</span></button>
      </header>
      {sheet && <div className="sheet-wrap" role="dialog" aria-modal="true" aria-label={t('u.menu')} onClick={e => { if (e.target === e.currentTarget) setSheet(false) }}>
        <div className="sheet">
          <div className="sheet-who"><span className="av lg">{initial}</span><div><b>{me.full_name}</b><span>{me.username}{me.batch ? ' · ' + me.batch : ''}</span>
            <span><i className={`sync-dot ${cloud.sync}`} />{cloud.sync === 'saving' ? t('sync.saving') : cloud.sync === 'offline' ? t('sync.offline') : t('sync.saved')}</span></div></div>
          <button className="sheet-row" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />{theme === 'dark' ? t('day') : t('night')}</button>
          <button className="sheet-row" onClick={() => setQLang(ql === 'hi' ? 'en' : 'hi')}><Icon name="lang" size={18} />{t(ql === 'hi' ? 'qlang.hi' : 'qlang.en')}</button>
          <button className="sheet-row" onClick={toggleWarm} aria-pressed={warm !== 'off'}><Icon name="eye" size={18} />{t('eye')}: {warm !== 'off' ? 'ON' : 'OFF'}</button>
          <button className="sheet-row" onClick={() => { setSheet(false); go('pyq') }}><Icon name="passage" size={18} />{t('nav.pyq')}</button>
          <button className="sheet-row" onClick={() => { setSheet(false); go('settings') }}><Icon name="settings" size={18} />{t('nav.settings')}</button>
          {admin && <button className="sheet-row" onClick={() => { setSheet(false); go('admin') }}><Icon name="admin" size={18} />{t('nav.admin')}</button>}
          <button className="sheet-row danger" onClick={doLogout}><Icon name="logout" size={18} />{t('logout')}</button>
          <button className="btn sheet-close" onClick={() => setSheet(false)}>{t('u.close')}</button>
        </div>
      </div>}
      <div className="main">
        <main>
          {top === 'home' && <Home go={go} start={start} />}
          {top === 'subjects' && <SubjectsPage go={go} />}
          {top === 'subject' && <SubjectPage id={arg} go={go} start={start} />}
          {top === 'chapter' && <ChapterPage key={arg} id={arg} go={go} start={start} />}
          {top === 'tests' && <TestsPage start={start} go={go} />}
          {top === 'quiz' && (quiz ? <QuizPage key={quiz.start} quiz={quiz} finish={finish} /> : <TestsPage start={start} go={go} />)}
          {top === 'result' && (done ? <ResultPage done={done} go={go} start={start} /> : <TestsPage start={start} go={go} />)}
          {top === 'pyq' && <PyqPage start={start} go={go} />}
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
