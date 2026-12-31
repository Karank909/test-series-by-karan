import { useState } from 'react'
import { login, useCloud, getMode, type Mode } from './lib/cloud'
import { LogoMark } from './components/Logo'
import { Icon } from './components/ui'
import { t } from './lib/i18n'

export function Login({ corner }: { corner?: React.ReactNode }) {
  const err0 = useCloud().error
  const [u, setU] = useState('')
  const [p, setP] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(err0)
  const [mode, setMode] = useState<Mode>(getMode)
  const admin = mode === 'admin'
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr('')
    try { await login(u, p, mode) } catch (x) { setErr((x as Error).message) } finally { setBusy(false) }
  }
  return (
    <div className="login-wrap">
      {corner}
      <form className={`login login-simple ${admin ? 'is-admin' : ''}`} onSubmit={submit}>
        <div className="ls-head"><LogoMark size={52} /><h1>Test Series By Karan</h1><p>{t('login.sub')}</p></div>
        <div className="ls-tabs" role="tablist" aria-label={t('login.as')}>
          {(['student', 'admin'] as const).map(m => <button key={m} type="button" role="tab" aria-selected={mode === m} className={mode === m ? 'on' : ''} onClick={() => { setMode(m); setErr('') }}>
            <Icon name={m === 'admin' ? 'admin' : 'user'} size={13} />{t(m === 'admin' ? 'login.admin' : 'login.student')}</button>)}
        </div>
        <label className="lf"><span>{t('login.user')}</span>
          <span className="inp-ic"><Icon name="user" size={14} /><input className="inp" value={u} onChange={e => setU(e.target.value.toLowerCase().replace(/\s/g, ''))} autoComplete="username" autoCapitalize="off" autoFocus required /></span></label>
        <label className="lf"><span>{t('login.pass')}</span>
          <div className="pw inp-ic"><Icon name="key" size={14} /><input className="inp" type={show ? 'text' : 'password'} value={p} onChange={e => setP(e.target.value)} autoComplete="current-password" required />
            <button type="button" className="link" onClick={() => setShow(s => !s)}><Icon name={show ? 'eyeoff' : 'eye'} size={14} /><span className="sr">{show ? t('hide') : t('show')}</span></button></div></label>
        {err && <p className="bad-txt" role="alert"><Icon name="bad" size={14} /> {err}</p>}
        <button className="btn primary lg" disabled={busy || !u || !p}>{busy ? t('login.busy') : t(admin ? 'login.btnAdmin' : 'login.btn')}</button>
        <p className="ls-help">{t(admin ? 'login.adminHelp' : 'login.forgot')}</p>
      </form>
      <p className="ls-foot">Karan Typing &amp; Computer Institute, Bhilai</p>
    </div>
  )
}
