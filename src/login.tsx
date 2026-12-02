import { useState } from 'react'
import { login, useCloud } from './lib/cloud'
import { LogoMark } from './components/Logo'
import { Icon } from './components/ui'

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
        <div className="login-brand"><LogoMark size={56} /><div><b>Test Series by Karan</b><span>CGSSB (व्यापम) परीक्षा की तैयारी</span></div></div>
        <h1>नमस्ते! लॉगिन करें</h1>
        <p className="muted">Typing by Karan वाला ही यूज़रनेम और पासवर्ड यहाँ चलेगा। Use the same username and password as Typing by Karan.</p>
        <div className="login-feats"><span><Icon name="read" size={11} />नोट्स</span><span><Icon name="story" size={11} />कहानी से समझें</span><span><Icon name="tests" size={11} />मॉक टेस्ट</span><span><Icon name="mistakes" size={11} />गलतियों की कॉपी</span></div>
        <label className="lf"><span>Username</span>
          <span className="inp-ic"><Icon name="user" size={14} /><input className="inp" value={u} onChange={e => setU(e.target.value.toLowerCase().replace(/\s/g, ''))} autoComplete="username" autoCapitalize="off" autoFocus required placeholder="e.g. priya" /></span></label>
        <label className="lf"><span>Password</span>
          <div className="pw inp-ic"><Icon name="key" size={14} /><input className="inp" type={show ? 'text' : 'password'} value={p} onChange={e => setP(e.target.value)} autoComplete="current-password" required />
            <button type="button" className="link" onClick={() => setShow(s => !s)}><Icon name={show ? 'eyeoff' : 'eye'} size={14} /><span className="sr">{show ? 'Hide' : 'Show'}</span></button></div></label>
        {err && <p className="bad-txt"><Icon name="bad" size={14} /> {err}</p>}
        <button className="btn primary lg" disabled={busy || !u || !p}><Icon name="login" size={15} />{busy ? 'लॉगिन हो रहा है…' : 'लॉगिन करें'}</button>
        <p className="muted small">पासवर्ड भूल गए? Karan से नया पासवर्ड लें।</p>
      </form>
    </div>
  )
}
