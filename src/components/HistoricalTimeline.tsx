import { useRef } from 'react'
import { historyById } from '../data/citations'
import { timeline } from '../data/history'
import { gsap, reducedMotion, useGsap } from '../lib/motion'
import { Prose } from '../lib/rich'

/**
 * A vertical field-log timeline. The ink line fills as you scroll and each
 * entry is stamped in when it reaches the middle of the screen. Every entry is
 * plain, always-visible text with its source named underneath.
 */
export function HistoricalTimeline() {
  const root = useRef<HTMLDivElement>(null)

  useGsap(root, () => {
    if (reducedMotion()) return
    gsap.fromTo(
      '.timeline__line-fill',
      { scaleY: 0 },
      { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 60%', scrub: 0.4 } },
    )
    gsap.utils.toArray<HTMLElement>('.timeline__item').forEach((item) => {
      gsap.fromTo(
        item,
        { autoAlpha: 0.25, x: 24 },
        { autoAlpha: 1, x: 0, duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: item, start: 'top 75%', toggleActions: 'play none none reverse' } },
      )
      const stamp = item.querySelector('.timeline__marker')
      if (stamp)
        gsap.fromTo(
          stamp,
          { scale: 1.8, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'back.out(2)', scrollTrigger: { trigger: item, start: 'top 75%', toggleActions: 'play none none reverse' } },
        )
    })
  })

  return (
    <div ref={root} className="timeline" id="timeline">
      <span className="timeline__line" aria-hidden="true">
        <span className="timeline__line-fill" />
      </span>
      <ol className="timeline__list" aria-label="Vietnam War timeline">
      {timeline.map((entry) => {
        const srcs = entry.sourceIds.map(historyById).filter((s) => s !== undefined)
        return (
          <li key={entry.year} className={`timeline__item ${entry.highlight ? 'is-highlight' : ''}`}>
            <span className="timeline__marker" aria-hidden="true" />
            <p className="timeline__year">{entry.year}</p>
            <div className="timeline__card">
              <h4 className="timeline__title">{entry.title}</h4>
              <p className="timeline__text">
                <Prose text={entry.text} />
              </p>
              {srcs.length > 0 && (
                <p className="timeline__source">
                  {srcs.length > 1 ? 'Sources: ' : 'Source: '}
                  {srcs.map((s, i) => (
                    <span key={s.id}>
                      {i > 0 && '; '}
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.site}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </div>
          </li>
        )
      })}
      </ol>
    </div>
  )
}
