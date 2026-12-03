import { useState } from 'react'
import { login, useCloud } from './lib/cloud'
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
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr('')
    try { await login(u, p) } catch (x) { setErr((x as Error).message) } finally { setBusy(false) }
  }
  return (
    <div className="login-wrap">
      {corner}
      <form className="login" onSubmit={submit}>
        <div className="login-brand"><LogoMark size={56} /><div><b>Karan Typing &amp; Computer Institute</b><span>{t('login.sub')}</span></div></div>
        <h1>{t('login.h')}</h1>
        <p className="muted">{t('login.p')}</p>
        <div className="login-feats"><span><Icon name="read" size={11} />{t('login.f1')}</span><span><Icon name="story" size={11} />{t('login.f2')}</span><span><Icon name="tests" size={11} />{t('login.f3')}</span><span><Icon name="mistakes" size={11} />{t('login.f4')}</span></div>
        <label className="lf"><span>{t('login.user')}</span>
          <span className="inp-ic"><Icon name="user" size={14} /><input className="inp" value={u} onChange={e => setU(e.target.value.toLowerCase().replace(/\s/g, ''))} autoComplete="username" autoCapitalize="off" autoFocus required placeholder="e.g. priya" /></span></label>
        <label className="lf"><span>{t('login.pass')}</span>
          <div className="pw inp-ic"><Icon name="key" size={14} /><input className="inp" type={show ? 'text' : 'password'} value={p} onChange={e => setP(e.target.value)} autoComplete="current-password" required />
            <button type="button" className="link" onClick={() => setShow(s => !s)}><Icon name={show ? 'eyeoff' : 'eye'} size={14} /><span className="sr">{show ? t('hide') : t('show')}</span></button></div></label>
        {err && <p className="bad-txt"><Icon name="bad" size={14} /> {err}</p>}
        <button className="btn primary lg" disabled={busy || !u || !p}><Icon name="login" size={15} />{busy ? t('login.busy') : t('login.btn')}</button>
        <p className="muted small">{t('login.forgot')}</p>
      </form>
    </div>
  )
}
