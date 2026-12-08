import { ChevronDown, FastForward } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { groupMembers, hero } from '../data/site'
import { gsap, reducedMotion, scrollToTarget, useGsap } from '../lib/motion'
import { useSettings } from '../lib/settings'
import { AmbientParticles } from './AmbientParticles'
import { AnimatedBook } from './AnimatedBook'
import { DeskMap, DeskPhoto, DogTags, FoldedLetter, Pencil } from './DeskProps'
import { TypewriterText } from './TypewriterText'

/**
 * Opening scene: a dark desk seen from above. Intro (≤ 5 s): fade from black, lamp warms up,
 * photograph slides in, camera eases toward the journal, kicker types out.
 * Scrolling then opens the journal and the camera dives into its first page.
 */
export function CinematicHero() {
  const root = useRef<HTMLElement>(null)
  const intro = useRef<gsap.core.Timeline | null>(null)
  const { finishIntro, introDone, reduced } = useSettings()
  const [typing, setTyping] = useState(false)
  const [skipped, setSkipped] = useState(false)
  const names = groupMembers.join(' · ')

  // ---- Intro timeline --------------------------------------------------
  useGsap(root, () => {
    if (reducedMotion()) {
      finishIntro()
      return
    }
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, onComplete: finishIntro })
    tl.fromTo('.hero__black', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.9 }, 0)
      .fromTo('.hero__lamp', { opacity: 0 }, { opacity: 1, duration: 1.8, ease: 'sine.inOut' }, 0.25)
      .fromTo('.desk-photo', { x: -260, y: -120, rotate: -28, autoAlpha: 0 }, { x: 0, y: 0, rotate: -9, autoAlpha: 1, duration: 1.1, ease: 'power3.out' }, 0.7)
      .fromTo('.hero__dolly', { scale: 0.93 }, { scale: 1, duration: 3.2, ease: 'power1.inOut' }, 0.3)
      .call(() => setTyping(true), [], 1.3)
      .fromTo('.journal__label > *', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12 }, 1.6)
      .fromTo('.hero__below > *', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.1 }, 2.5)
      .fromTo('.hero__scroll', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 3.4)
    intro.current = tl
  })

  // ---- Scroll: open the journal, dive into page one ---------------------
  useGsap(
    root,
    () => {
      if (reducedMotion()) return
      const journal = root.current?.querySelector<HTMLElement>('.hero .journal')
      const originFor = () => {
        if (!journal) return '50% 50%'
        const r = journal.getBoundingClientRect()
        // After opening, the journal shifts right by half its width; aim at the right page.
        return `${window.innerWidth / 2 + r.width / 2}px ${r.top + r.height / 2}px`
      }
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.7, invalidateOnRefresh: true },
      })
      tl.to('.hero__copy', { autoAlpha: 0, y: -40, duration: 0.18 }, 0)
        .to('.hero__scroll', { autoAlpha: 0, duration: 0.08 }, 0)
        .to('.hero .journal__cover', { rotateY: -178, duration: 0.42, ease: 'power1.inOut' }, 0.04)
        .to('.hero .journal', { xPercent: 50, duration: 0.42, ease: 'power1.inOut' }, 0.04)
        .to('.desk-photo', { x: -70, y: -40, rotate: -14, duration: 0.5 }, 0)
        .to('.letter', { x: 60, y: 50, duration: 0.5 }, 0)
        .to('.dogtags', { x: 50, y: -30, rotate: 12, duration: 0.5 }, 0)
        .set('.hero__camera', { transformOrigin: originFor }, 0.46)
        .to('.hero__camera', { scale: 2.7, duration: 0.42, ease: 'power2.in' }, 0.46)
        .to('.hero__paper', { autoAlpha: 1, duration: 0.16 }, 0.8)
    },
    [],
  )

  useEffect(() => {
    if (reduced) setTyping(true)
  }, [reduced])

  const skip = () => {
    intro.current?.progress(1)
    setSkipped(true)
    setTyping(true)
    finishIntro()
  }

  const open = () => {
    skip()
    scrollToTarget('overview')
  }

  return (
    <section ref={root} className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__sticky">
        <div className="hero__camera">
          <div className="hero__dolly">
            <div className="desk" aria-hidden="true">
              <div className="desk__grain" />
              <DeskMap />
              <DeskPhoto />
              <FoldedLetter />
              <Pencil />
              <DogTags />
            </div>
            <div className="hero__lamp" aria-hidden="true" />
            <AmbientParticles />

            <div className="hero__stage">
              <p className="hero__kicker hero__copy">
                <TypewriterText text={hero.kicker} start={typing} complete={skipped || reduced} speed={42} />
              </p>
              <AnimatedBook
                cover={
                  <div className="journal__label">
                    <h1 id="hero-title" className="journal__title">
                      {hero.titleLines.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </h1>
                    <p className="journal__author">{hero.author}</p>
                  </div>
                }
                insideCover={
                  <div className="inside-cover">
                    <p className="inside-cover__label">This journal belongs to</p>
                    <p className="inside-cover__names">{names}</p>
                    <p className="inside-cover__class">{hero.course}</p>
                  </div>
                }
                firstPage={
                  <div className="first-page">
                    <p className="first-page__num">01 / THE STORY</p>
                    <p className="first-page__title">The Weight of War</p>
                    <p className="first-page__note">what did they carry — and what did it cost?</p>
                  </div>
                }
              />
              <div className="hero__below hero__copy">
                <p className="hero__tagline">{hero.tagline}</p>
                <p className="hero__course">
                  {hero.course}
                  <span className="hero__names"> · {names}</span>
                </p>
                <div className="hero__actions">
                  <button type="button" className="btn btn--stamp" onClick={open}>
                    {hero.openButton}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__paper" aria-hidden="true" />
        <div className="hero__black" aria-hidden="true" />

        {!introDone && (
          <button type="button" className="btn btn--ghost hero__skip" onClick={skip}>
            <FastForward size={16} aria-hidden="true" /> {hero.skipButton}
          </button>
        )}
        <div className="hero__scroll" aria-hidden="true">
          <span>Scroll to open</span>
          <ChevronDown size={18} />
        </div>
      </div>
    </section>
  )
}
