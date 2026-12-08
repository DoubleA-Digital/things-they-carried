import { useRef } from 'react'
import { lakeCaption, reflections, reflectionsHeading } from '../data/reflections'
import { gsap, reducedMotion, useGsap } from '../lib/motion'
import { Prose } from '../lib/rich'
import { DiscussionSection } from '../components/DiscussionSection'
import { LakeScene } from '../components/LakeScene'
import { SectionHeading } from '../components/SectionHeading'

const TILTS = [-2.2, 1.6, -1]

export function ReflectionsSection() {
  const root = useRef<HTMLElement>(null)

  useGsap(root, () => {
    if (reducedMotion()) return
    // Slow camera drift over the lake while the section scrolls by.
    gsap.fromTo('.lake__art', { scale: 1.14, yPercent: -3 }, { scale: 1, yPercent: 3, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    // Each reflection is set down on the desk like a letter.
    gsap.utils.toArray<HTMLElement>('.note-sheet').forEach((sheet, i) => {
      gsap.fromTo(
        sheet,
        { y: -70, rotate: TILTS[i] * 4, autoAlpha: 0 },
        { y: 0, rotate: TILTS[i], autoAlpha: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: sheet, start: 'top 82%', once: true } },
      )
    })
  })

  return (
    <>
      <section ref={root} id="reflections" className="section reflections" aria-labelledby="reflections-title">
        <div className="reflections__backdrop">
          <LakeScene />
        </div>
        <div className="wrap reflections__content">
          <SectionHeading number={reflectionsHeading.number} title={reflectionsHeading.title} id="reflections-title" tone="dark" />
          <p className="reflections__caption">{lakeCaption}</p>
          <div className="notes">
            {reflections.map((r, i) => (
              <article key={r.id} className="note-sheet" style={{ ['--tilt' as string]: `${TILTS[i]}deg` }} aria-labelledby={`refl-${r.id}`}>
                <span className="note-sheet__clip" aria-hidden="true" />
                <p className="eyebrow">{r.label}</p>
                <h3 id={`refl-${r.id}`} className="note-sheet__title">
                  {r.title}
                </h3>
                <p className="note-sheet__text">
                  <Prose text={r.text} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <DiscussionSection />
    </>
  )
}
