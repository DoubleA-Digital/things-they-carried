import { useState } from 'react'
import type { DeviceId, Passage, Segment } from '../data/analysis'
import { useInView } from '../lib/motion'
import { Prose } from '../lib/rich'
import { Ink } from './HandwrittenAnnotation'
import { JournalPage } from './JournalPage'
import { PolaroidPhoto } from './PolaroidPhoto'
import { WordCompare } from './WordCompare'

/**
 * One passage as a journal spread: the quotation inks itself phrase by phrase,
 * the analysis paragraph follows immediately, and margin annotations on the
 * right light up the words they describe when selected.
 */
export function QuoteAnalysis({ passage }: { passage: Passage }) {
  // A click pins a device; hovering previews one. The hover never cancels the pin.
  const [pinned, setPinned] = useState<DeviceId | null>(null)
  const [hovered, setHovered] = useState<DeviceId | null>(null)
  const device = hovered ?? pinned
  const [quoteRef, inView] = useInView<HTMLQuoteElement>({ threshold: 0.3 })
  const dark = passage.tone === 'dark'

  return (
    <article id={passage.id} className={`passage passage--${passage.tone}`} aria-labelledby={`${passage.id}-title`}>
      <JournalPage tone={passage.tone} ruled holes stain={dark ? false : 'br'} className="passage__page">
        <header className="passage__head" data-reveal>
          <p className="eyebrow">
            {passage.eyebrow} <span className="passage__chapter">— from “{passage.chapter}”</span>
          </p>
          <h3 id={`${passage.id}-title`} className="passage__title">
            {passage.title}
          </h3>
        </header>

        <div className="passage__grid">
          <div className="passage__main">
            <blockquote ref={quoteRef} className={`quote ${inView ? 'is-inked' : ''} ${device ? 'has-focus' : ''}`}>
              <p>
                {passage.segments.map((seg, i) => (
                  <QuoteSegment key={i} seg={seg} index={i} focused={!!device && !!seg.devices?.includes(device)} />
                ))}{' '}
                <cite className="quote__cite">{passage.citation}.</cite>
              </p>
            </blockquote>

            <section className="analysis" aria-label={`Analysis of ${passage.eyebrow.toLowerCase()}`}>
              <h4 className="analysis__label">Analysis</h4>
              <p className="analysis__text">
                <Prose text={passage.analysis} />
              </p>
            </section>

            {passage.id === 'quote-two' && <WordCompare />}
          </div>

          <aside className="passage__margin" aria-label="Literary devices">
            <p className="margin-hint">Select a device to find it in the passage.</p>
            <ul className="devices">
              {passage.devices.map((d, i) => (
                <li key={d.id}>
                  <button
                    type="button"
                    className={`device ${device === d.id ? 'is-on' : ''}`}
                    aria-pressed={pinned === d.id}
                    onClick={() => setPinned((cur) => (cur === d.id ? null : d.id))}
                    onMouseEnter={() => setHovered(d.id)}
                    onMouseLeave={() => setHovered(null)}
                    style={{ ['--i' as string]: i }}
                  >
                    <span className="device__label">{d.label}</span>
                    <span className="device__note">{d.note}</span>
                  </button>
                </li>
              ))}
            </ul>
            <PolaroidPhoto imageId={passage.photoId} tilt={dark ? 3 : -3} className="passage__photo" />
          </aside>
        </div>
      </JournalPage>
    </article>
  )
}

function QuoteSegment({ seg, index, focused }: { seg: Segment; index: number; focused: boolean }) {
  const style = { ['--d' as string]: `${index * 45}ms` }
  const cls = ['seg', seg.mark ? `mark mark--${seg.mark}` : '', focused ? 'is-focus' : ''].join(' ')
  return (
    <span className={cls} style={style}>
      {seg.text}
      {seg.mark === 'circle' && <Ink shape="circle" color="blue" className="mark__circle" delay={index * 45 + 400} />}
    </span>
  )
}
