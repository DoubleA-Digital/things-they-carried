import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { lowPower, reducedMotion } from './motion'

interface Settings {
  reduced: boolean
  low: boolean
  presenting: boolean
  setPresenting: (on: boolean) => void
  introDone: boolean
  finishIntro: () => void
}

const SettingsContext = createContext<Settings | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(reducedMotion)
  const [low] = useState(lowPower)
  const [presenting, setPresentingState] = useState(false)
  const [introDone, setIntroDone] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('is-reduced', reduced)
    root.classList.toggle('is-low', low)
    root.classList.toggle('is-presenting', presenting)
    root.classList.add('js')
  }, [reduced, low, presenting])

  const setPresenting = useCallback((on: boolean) => setPresentingState(on), [])
  const finishIntro = useCallback(() => setIntroDone(true), [])

  const value = useMemo(
    () => ({ reduced, low, presenting, setPresenting, introDone, finishIntro }),
    [reduced, low, presenting, setPresenting, introDone, finishIntro],
  )
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings(): Settings {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider')
  return ctx
}
