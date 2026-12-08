import { useRef } from 'react'
import { imageById } from '../data/citations'
import { finaleLines, groupMembers, hero } from '../data/site'
import { gsap, reducedMotion, useGsap } from '../lib/motion'
import { AmbientParticles } from './AmbientParticles'
import { AnimatedBook } from './AnimatedBook'
import { Scribbles } from './DeskProps'

const COLLAGE = ['patrol', 'mail-call', 'rucksacks', 'landscape']

/**
 * Back at the desk. The journal is open and full now; our closing lines appear
 * one at a time as you scroll, then the journal closes and the camera pulls away
 * into the Works Cited page. These lines are original writing, not quotations.
 */
export function Finale() {
  const root = useRef<HTMLElement>(null)
  const photos = COLLAGE.map(imageById).filter(Boolean)

  useGsap(root, () => {
    if (reducedMotion()) return
    const lines = gsap.utils.toArray<HTMLElement>('.finale__line')
    // Explicit start pose so GSAP never has to decompose the CSS 3D matrix.
    gsap.set('.finale .journal__cover', { rotateY: -178 })
    gsap.set('.finale .journal', { xPercent: 50 })
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
    })
    tl.fromTo('.finale__camera', { scale: 1.12 }, { scale: 1, duration: 1 }, 0)
    lines.forEach((line, i) => {
      const at = 0.4 + i * 0.75
      tl.fromTo(line, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power1.out' }, at)
      if (i < lines.length - 1) tl.to(line, { opacity: 0.38, duration: 0.3 }, at + 0.6)
    })
    const end = 0.4 + lines.length * 0.75
    // The last line holds a little longer before the journal closes.
    tl.to('.finale .journal__cover', { rotateY: 0, duration: 0.9, ease: 'power1.inOut' }, end + 0.9)
      .to('.finale .journal', { xPercent: 0, duration: 0.9, ease: 'power1.inOut' }, end + 0.9)
      .to('.finale__lines', { autoAlpha: 0, duration: 0.5 }, end + 1.3)
      .to('.finale__camera', { scale: 0.72, duration: 1.1, ease: 'power1.in' }, end + 1.5)
      .to('.finale__fade', { autoAlpha: 1, duration: 0.6 }, end + 2.1)
  })

  return (
    <section ref={root} className="finale" aria-label="Closing">
      <div className="finale__sticky">
        <div className="finale__camera">
          <div className="desk desk--finale" aria-hidden="true">
            <div className="desk__grain" />
          </div>
          <div className="hero__lamp hero__lamp--on" aria-hidden="true" />
          <AmbientParticles count={30} />
          <div className="finale__book" aria-hidden="true">
            <AnimatedBook
              open
              cover={
                <div className="journal__label">
                  <p className="journal__title">
                    {hero.titleLines.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </p>
                </div>
              }
              insideCover={
                <div className="collage">
                  {photos.map((p, i) => (
                    <img key={p!.id} src={p!.file} alt="" className={`collage__photo collage__photo--${i}`} loading="lazy" decoding="async" />
                  ))}
                  <span className="collage__names">{groupMembers.join(' · ')}</span>
                </div>
              }
              firstPage={
                <div className="filled-page">
                  <Scribbles lines={8} seed={5} />
                  <span className="filled-page__ink">“There is no virtue.”</span>
                  <span className="filled-page__ink filled-page__ink--2">kicked bucket ≠ corpse</span>
                  <span className="filled-page__ink filled-page__ink--3">carry on…</span>
                  <span className="filled-page__pebble" />
                </div>
              }
            />
          </div>
        </div>

        <div className="finale__lines">
          <p className="finale__label">Our closing words — original writing, not a quotation from the book</p>
          {finaleLines.map((line, i) => (
            <p key={line} className={`finale__line ${i === finaleLines.length - 1 ? 'finale__line--last' : ''}`}>
              {line}
            </p>
          ))}
        </div>
        <div className="finale__fade" aria-hidden="true" />
      </div>
    </section>
  )
}
