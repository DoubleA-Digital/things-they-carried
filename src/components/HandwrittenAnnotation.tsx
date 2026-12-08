import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../lib/motion'

/**
 * Hand-drawn SVG ink that "writes itself" when scrolled into view.
 * Paths use pathLength=1 so one dash length fits every shape; CSS animates the offset.
 */

const SHAPES = {
  underline: { viewBox: '0 0 200 14', d: 'M2 9 C 40 4, 80 12, 120 7 S 180 5, 198 8' },
  doubleUnderline: { viewBox: '0 0 200 18', d: 'M3 6 C 50 2, 120 9, 197 4 M8 14 C 70 10, 140 16, 192 12' },
  circle: {
    viewBox: '0 0 200 80',
    d: 'M108 6 C 52 2, 6 18, 8 42 C 10 66, 70 78, 118 74 C 168 70, 196 56, 192 34 C 188 12, 140 4, 92 9',
  },
  arrow: { viewBox: '0 0 120 60', d: 'M4 52 C 30 54, 70 44, 104 12 M86 12 L106 10 L102 30' },
} as const

export type InkShape = keyof typeof SHAPES

interface InkProps {
  shape: InkShape
  color?: 'burgundy' | 'blue' | 'gold' | 'ink'
  delay?: number
  className?: string
  /** Draw immediately instead of waiting for scroll (e.g. driven by a parent). */
  drawn?: boolean
  style?: CSSProperties
}

export function Ink({ shape, color = 'burgundy', delay = 0, className = '', drawn, style }: InkProps) {
  const [ref, inView] = useInView<SVGSVGElement>({ threshold: 0.6 })
  const { viewBox, d } = SHAPES[shape]
  const on = drawn ?? inView
  return (
    <svg
      ref={ref}
      className={`ink ink--${shape} ink--${color} ${on ? 'is-drawn' : ''} ${className}`}
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={{ ...style, ['--ink-delay' as string]: `${delay}ms` }}
    >
      <path d={d} pathLength={1} />
    </svg>
  )
}

/** Inline phrase with a hand-drawn underline beneath it. */
export function Underlined({ children, color = 'burgundy', delay = 0 }: { children: ReactNode; color?: InkProps['color']; delay?: number }) {
  return (
    <span className="underlined">
      {children}
      <Ink shape="underline" color={color} delay={delay} />
    </span>
  )
}

/** A handwritten margin note in Caveat, optionally with a small arrow. */
export function MarginNote({ children, arrow = false, className = '' }: { children: ReactNode; arrow?: boolean; className?: string }) {
  return (
    <span className={`margin-note ${className}`}>
      {children}
      {arrow && <Ink shape="arrow" color="blue" className="margin-note__arrow" />}
    </span>
  )
}
