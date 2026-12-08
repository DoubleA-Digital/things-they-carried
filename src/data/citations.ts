/**
 * Works Cited (MLA 9). Entries use *asterisks* for italics; URLs are linked automatically.
 * Image, video, and history entries come from research.json (verified during development);
 * the book and song entries are written here.
 */
import { citedHistoryIds } from './history'
import research from './research.json'

export interface ImageSource {
  id: string
  file: string
  width?: number
  height?: number
  title: string
  creator?: string
  date?: string
  repository?: string
  sourceUrl: string
  license: string
  alt: string
  caption: string
  credit: string
  mla: string
}

export interface VideoSource {
  id: string
  title: string
  channel: string
  uploadDate: string | null
  description?: string
  contentCheck?: string
  mla: string
}

export interface HistorySource {
  id: string
  fact: string
  title: string
  site: string
  author?: string | null
  published?: string | null
  url: string
  mla: string
}

interface Research {
  images: ImageSource[]
  videos: VideoSource[]
  history: HistorySource[]
  unverified: string[]
}

export const data = research as unknown as Research

export interface Citation {
  id: string
  mla: string
  group: 'book' | 'media' | 'history' | 'image'
}

/** VERIFY: edition must match the classroom copy (Mariner Books 2009 is the edition our page numbers come from). */
const book: Citation = { id: 'book', group: 'book', mla: "O'Brien, Tim. *The Things They Carried*. Mariner Books, 2009." }

export const songAudio: Citation = { id: 'song', group: 'media', mla: 'Queen. “Bohemian Rhapsody.” *A Night at the Opera*, EMI, 1975.' }

/** Used only if research.json has no verified entry for a video. */
const videoFallback: Record<string, string> = {
  fJ9rUzIMcZQ: 'Queen. “Queen – Bohemian Rhapsody (Official Video Remastered).” *YouTube*, 1 Aug. 2008, www.youtube.com/watch?v=fJ9rUzIMcZQ.',
  FaeOVfR2PKk:
    '“Tim O\'Brien Interview The Things They Carried Vietnam.” *YouTube*, www.youtube.com/watch?v=FaeOVfR2PKk. Accessed 4 Dec. 2026.',
}

export function videoCitation(id: string): string {
  return data.videos.find((v) => v.id === id)?.mla ?? videoFallback[id]
}

export function imageById(id: string): ImageSource | undefined {
  return data.images.find((img) => img.id === id)
}

/** Short, accurate captions for the handwritten Polaroid labels (full captions stay in research.json). */
export const shortCaptions: Record<string, string> = {
  patrol: 'Crossing a rice paddy, Quang Ngai Province, 1967',
  'mail-call': 'A squad leader reads a letter near Saigon, 1968',
  rucksacks: 'A radioman’s load, near Saigon, 1968',
  landscape: 'Looking over the Tam Ky valley, 1967',
  protest: 'March on the Pentagon protest, Oct. 21, 1967',
  homecoming: 'Waiting for released POWs, Travis AFB, 1973',
  'tim-obrien': 'Tim O’Brien, Texas Book Festival, 2012',
}

export function historyById(id: string): HistorySource | undefined {
  return data.history.find((h) => h.id === id)
}

/** Sort key per MLA: ignore leading quotation marks, italics markers, and initial articles. */
export function sortKey(mla: string): string {
  return mla
    .replace(/^[\s*“”"'‘’]+/, '')
    .replace(/^(a|an|the)\s+/i, '')
    .replace(/[*“”"‘’]/g, '')
    .toLowerCase()
}

export function buildWorksCited(): Citation[] {
  const entries: Citation[] = [
    book,
    songAudio,
    ...['fJ9rUzIMcZQ', 'FaeOVfR2PKk'].map((id) => ({ id: `video-${id}`, group: 'media' as const, mla: videoCitation(id) })),
    ...data.history.filter((h) => citedHistoryIds.includes(h.id)).map((h) => ({ id: `history-${h.id}`, group: 'history' as const, mla: h.mla })),
    ...data.images.map((img) => ({ id: `image-${img.id}`, group: 'image' as const, mla: img.mla })),
  ]
  // The same web page can support several facts or images; list it once.
  const seen = new Set<string>()
  const unique = entries.filter((e) => {
    const key = e.mla.trim()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
  return unique.sort((a, b) => sortKey(a.mla).localeCompare(sortKey(b.mla)))
}
