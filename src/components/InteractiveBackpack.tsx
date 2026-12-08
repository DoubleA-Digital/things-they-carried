import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { carriedObjects } from '../data/site'
import { useSettings } from '../lib/settings'
import { CarriedIconArt, RucksackArt } from './CarriedIcons'

/**
 * A rucksack with five objects laid around it. Selecting an object lifts it,
 * makes the pack sag, and opens its field tag. The tabs follow the ARIA tabs
 * pattern (arrow keys move between objects). A plain-text version follows.
 */
export function InteractiveBackpack() {
  const [selected, setSelected] = useState(carriedObjects[0].id)
  const [touched, setTouched] = useState(false)
  const { reduced } = useSettings()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const current = carriedObjects.find((o) => o.id === selected) ?? carriedObjects[0]

  const choose = (id: string) => {
    setSelected(id)
    setTouched(true)
  }

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = carriedObjects.length - 1
    let next = -1
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = index === last ? 0 : index + 1
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = index === 0 ? last : index - 1
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = last
    if (next >= 0) {
      e.preventDefault()
      choose(carriedObjects[next].id)
      tabRefs.current[next]?.focus()
    }
  }

  return (
    <div className="pack" id="backpack">
      <div className="pack__head">
        <p className="eyebrow">Field inventory</p>
        <h3 className="pack__title">What was in the pack</h3>
        <p className="pack__hint">Select an object to see what it really weighed.</p>
      </div>

      <div className="pack__layout">
        <div className="pack__scene">
          <RucksackArt sag={touched} />
          <div className="pack__objects" role="tablist" aria-label="Objects the soldiers carried" aria-orientation="horizontal">
            {carriedObjects.map((o, i) => {
              const isOn = o.id === selected
              return (
                <button
                  key={o.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  type="button"
                  role="tab"
                  id={`pack-tab-${o.id}`}
                  aria-selected={isOn}
                  aria-controls="pack-panel"
                  tabIndex={isOn ? 0 : -1}
                  className={`pack__object pack__object--${i} ${isOn ? 'is-on' : ''}`}
                  onClick={() => choose(o.id)}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  <span className="pack__object-art">
                    <CarriedIconArt icon={o.icon} />
                  </span>
                  <span className="pack__object-label">{o.title}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="pack__panel" id="pack-panel" role="tabpanel" aria-labelledby={`pack-tab-${current.id}`} aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.article
              key={current.id}
              className="field-tag"
              initial={reduced ? false : { opacity: 0, y: 14, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -10, rotate: 1 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="field-tag__hole" aria-hidden="true" />
              <h4 className="field-tag__title">{current.title}</h4>
              {current.symbolic && <p className="field-tag__symbolic">Symbolic design element — not an object from the book’s inventory</p>}
              <dl className="field-tag__facts">
                <div>
                  <dt>{current.objectLabel}</dt>
                  <dd>{current.object}</dd>
                </div>
                <div>
                  <dt>Emotional burden</dt>
                  <dd>{current.burden}</dd>
                </div>
              </dl>
              <p className="field-tag__text">{current.text}</p>
              <div className="weights" aria-label={`Our reading: physical weight ${current.physical} of 10, emotional weight ${current.emotional} of 10`}>
                <WeightBar label="In the hand" value={current.physical} kind="physical" />
                <WeightBar label="In the mind" value={current.emotional} kind="emotional" />
                <p className="weights__note">Our interpretation, not a measurement.</p>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      <details className="pack__text">
        <summary>Read every object as text</summary>
        <ul>
          {carriedObjects.map((o) => (
            <li key={o.id}>
              <strong>{o.title}</strong> — {o.objectLabel}: {o.object}. Emotional burden: {o.burden}.
              {o.symbolic && ' (Symbolic design element.)'} {o.text}
            </li>
          ))}
        </ul>
      </details>
    </div>
  )
}

function WeightBar({ label, value, kind }: { label: string; value: number; kind: 'physical' | 'emotional' }) {
  return (
    <div className={`weight weight--${kind}`} aria-hidden="true">
      <span className="weight__label">{label}</span>
      <span className="weight__track">
        <motion.span className="weight__fill" initial={{ scaleX: 0 }} animate={{ scaleX: value / 10 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }} />
      </span>
    </div>
  )
}
