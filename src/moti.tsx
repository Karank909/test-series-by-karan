import { useEffect, useState } from 'react'
import { sb } from './lib/cloud'
import { Icon } from './components/ui'
import { t } from './lib/i18n'

/** Motivation posts: a photo and/or a quote, visible to students for 24 hours and then deleted by the database. */
export interface Moti { id: string; quote: string; by_line: string; img: string | null; created_at: string; expires_at: string }
const COLS = 'id,quote,by_line,img,created_at,expires_at'

export async function motiList(all = false): Promise<Moti[]> {
  let q = sb.from('ts_moti').select(COLS).order('created_at', { ascending: false }).limit(30)
  if (!all) q = q.gt('expires_at', new Date().toISOString())
  const { data, error } = await q
  if (error) throw error
  return Array.isArray(data) ? data as Moti[] : []
}
export async function motiAdd(m: { quote: string; by_line: string; img: string | null }) {
  const { error } = await sb.from('ts_moti').insert(m); if (error) throw error
}
export async function motiDelete(id: string) {
  const { error } = await sb.from('ts_moti').delete().eq('id', id); if (error) throw error
}

/** Shrink a photo in the browser (max 1080 px, JPEG) so it stays small and loads fast on phones. */
export function shrinkImage(file: File, max = 1080, quality = .8): Promise<string> {
  return new Promise((ok, bad) => {
    const url = URL.createObjectURL(file), im = new Image()
    im.onload = () => {
      const k = Math.min(1, max / Math.max(im.width, im.height))
      const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k)
      c.getContext('2d')!.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url)
      let q = quality, out = c.toDataURL('image/jpeg', q)
      while (out.length > 850_000 && q > .4) { q -= .1; out = c.toDataURL('image/jpeg', q) }
      ok(out)
    }
    im.onerror = () => { URL.revokeObjectURL(url); bad(new Error('This file is not a photo.')) }
    im.src = url
  })
}

export const hoursLeft = (m: Moti) => Math.max(0, Math.ceil((new Date(m.expires_at).getTime() - Date.now()) / 36e5))

/** Home page strip. Hidden when there is nothing posted. */
export function MotiStrip() {
  const [list, setList] = useState<Moti[]>([]), [open, setOpen] = useState<Moti | null>(null)
  useEffect(() => { motiList().then(setList).catch(() => {}) }, [])
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null) }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [open])
  if (!list.length) return null
  return <section className="moti" aria-label={t('moti.h')}>
    <div className="moti-head"><h2><Icon name="flame" size={18} /> {t('moti.h')}</h2><span className="muted small">{t('moti.sub')}</span></div>
    <div className="moti-row">{list.map(m => <button key={m.id} className={`moti-card ${m.img ? 'has-img' : ''}`} onClick={() => setOpen(m)}>
      {m.img && <img src={m.img} alt="" loading="lazy" />}
      {m.quote && <blockquote className="hi">“{m.quote}”</blockquote>}
      {m.by_line && <cite className="hi">— {m.by_line}</cite>}
    </button>)}</div>
    {open && <div className="moti-view" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
      <figure onClick={e => e.stopPropagation()}>
        <button className="moti-x" onClick={() => setOpen(null)} aria-label={t('close')}><Icon name="close" size={18} /></button>
        {open.img && <img src={open.img} alt="" />}
        {(open.quote || open.by_line) && <figcaption>{open.quote && <blockquote className="hi">“{open.quote}”</blockquote>}{open.by_line && <cite className="hi">— {open.by_line}</cite>}</figcaption>}
      </figure></div>}
  </section>
}

/** Admin → Motivation */
export function MotiAdmin({ flash, setErr }: { flash: (m: string) => void; setErr: (e: string) => void }) {
  const [list, setList] = useState<Moti[] | null>(null)
  const [quote, setQuote] = useState(''), [by, setBy] = useState(''), [img, setImg] = useState<string | null>(null), [busy, setBusy] = useState(false)
  const load = () => motiList(true).then(setList).catch(e => setErr(e.message))
  useEffect(() => { load() }, [])
  const pick = async (f?: File) => { if (!f) return; try { setImg(await shrinkImage(f)) } catch (e) { setErr((e as Error).message) } }
  const post = async () => {
    setBusy(true)
    try { await motiAdd({ quote: quote.trim(), by_line: by.trim(), img }); setQuote(''); setBy(''); setImg(null); flash('Posted. Students will see it for 24 hours.'); load() } catch (e) { setErr((e as Error).message) }
    setBusy(false)
  }
  const del = async (m: Moti) => { if (!confirm('Delete this post now?')) return; try { await motiDelete(m.id); flash('Deleted.'); load() } catch (e) { setErr((e as Error).message) } }
  return <div className="panel moti-admin">
    <h2 className="h-sub"><Icon name="flame" size={16} />Motivation</h2>
    <p className="muted small" style={{ margin: 0 }}>Post a photo, a quote or both. It shows at the top of every student's home page and is deleted automatically after 24 hours.</p>
    <div className="moti-form">
      <label className={`moti-drop ${img ? 'has' : ''}`}>
        {img ? <img src={img} alt="Selected photo" /> : <span><Icon name="upload" size={22} /><b>Add photo</b><small>JPG / PNG — optional</small></span>}
        <input type="file" accept="image/*" onChange={e => pick(e.target.files?.[0])} />
      </label>
      <div className="moti-fields">
        {img && <button className="btn sm" onClick={() => setImg(null)}><Icon name="trash" size={13} /> Remove photo</button>}
        <label>Quote<textarea className="inp hi" rows={3} maxLength={600} value={quote} onChange={e => setQuote(e.target.value)} placeholder="मेहनत का कोई विकल्प नहीं होता।" /></label>
        <label>Name (optional)<input className="inp hi" maxLength={120} value={by} onChange={e => setBy(e.target.value)} placeholder="e.g. Karan sir, or a topper's name" /></label>
        <button className="btn primary" disabled={busy || (!quote.trim() && !img)} onClick={post}><Icon name="send" size={14} /> {busy ? 'Posting…' : 'Post for 24 hours'}</button>
      </div>
    </div>
    <h3 style={{ margin: '8px 0 0' }}>Live now</h3>
    {!list ? <div className="empty">Loading…</div> : !list.length ? <div className="empty">Nothing posted. Students see no motivation section until you add one.</div> :
      <div className="moti-alist">{list.map(m => { const h = hoursLeft(m); return <div key={m.id} className="moti-arow">
        {m.img ? <img src={m.img} alt="" /> : <span className="moti-noimg"><Icon name="flame" size={18} /></span>}
        <div><b className="hi">{m.quote || '(photo only)'}</b>{m.by_line && <span className="muted small hi"> — {m.by_line}</span>}
          <div className={`small ${h ? 'muted' : 'bad-txt2'}`}>{h ? `Disappears in about ${h} hour${h > 1 ? 's' : ''}` : 'Expired — will be deleted within 15 minutes'}</div></div>
        <button className="btn sm danger" onClick={() => del(m)}><Icon name="trash" size={13} /> Delete</button></div> })}</div>}
  </div>
}
