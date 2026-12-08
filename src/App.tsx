import { useEffect } from 'react'
import { CinematicHero } from './components/CinematicHero'
import { Finale } from './components/Finale'
import { Navigation } from './components/Navigation'
import { ScrollProgress } from './components/ScrollProgress'
import { WorksCited } from './components/WorksCited'
import { course } from './data/site'
import { ScrollTrigger, gsap, reducedMotion, scrollToTarget, startSmoothScroll } from './lib/motion'
import { SettingsProvider } from './lib/settings'
import { AnalysisSection } from './sections/AnalysisSection'
import { HistorySection } from './sections/HistorySection'
import { MusicSection } from './sections/MusicSection'
import { OverviewSection } from './sections/OverviewSection'
import { ReflectionsSection } from './sections/ReflectionsSection'

/** Fades `[data-reveal]` blocks up as they enter. Content stays visible if this never runs. */
function useReveals() {
  useEffect(() => {
    if (reducedMotion()) return
    // Hide only blocks still below the fold; anything already on screen stays put.
    const below = (gsap.utils.toArray<HTMLElement>('[data-reveal]')).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9)
    gsap.set(below, { autoAlpha: 0, y: 26 })
    const triggers = ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%',
      once: true,
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out', overwrite: true }),
    })
    // Fonts and images change heights; recalculate trigger positions once they settle.
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => {
      triggers.forEach((t) => t.kill())
      window.removeEventListener('load', refresh)
    }
  }, [])
}

export default function App() {
  useEffect(() => startSmoothScroll(), [])
  useReveals()

  // Honor deep links like #history on first load.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) window.setTimeout(() => scrollToTarget(id, false), 400)
  }, [])

  return (
    <SettingsProvider>
      <a className="skip-link" href="#overview" onClick={(e) => { e.preventDefault(); scrollToTarget('overview') }}>
        Skip to content
      </a>
      <ScrollProgress />
      <Navigation />
      <main>
        <CinematicHero />
        <OverviewSection />
        <AnalysisSection />
        <ReflectionsSection />
        <MusicSection />
        <HistorySection />
        <Finale />
        <WorksCited />
      </main>
      <footer className="footer">
        <p>
          {course} · Semester 1 Book Club Final Project · <cite>The Things They Carried</cite> by Tim O’Brien
        </p>
        <button type="button" className="footer__top" onClick={() => scrollToTarget('top')}>
          Back to the top
        </button>
      </footer>
      <div className="grain" aria-hidden="true" />
    </SettingsProvider>
  )
}
