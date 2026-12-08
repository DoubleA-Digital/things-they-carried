import type { ReactNode } from 'react'

interface PageProps {
  children: ReactNode
  className?: string
  ruled?: boolean
  holes?: boolean
  stain?: 'tl' | 'br' | false
  tone?: 'light' | 'dark'
  side?: 'left' | 'right' | 'single'
}

/** One sheet of aged journal paper: grain, optional ruling, binder holes and a coffee ring. */
export function JournalPage({ children, className = '', ruled = false, holes = false, stain = false, tone = 'light', side = 'single' }: PageProps) {
  return (
    <div
      className={[
        'page',
        `page--${tone}`,
        `page--${side}`,
        ruled ? 'page--ruled' : '',
        holes ? 'page--holes' : '',
        className,
      ].join(' ')}
    >
      {stain && <span className={`coffee coffee--${stain}`} aria-hidden="true" />}
      <div className="page__body">{children}</div>
    </div>
  )
}

/** Two pages bound by a spine with rings; stacks into one column on small screens. */
export function JournalSpread({ left, right, className = '' }: { left: ReactNode; right: ReactNode; className?: string }) {
  return (
    <div className={`spread ${className}`}>
      {left}
      <div className="spread__spine" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className="ring" />
        ))}
      </div>
      {right}
    </div>
  )
}
