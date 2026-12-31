import { useSyncExternalStore } from 'react'
import { createClient } from '@supabase/supabase-js'
import type { Q } from '../data/types'

// Same Supabase project as Typing by Karan: one username + password for both websites.
const URL = 'https://sqvkswfvcqbjggchiixw.supabase.co'
const KEY = 'sb_publishable_CuJZy5lU3fsIS62wdviQsA_stKN_CFb'
export const sb = createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'tsbk-auth' } })
const emailOf = (u: string) => `${u.trim().toLowerCase()}@typing-by-karan.vercel.app`

export interface Me { id: string; username: string; full_name: string; role: 'admin' | 'student'; batch: string; phone: string; active: boolean }
export interface Attempt { c: number; w: number; last: string }
export interface Mistake { st: number; due: string }
export interface Result { kind: string; s?: string; c?: string; score: number; total: number; date: string; secs: number; testId?: string; marks?: number; max?: number
  /** practice set number (0-based) inside a chapter */
  set?: number }
export interface Progress { att: Record<string, Attempt>; mis: Record<string, Mistake>; daily: Record<string, number>; results: Result[]; chaptersRead: Record<string, string> }
/** A test the admin builds: random (or fixed) questions from chosen subjects/chapters, own timing and marking. */
export interface SeriesTest {
  id: string; title: string; note?: string
  /** subject ids ('cg') or chapter ids ('cg.rivers') */
  sources: string[]
  count: number; mins: number; marks: number; negOn: boolean; neg: number
  /** true = everyone gets the same questions (fair rank list); false = new random set each attempt */
  fixed: boolean
  /** 0 = unlimited */
  attempts: number
  start?: string; end?: string; published: boolean; showAns: boolean; created: string
  /** optional: how many questions to take from each source (keys = items of sources). When set, count = sum. */
  quota?: Record<string, number>
}
export interface Settings { mockMinsPerQ?: number; mockNegOn?: boolean; mockNeg?: number; chapterMinsPerQ?: number
  /** true = a student can stay logged in on only one device; a new login logs the old device out */
  oneDevice?: boolean }
export interface Content { notice?: string; questions?: Q[]; notes?: { id: string; c: string; t: string; pts: string[] }[]; examDate?: string; examName?: string
  tests?: SeriesTest[]; edits?: Record<string, Q>; hidden?: string[]; settings?: Settings }
export interface AttemptRow { id?: number; user_id: string; test_id: string; name: string; marks: number; max_marks: number; correct: number; wrong: number; skipped: number; secs: number; created_at?: string }
export type Sync = 'idle' | 'saving' | 'saved' | 'offline'

export const emptyProgress = (): Progress => ({ att: {}, mis: {}, daily: {}, results: [], chaptersRead: {} })
const norm = (p: Partial<Progress> | null | undefined): Progress => ({ ...emptyProgress(), ...(p ?? {}) })

interface St { status: 'loading' | 'out' | 'in'; me: Me | null; prog: Progress; content: Content; sync: Sync; error: string }
let st: St = { status: 'loading', me: null, prog: emptyProgress(), content: {}, sync: 'idle', error: '' }
const ls = new Set<() => void>()
const set = (p: Partial<St>) => { st = { ...st, ...p }; ls.forEach(l => l()) }
export const useCloud = () => useSyncExternalStore(cb => { ls.add(cb); return () => { ls.delete(cb) } }, () => st)
export const getCloud = () => st

const cacheKey = (id: string) => 'tsbk-prog-' + id
const saveCache = (id: string, p: Progress, dirty: boolean) => { try { localStorage.setItem(cacheKey(id), JSON.stringify({ p, dirty })) } catch { /* ignore */ } }
const readCache = (id: string): { p: Progress; dirty: boolean } | null => { try { const v = localStorage.getItem(cacheKey(id)); return v ? JSON.parse(v) : null } catch { return null } }

export function friendlyError(e: unknown): string {
  const m = (e as { message?: string })?.message ?? String(e)
  if (/invalid login credentials/i.test(m)) return 'गलत यूज़रनेम या पासवर्ड। / Wrong username or password.'
  if (/banned|disabled/i.test(m)) return 'यह अकाउंट बंद है — Karan से संपर्क करें।'
  if (/fetch|network|Failed to/i.test(m)) return 'इंटरनेट नहीं है। नेटवर्क जाँचकर फिर कोशिश करें।'
  return m
}

// ---------------------------------------------------------------- summary the admin sees
export function summarize(p: Progress) {
  let c = 0, w = 0
  for (const a of Object.values(p.att)) { c += a.c; w += a.w }
  const tests = p.results.filter(r => r.kind !== 'practice')
  const last = p.results.length ? p.results[p.results.length - 1].date : null
  const bySubject: Record<string, { c: number; w: number }> = {}
  for (const [id, a] of Object.entries(p.att)) { const s = id.split('.')[0]; const b = bySubject[s] ?? (bySubject[s] = { c: 0, w: 0 }); b.c += a.c; b.w += a.w }
  return { acc: c + w ? Math.round(c * 100 / (c + w)) : null, answered: c + w, seen: Object.keys(p.att).length, tests: tests.length,
    best: Math.max(0, ...tests.map(r => Math.round(r.score * 100 / Math.max(1, r.total)))), mistakes: Object.keys(p.mis).length, last,
    bySubject: Object.fromEntries(Object.entries(bySubject).map(([k, v]) => [k, Math.round(v.c * 100 / Math.max(1, v.c + v.w))])) }
}
export type Summary = ReturnType<typeof summarize>

// ---------------------------------------------------------------- save progress (debounced)
let timer: ReturnType<typeof setTimeout> | null = null
let lastPushed: Progress | null = null
async function push() {
  timer = null
  const me = st.me; if (!me) return
  const data = st.prog; if (data === lastPushed) return
  set({ sync: 'saving' })
  const { error } = await sb.from('ts_state').upsert({ user_id: me.id, state: data, summary: summarize(data), updated_at: new Date().toISOString() })
  if (error) { set({ sync: 'offline' }); return }
  lastPushed = data
  if (st.prog === data) saveCache(me.id, data, false)
  set({ sync: 'saved' })
}
export const flush = () => { if (timer) { clearTimeout(timer); return push() } }
export function updateProgress(fn: (p: Progress) => Progress) {
  const next = fn(st.prog)
  set({ prog: next })
  if (st.me) {
    saveCache(st.me.id, next, true)
    if (timer) clearTimeout(timer)
    timer = setTimeout(push, 1200)
  }
}
setInterval(() => { if (st.me && st.sync === 'offline') push() }, 30000)
addEventListener('online', () => { if (st.me) push() })
addEventListener('beforeunload', () => { if (timer) push() })

// ---------------------------------------------------------------- content added by the teacher
export async function pullContent() {
  const { data } = await sb.from('ts_content').select('data').eq('id', 1).maybeSingle()
  if (data) set({ content: (data.data ?? {}) as Content })
}
export async function saveContent(patch: Partial<Content>) {
  const content = { ...st.content, ...patch }
  const { error } = await sb.from('ts_content').update({ data: content, updated_at: new Date().toISOString() }).eq('id', 1)
  if (error) throw new Error(friendlyError(error))
  set({ content })
}

// ---------------------------------------------------------------- sign in / out
async function enter(userId: string) {
  const { data: me, error } = await sb.from('profiles').select('*').eq('id', userId).maybeSingle()
  if (error || !me) {
    const cached = readCache(userId)
    if (cached) { set({ status: 'in', me: { id: userId, username: '', full_name: 'Student', role: 'student', batch: '', phone: '', active: true }, prog: norm(cached.p), sync: 'offline' }); return }
    await sb.auth.signOut({ scope: 'local' }); set({ status: 'out', me: null, error: friendlyError(error ?? 'Account not found') }); return
  }
  if (!me.active) { await sb.auth.signOut({ scope: 'local' }); set({ status: 'out', me: null, error: 'यह अकाउंट बंद है — Karan से संपर्क करें।' }); return }
  const { data: row } = await sb.from('ts_state').select('state').eq('user_id', userId).maybeSingle()
  const cached = readCache(userId)
  const prog = cached?.dirty ? norm(cached.p) : norm(row?.state as Progress)
  lastPushed = cached?.dirty ? null : prog
  set({ status: 'in', me: me as Me, prog, error: '', sync: 'saved' })
  pullContent()
  if (cached?.dirty || !row) push()
  startDeviceWatch()
}
/** Which door the person came in through. Admin tools show only after an admin login; an admin using the
 *  student login sees the site exactly as students do. (Database rules still decide what anyone can change.) */
export type Mode = 'student' | 'admin'
const MODE_KEY = 'tsbk-mode'
export const getMode = (): Mode => { try { return localStorage.getItem(MODE_KEY) === 'admin' ? 'admin' : 'student' } catch { return 'student' } }
export const isAdminView = (me: Me | null | undefined) => me?.role === 'admin' && getMode() === 'admin'
export async function login(username: string, password: string, mode: Mode = 'student') {
  const { data, error } = await sb.auth.signInWithPassword({ email: emailOf(username), password })
  if (error) throw new Error(friendlyError(error))
  if (mode === 'admin') {
    const { data: pr } = await sb.from('profiles').select('role').eq('id', data.user.id).maybeSingle()
    if (pr?.role !== 'admin') {
      await sb.auth.signOut({ scope: 'local' })
      throw new Error(getLangSafe() === 'en' ? 'This is not an admin account. Please use Student login.' : 'यह एडमिन अकाउंट नहीं है — कृपया छात्र लॉगिन से लॉगिन करें।')
    }
  }
  try { localStorage.setItem(MODE_KEY, mode) } catch { /* ignore */ }
  await sb.rpc('ts_claim_device', { p_ua: navigator.userAgent }).then(() => {}, () => {})
  await enter(data.user.id)
}
const getLangSafe = () => { try { return localStorage.getItem('tsbk-lang') } catch { return 'hi' } }
export async function logout(reason = '') {
  const me = st.me
  stopDeviceWatch()
  if (me) { try { await flush(); if (st.prog !== lastPushed) await push() } catch { /* offline: progress stays in the local cache */ } }
  // 'local' = only this browser; the student's other devices and Typing by Karan stay logged in
  await sb.auth.signOut({ scope: 'local' }).catch(() => {})
  if (me) { try { localStorage.removeItem(cacheKey(me.id)) } catch { /* ignore */ } }
  lastPushed = null
  set({ status: 'out', me: null, prog: emptyProgress(), content: {}, sync: 'idle', error: reason })
}
export async function initCloud() {
  const { data } = await sb.auth.getSession()
  if (data.session) await enter(data.session.user.id)
  else set({ status: 'out' })
  addEventListener('focus', () => { if (st.status === 'in') pullContent() })
}

// ---------------------------------------------------------------- devices (one-device rule)
let watch: ReturnType<typeof setInterval> | undefined
const onVisible = () => { if (document.visibilityState === 'visible') deviceCheck() }
async function deviceCheck() {
  if (st.status !== 'in') return
  const { data, error } = await sb.rpc('ts_device_check', { p_ua: navigator.userAgent })
  if (error || data === 'ok' || st.status !== 'in') return
  await logout(data === 'other'
    ? 'आपका अकाउंट किसी दूसरे डिवाइस पर लॉग इन हुआ है, इसलिए यहाँ से लॉग आउट कर दिया गया। (Logged in on another device.)'
    : 'आपको इस डिवाइस से लॉग आउट कर दिया गया है। फिर से लॉग इन करें। (You were logged out.)')
}
function startDeviceWatch() {
  stopDeviceWatch()
  deviceCheck()
  watch = setInterval(deviceCheck, 60_000)
  document.addEventListener('visibilitychange', onVisible)
}
function stopDeviceWatch() {
  if (watch) clearInterval(watch)
  watch = undefined
  document.removeEventListener('visibilitychange', onVisible)
}
export interface DeviceRow { user_id: string; session_id: string; ua: string | null; ip: string | null; created_at: string; last_seen: string; active: boolean }
export async function adminDevices(): Promise<DeviceRow[]> {
  const { data, error } = await sb.rpc('ts_admin_devices')
  if (error) throw new Error(friendlyError(error))
  return (data ?? []) as DeviceRow[]
}
/** keep = session to leave logged in (others are logged out); no keep = log out everywhere on this site */
export const adminLogoutDevices = (user: string, keep?: string) => rpc('ts_admin_logout', { p_user: user, p_keep: keep ?? null })
/** "Chrome · Android phone" from a browser user-agent string */
export function deviceName(ua?: string | null): string {
  if (!ua) return 'Unknown device'
  const b = /Edg\//.test(ua) ? 'Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser'
  const o = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? (/Mobile/.test(ua) ? 'Android phone' : 'Android tablet') : /Windows/.test(ua) ? 'Windows PC' : /Mac OS X/.test(ua) ? 'Mac' : /CrOS/.test(ua) ? 'Chromebook' : /Linux/.test(ua) ? 'Linux PC' : 'device'
  const m = /Android [\d.]+; ([^;)]+?)(?: Build|\))/.exec(ua)
  return `${b} · ${o}${m && !/^(K|wv|Mobile)$/.test(m[1].trim()) ? ' (' + m[1].trim() + ')' : ''}`
}

// ---------------------------------------------------------------- admin
export interface StudentRow extends Me { created_at: string; summary: Partial<Summary>; updated_at: string | null }
export async function adminList(): Promise<StudentRow[]> {
  const [{ data: ps, error: e1 }, { data: ts, error: e2 }] = await Promise.all([
    sb.from('profiles').select('*').order('created_at'),
    sb.from('ts_state').select('user_id, summary, updated_at'),
  ])
  if (e1 || e2) throw new Error(friendlyError(e1 ?? e2))
  const m = new Map((ts ?? []).map(r => [r.user_id, r]))
  return (ps ?? []).map(p => ({ ...p, summary: m.get(p.id)?.summary ?? {}, updated_at: m.get(p.id)?.updated_at ?? null }))
}
export async function adminResetProgress(id: string) {
  const fresh = emptyProgress()
  const { error } = await sb.from('ts_state').update({ state: fresh, summary: summarize(fresh), updated_at: new Date().toISOString() }).eq('user_id', id)
  if (error) throw new Error(friendlyError(error))
}
const rpc = async (fn: string, args: Record<string, unknown>) => {
  const { data, error } = await sb.rpc(fn, args)
  if (error) throw new Error(friendlyError(error))
  return data
}
export const adminCreate = (a: { username: string; full_name: string; password: string; batch: string; phone: string }) =>
  rpc('admin_create_user', { p_username: a.username, p_full_name: a.full_name, p_password: a.password, p_batch: a.batch, p_phone: a.phone, p_role: 'student' })
export const adminSetPassword = (id: string, pw: string) => rpc('admin_set_password', { p_user: id, p_password: pw })
export const adminSetActive = (u: StudentRow, active: boolean) => rpc('admin_update_user', { p_user: u.id, p_full_name: u.full_name, p_batch: u.batch, p_phone: u.phone, p_active: active })

// ---------------------------------------------------------------- test-series attempts (rank list)
export async function saveAttemptRow(r: Omit<AttemptRow, 'user_id' | 'name'>) {
  const me = st.me; if (!me) return
  const { error } = await sb.from('ts_attempts').insert({ ...r, user_id: me.id, name: me.full_name })
  if (error) console.warn('attempt not saved', error.message)
}
export async function attemptsFor(testId: string): Promise<AttemptRow[]> {
  const { data, error } = await sb.from('ts_attempts').select('*').eq('test_id', testId).order('marks', { ascending: false }).order('secs', { ascending: true }).limit(500)
  if (error) throw new Error(friendlyError(error))
  return (data ?? []) as AttemptRow[]
}
export async function deleteAttempts(testId: string) {
  const { error } = await sb.from('ts_attempts').delete().eq('test_id', testId)
  if (error) throw new Error(friendlyError(error))
}

// ---------------------------------------------------------------- PYQ papers (previous-year question papers)
export interface PyqQ { q: string; o: string[]; a: number; x?: string; /** section (subject id) */ s?: string; /** English question and options */ qe?: string; oe?: string[] }
export interface Pyq { questions_url?: string | null; id: string; title: string; exam: string; year: number | null; note: string; pdf_path: string | null; qcount: number; mins: number; marks: number; neg_on: boolean; neg: number; published: boolean; created_at?: string; questions?: PyqQ[] }
const PYQ_COLS = 'id,title,exam,year,note,pdf_path,qcount,mins,marks,neg_on,neg,published,created_at'
export async function pyqList(): Promise<Pyq[]> {
  const { data, error } = await sb.from('ts_pyq').select(PYQ_COLS).order('year', { ascending: false, nullsFirst: false }).order('created_at', { ascending: false })
  if (error) throw error; return (data ?? []) as Pyq[]
}
export async function pyqGet(id: string): Promise<Pyq> {
  const { data, error } = await sb.from('ts_pyq').select('*').eq('id', id).single()
  if (error) throw error
  const p = data as Pyq
  // papers that ship with the site keep their questions in a JSON file until the admin edits them
  if ((!p.questions || !p.questions.length) && p.questions_url) {
    const r = await fetch(p.questions_url); if (r.ok) p.questions = await r.json()
  }
  return p
}
export async function pyqSave(p: Partial<Pyq> & { title: string }): Promise<Pyq> {
  const row = { ...p, qcount: p.questions ? p.questions.filter(q => q.a >= 0).length : p.qcount }
  delete (row as Partial<Pyq>).created_at
  const q = row.id ? sb.from('ts_pyq').update(row).eq('id', row.id) : sb.from('ts_pyq').insert(row)
  const { data, error } = await q.select(PYQ_COLS).single()
  if (error) throw error; return data as Pyq
}
export async function pyqDelete(p: Pyq) {
  if (p.pdf_path) await sb.storage.from('ts-pyq').remove([p.pdf_path])
  const { error } = await sb.from('ts_pyq').delete().eq('id', p.id); if (error) throw error
}
export async function pyqUploadPdf(id: string, file: File): Promise<string> {
  const ext = (file.name.split('.').pop() || 'pdf').toLowerCase(), path = `${id}/${Date.now()}.${ext}`
  const { error } = await sb.storage.from('ts-pyq').upload(path, file, { upsert: true, contentType: file.type || 'application/pdf' })
  if (error) throw error; return path
}
export async function pyqPdfUrl(path: string): Promise<string> {
  if (/^(https?:)?\//.test(path)) return path // paper file hosted with the site
  const { data, error } = await sb.storage.from('ts-pyq').createSignedUrl(path, 3600)
  if (error) throw error; return data.signedUrl
}
/** A PYQ paper behaves like a series test (same timer, marking, rank list). */
export const pyqAsTest = (p: Pyq): SeriesTest => ({ id: 'pyq:' + p.id, title: p.title, note: p.note, sources: [], count: p.qcount, mins: p.mins, marks: +p.marks, negOn: p.neg_on, neg: +p.neg, fixed: true, attempts: 0, published: p.published, showAns: true, created: p.created_at ?? '' })
