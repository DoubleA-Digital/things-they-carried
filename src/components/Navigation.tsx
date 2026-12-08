import { BookOpen, ChevronLeft, ChevronRight, Presentation, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { navItems } from '../data/site'
import { scrollToTarget } from '../lib/motion'
import { useSettings } from '../lib/settings'

const SECTION_IDS = navItems.map((n) => n.id)

/** Which section is under the middle of the viewport. */
function useActiveSection(): string | null {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    // Above the first section (the hero) nothing is active.
    const onScroll = () => {
      const first = els[0]
      if (first && first.getBoundingClientRect().top > window.innerHeight * 0.5) setActive(null)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  return active
}

export function Navigation() {
  const active = useActiveSection()
  const { presenting, setPresenting, introDone } = useSettings()
  const [tocOpen, setTocOpen] = useState(false)
  const tocButton = useRef<HTMLButtonElement>(null)
  const tocPanel = useRef<HTMLDivElement>(null)

  const go = useCallback((id: string) => {
    setTocOpen(false)
    scrollToTarget(id)
  }, [])

  const step = useCallback(
    (dir: 1 | -1) => {
      const idx = active ? SECTION_IDS.indexOf(active) : -1
      const next = Math.min(Math.max(idx + dir, -1), SECTION_IDS.length - 1)
      if (next === -1) scrollToTarget('top')
      else scrollToTarget(SECTION_IDS[next])
    },
    [active],
  )

  // Keyboard: Esc closes the contents; in presentation mode ←/→ and PageUp/PageDown step sections.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest('input, textarea, select, [contenteditable="true"]')
      if (e.key === 'Escape' && tocOpen) {
        setTocOpen(false)
        tocButton.current?.focus()
        return
      }
      // Arrow keys already used by a widget (backpack tabs, slider) are not section steps.
      if (typing || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      if ((e.target as HTMLElement)?.closest('[role="tablist"], input[type="range"]')) return
      if (!presenting) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        step(1)
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        step(-1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [presenting, step, tocOpen])

  useEffect(() => {
    if (tocOpen) tocPanel.current?.querySelector<HTMLElement>('a, button')?.focus()
  }, [tocOpen])

  return (
    <>
      <header className={`topbar ${introDone ? 'is-ready' : ''}`}>
        <a
          className="topbar__mark"
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToTarget('top')
          }}
        >
          <span className="topbar__stamp">T.T.T.C.</span>
          <span className="topbar__sub">Field Journal</span>
        </a>
        <div className="topbar__actions">
          {presenting && (
            <>
              <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous section">
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next section">
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </>
          )}
          <button
            ref={tocButton}
            type="button"
            className="paper-btn"
            aria-expanded={tocOpen}
            aria-controls="toc"
            onClick={() => setTocOpen((v) => !v)}
          >
            <BookOpen size={16} aria-hidden="true" />
            <span>Contents</span>
          </button>
          <button type="button" className={`paper-btn ${presenting ? 'is-on' : ''}`} aria-pressed={presenting} onClick={() => setPresenting(!presenting)}>
            <Presentation size={16} aria-hidden="true" />
            <span>{presenting ? 'Exit presentation' : 'Presentation mode'}</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {tocOpen && (
          <motion.div
            id="toc"
            ref={tocPanel}
            className="toc"
            role="dialog"
            aria-label="Table of contents"
            style={{ transformPerspective: 900 }}
            initial={{ opacity: 0, rotateX: -80, y: -10 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, rotateX: -70, y: -6 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="toc__fold" aria-hidden="true" />
            <div className="toc__head">
              <p className="toc__title">Contents</p>
              <button type="button" className="icon-btn" onClick={() => { setTocOpen(false); tocButton.current?.focus() }} aria-label="Close contents">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <ol className="toc__list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={(e) => { e.preventDefault(); go(item.id) }} aria-current={active === item.id ? 'true' : undefined}>
                    <span className="toc__num">{item.number}</span> {item.label}
                  </a>
                  {item.children && (
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.id}>
                          <a href={`#${c.id}`} onClick={(e) => { e.preventDefault(); go(c.id) }}>
                            {c.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className={`tabs ${introDone ? 'is-ready' : ''}`} aria-label="Sections">
        <ol>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`tab ${active === item.id ? 'is-active' : ''}`}
                aria-current={active === item.id ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  go(item.id)
                }}
              >
                <span className="tab__num">{item.number}</span>
                <span className="tab__label">{item.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
