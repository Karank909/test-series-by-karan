export type RawQ = [string, string, string[], number, string]
export interface Topic { t: string; te: string; pts: [string, string][]; trick?: string; quick?: boolean }
export interface Panel { sc: string; a?: string; b?: string; t: string; te: string }
export interface RawUnit { id: string; hi: string; en: string; sc?: string; topics: Topic[]; story?: { title: string; panels: Panel[] }; q: RawQ[] }
export interface Subject { id: string; hi: string; en: string; icon: string; tone: string; chapters: RawUnit[] }
export interface Q { id: string; s: string; c: string; q: string; qe: string; o: string[]; a: number; x: string; custom?: boolean
  /** English options (when the question has an English version) */
  oe?: string[] }
