import type { ReactNode } from 'react'

import {
  House, Keyboard, GraduationCap, CircleAlert, BookOpen, ChartLine, Hash, Settings, Shield, Zap, Flame, Play, Copy, Check, Target, Clock,
  Eye, EyeOff, Volume2, VolumeX, RotateCw, ArrowRight, ArrowLeft, Lock, LockOpen, Star, Trophy, SquarePen, Trash2, Search, FileInput,
  Download, Upload, Users, User, UserPlus, Megaphone, SlidersHorizontal, FileText, LogOut, LogIn, Moon, Sun, Type, Languages, ListChecks,
  CircleCheck, CircleX, Crosshair, Timer, Flag, X, Send, Highlighter, Book, ClipboardCheck, Repeat, WandSparkles, Presentation, KeyRound,
  UserX, Eraser, CirclePlus, RefreshCw, Gauge, Percent, ListOrdered, CalendarDays, MessageCircle, Award, SpellCheck, FileOutput, Menu,
  Info, Map, Globe, Calculator, Brain, Laptop, ClipboardList, Hourglass, BookOpenText, Film, ChartPie, FileClock, List, Pencil, Funnel,
  Bell, BellRing, TriangleAlert, Layers, type LucideIcon,
} from 'lucide-react'

/** Outline (line) icons used across the app, by short name — one consistent stroke style everywhere. */
const ICONS: Record<string, LucideIcon> = {
  home: House, test: Keyboard, practice: Keyboard, lessons: GraduationCap, mistakes: CircleAlert, library: BookOpen,
  progress: ChartLine, altcodes: Hash, settings: Settings, admin: Shield, keyboard: Keyboard, bolt: Zap, flame: Flame,
  play: Play, copy: Copy, check: Check, target: Target, clock: Clock, eye: Eye, eyeoff: EyeOff, sound: Volume2,
  mute: VolumeX, retry: RotateCw, next: ArrowRight, back: ArrowLeft, lock: Lock, unlock: LockOpen, star: Star,
  trophy: Trophy, edit: SquarePen, trash: Trash2, search: Search, import: FileInput, download: Download,
  upload: Upload, users: Users, user: User, adduser: UserPlus, notice: Megaphone, rules: SlidersHorizontal, passage: FileText, logout: LogOut,
  login: LogIn, moon: Moon, sun: Sun, font: Type, lang: Languages, tasks: ListChecks, ok: CircleCheck, bad: CircleX,
  focus: Crosshair, timer: Timer, finish: Flag, close: X, send: Send, highlight: Highlighter, book: Book,
  submit: ClipboardCheck, repeat: Repeat, magic: WandSparkles, teacher: Presentation, key: KeyRound, disable: UserX,
  eraser: Eraser, add: CirclePlus, sync: RefreshCw, gauge: Gauge, percent: Percent, list: ListOrdered, today: CalendarDays,
  whatsapp: MessageCircle, medal: Award, spell: SpellCheck, export: FileOutput, menu: Menu, info: Info,
  map: Map, globe: Globe, calc: Calculator, brain: Brain, laptop: Laptop, subjects: BookOpen, layers: Layers, tests: ClipboardList,
  hourglass: Hourglass, read: BookOpenText, story: Film, chart: ChartPie, papers: FileClock, questions: List, duration: Timer,
  marking: CircleAlert, pdf: FileText, attempt: Pencil, filter: Funnel, bell: Bell, bellon: BellRing, warn: TriangleAlert, rank: Trophy,
}

export function Icon({ name, size = 18, className }: { name: string; size?: number; className?: string }) {
  const Ic = ICONS[name]
  if (!Ic) return null
  return <Ic size={size} strokeWidth={size <= 14 ? 2.1 : 1.85} className={`ic ${className ?? ''}`} aria-hidden="true" />
}

export function PageHead({ title, sub, icon, tone = 'blue', children }: { title: string; sub?: string; icon?: string; tone?: string; children?: ReactNode }) {
  return (
    <div className="page-head">
      <div className="ph-left">{icon && <span className={`ph-ic tone-${tone}`}><Icon name={icon} size={22} /></span>}<div><h1>{title}</h1>{sub && <p>{sub}</p>}</div></div>
      {children && <div className="page-actions">{children}</div>}
    </div>
  )
}

export function Section({ title, sub, icon, children, right }: { title?: string; sub?: string; icon?: string; children: ReactNode; right?: ReactNode }) {
  return (
    <section className="section">
      {(title || right) && <div className="section-head"><div>{title && <h2>{icon && <Icon name={icon} size={16} className="sec-ic" />}{title}</h2>}{sub && <p className="muted small">{sub}</p>}</div>{right}</div>}
      {children}
    </section>
  )
}

/** Small coloured icon badge. */
export function Badge({ icon, tone = 'blue', size = 18 }: { icon: string; tone?: string; size?: number }) {
  return <span className={`badge-ic tone-${tone}`}><Icon name={icon} size={size} /></span>
}
