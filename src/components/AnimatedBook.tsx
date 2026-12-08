import type { ReactNode } from 'react'

interface Props {
  /** Real heading text stamped on the cover label. */
  cover: ReactNode
  /** What's written on the inside of the cover (left page once opened). */
  insideCover: ReactNode
  /** The first page under the cover (right page once opened). */
  firstPage: ReactNode
  className?: string
  /** Start with the cover already open (used by the finale). */
  open?: boolean
}

/**
 * A canvas-bound field journal built from CSS 3D. GSAP animates
 * `.journal__cover` (rotateY) and `.journal` (xPercent) to open and close it.
 */
export function AnimatedBook({ cover, insideCover, firstPage, className = '', open = false }: Props) {
  return (
    <div className={`journal ${open ? 'journal--open' : ''} ${className}`}>
      <div className="journal__block">
        <div className="journal__edges" aria-hidden="true" />
        <div className="journal__page">{firstPage}</div>
      </div>
      <div className="journal__cover">
        <div className="journal__face journal__face--front">
          <span className="journal__strap" aria-hidden="true" />
          <span className="journal__stitch" aria-hidden="true" />
          {cover}
        </div>
        <div className="journal__face journal__face--back">{insideCover}</div>
      </div>
    </div>
  )
}
