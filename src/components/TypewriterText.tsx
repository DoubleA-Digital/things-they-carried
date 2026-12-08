import { useEffect, useState } from 'react'

interface Props {
  text: string
  /** Start typing when true. */
  start?: boolean
  /** Milliseconds per character. */
  speed?: number
  /** Jump straight to the full text (skip intro / reduced motion). */
  complete?: boolean
  className?: string
  as?: 'p' | 'span' | 'h2' | 'div'
  onDone?: () => void
}

/**
 * Types text one character at a time. Screen readers get the full text at once
 * from a visually hidden copy; the animated characters are hidden from them.
 * Untyped characters stay in the layout (transparent) so nothing reflows.
 */
export function TypewriterText({ text, start = true, speed = 38, complete = false, className = '', as: Tag = 'span', onDone }: Props) {
  const [count, setCount] = useState(complete ? text.length : 0)

  useEffect(() => {
    if (complete) {
      setCount(text.length)
      return
    }
    if (!start) return
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setCount(i)
      if (i >= text.length) window.clearInterval(id)
    }, speed)
    return () => window.clearInterval(id)
  }, [start, complete, speed, text])

  useEffect(() => {
    if (count >= text.length && start) onDone?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count >= text.length, start])

  const done = count >= text.length
  return (
    <Tag className={`typewriter ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span aria-hidden="true" className="typewriter__ghost">
        {text.slice(count)}
      </span>
      <span aria-hidden="true" className={`typewriter__caret ${done ? 'is-done' : ''}`} />
    </Tag>
  )
}
