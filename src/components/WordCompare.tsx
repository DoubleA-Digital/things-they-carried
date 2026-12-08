import { useId, useState } from 'react'
import { wordCompare } from '../data/analysis'

/**
 * "A kicked bucket" ↔ "a corpse". A range slider (keyboard-friendly) crossfades
 * the phrase and its reading; both readings are also listed in full below.
 */
export function WordCompare() {
  const [value, setValue] = useState(0)
  const id = useId()
  const t = value / 100
  const { left, right } = wordCompare
  const showing = t < 0.5 ? left : right

  return (
    <section className="compare" aria-labelledby={`${id}-title`}>
      <h4 id={`${id}-title`} className="compare__title">
        Same death, two names
      </h4>
      <p className="compare__prompt">{wordCompare.prompt}</p>

      <div className="compare__stage" aria-hidden="true" style={{ ['--t' as string]: t }}>
        <span className="compare__phrase compare__phrase--left">{left.phrase}</span>
        <span className="compare__phrase compare__phrase--right">{right.phrase}</span>
        <span className="compare__weight" />
      </div>

      <div className="compare__control">
        <span aria-hidden="true">{left.phrase.toLowerCase()}</span>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label="Slide from the euphemism to the plain word"
          aria-valuetext={showing.phrase.toLowerCase()}
        />
        <span aria-hidden="true">{right.phrase.toLowerCase()}</span>
      </div>

      <dl className="compare__rows" aria-live="polite">
        {showing.rows.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>

      <details className="compare__text">
        <summary>Compare both side by side</summary>
        <table>
          <thead>
            <tr>
              <th scope="col" />
              <th scope="col">“{left.phrase.toLowerCase()}”</th>
              <th scope="col">“{right.phrase.toLowerCase()}”</th>
            </tr>
          </thead>
          <tbody>
            {left.rows.map((r, i) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>{r.value}</td>
                <td>{right.rows[i]?.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <p className="compare__idiom">
        Note: “a kicked bucket” plays on the idiom “kick the bucket,” a casual way of saying someone died.
      </p>
    </section>
  )
}
