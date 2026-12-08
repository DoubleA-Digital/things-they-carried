import { Fragment, type ReactNode } from 'react'
import { italicTitles } from '../data/song'

const URL_RE = /(https?:\/\/[^\s]+|(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:gov|org|com|edu|net|io|be)(?:\/[^\s]*)?)/gi

function linkify(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(URL_RE)) {
    const start = match.index ?? 0
    let url = match[0]
    // A sentence-ending period belongs to MLA punctuation, not the URL.
    const trail = url.match(/[.,;)]+$/)?.[0] ?? ''
    url = url.slice(0, url.length - trail.length)
    out.push(text.slice(last, start))
    const href = /^https?:\/\//.test(url) ? url : `https://${url}`
    out.push(
      <a key={`${keyBase}-${start}`} href={href} target="_blank" rel="noopener noreferrer">
        {url}
      </a>,
    )
    out.push(trail)
    last = start + match[0].length
  }
  out.push(text.slice(last))
  return out
}

/** Renders `*italic*` spans and links bare URLs. Used for MLA entries and captions. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
          <em key={i}>{part.slice(1, -1)}</em>
        ) : (
          <Fragment key={i}>{linkify(part, String(i))}</Fragment>
        ),
      )}
    </>
  )
}

const TITLE_RE = new RegExp(`(${italicTitles.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g')

/** Italicizes book and album titles inside student prose (MLA style). */
export function Prose({ text }: { text: string }) {
  const parts = text.split(TITLE_RE)
  return <>{parts.map((p, i) => (italicTitles.includes(p) ? <cite key={i}>{p}</cite> : <Fragment key={i}>{p}</Fragment>))}</>
}
