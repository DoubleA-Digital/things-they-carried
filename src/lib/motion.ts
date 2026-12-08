import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect, useLayoutEffect, useRef, useState, type DependencyList, type RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export const reducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Chromebooks and phones: skip particles and other per-frame effects. */
export const lowPower = (): boolean => {
  if (typeof navigator === 'undefined') return false
  const nav = navigator as Navigator & { deviceMemory?: number }
  const fewCores = (nav.hardwareConcurrency ?? 8) <= 2
  const lowMem = (nav.deviceMemory ?? 8) <= 2
  return fewCores || lowMem || window.matchMedia('(max-width: 640px)').matches
}

let lenis: Lenis | null = null

export function startSmoothScroll(): () => void {
  if (reducedMotion()) return () => {}
  lenis = new Lenis({ duration: 1.1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

/** Scroll to a section id (or 0 for the top), smoothly when allowed. */
export function scrollToTarget(target: string | number, focus = true): void {
  const el = typeof target === 'string' ? document.getElementById(target) : null
  if (typeof target === 'string' && !el) return
  if (lenis) {
    lenis.scrollTo(el ?? (target as number), { offset: 0, duration: 1.2 })
  } else if (el) {
    el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' })
  } else {
    window.scrollTo({ top: target as number, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }
  if (focus && el) {
    // Move keyboard focus with the scroll so the next Tab starts in the new section.
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
}

export function stopScroll(stop: boolean): void {
  if (!lenis) return
  if (stop) lenis.stop()
  else lenis.start()
}

/** gsap.context scoped to a ref, reverted on unmount (replacement for @gsap/react's useGSAP). */
export function useGsap(scope: RefObject<HTMLElement | null>, setup: (ctx: gsap.Context) => void, deps: DependencyList = []) {
  useLayoutEffect(() => {
    if (!scope.current) return
    const ctx = gsap.context((self) => setup(self), scope.current)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** True once the element has scrolled into view (or immediately when motion is reduced). */
export function useInView<T extends Element>(options: { once?: boolean; rootMargin?: string; threshold?: number } = {}) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)
  const { once = true, rootMargin = '0px 0px -12% 0px', threshold = 0.15 } = options
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reducedMotion() || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) io.disconnect()
        } else if (!once) setInView(false)
      },
      { rootMargin, threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [once, rootMargin, threshold])
  return [ref, inView] as const
}
