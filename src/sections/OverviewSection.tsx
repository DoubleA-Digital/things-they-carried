import { useRef, type PointerEvent } from 'react'
import { imageById } from '../data/citations'
import { overview } from '../data/site'
import { Prose } from '../lib/rich'
import { MarginNote } from '../components/HandwrittenAnnotation'
import { PolaroidPhoto } from '../components/PolaroidPhoto'
import { InteractiveBackpack } from '../components/InteractiveBackpack'
import { JournalPage, JournalSpread } from '../components/JournalPage'
import { SectionHeading } from '../components/SectionHeading'

export function OverviewSection() {
  return (
    <section id="overview" className="section overview" aria-labelledby="overview-title">
      <div className="wrap">
        <SectionHeading number={overview.number} title={overview.title} id="overview-title" />

        <JournalSpread
          className="overview__spread"
          left={
            <JournalPage side="left" holes stain="tl" className="overview__left">
              <BookCover />
              <dl className="facts" data-reveal>
                {overview.facts.map((f) => (
                  <div key={f.label} className="facts__row">
                    <dt>{f.label}</dt>
                    <dd>{f.italic ? <cite>{f.value}</cite> : f.value}</dd>
                  </div>
                ))}
              </dl>
            </JournalPage>
          }
          right={
            <JournalPage side="right" ruled className="overview__right">
              <p className="eyebrow" data-reveal>
                About the book
              </p>
              <p className="lead" data-reveal>
                <Prose text={overview.intro} />
              </p>
              <MarginNote className="overview__note" arrow>
                the heaviest things can’t be seen
              </MarginNote>
              <PolaroidPhoto imageId="rucksacks" tilt={2.5} className="overview__photo" />
            </JournalPage>
          }
        />

        <JournalPage ruled className="overview__pack">
          <InteractiveBackpack />
        </JournalPage>

        <p className="closing-line" data-reveal>
          <span className="closing-line__text">{overview.closingLine}</span>
          <span className="closing-line__label">— from our journal</span>
        </p>
      </div>
    </section>
  )
}

/** The book cover, taped onto the page, with a gentle perspective tilt that follows the pointer. */
function BookCover() {
  const card = useRef<HTMLDivElement>(null)
  const cover = imageById('book-cover')

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !card.current) return
    const r = card.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    card.current.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`)
    card.current.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`)
  }
  const reset = () => {
    card.current?.style.setProperty('--rx', '0deg')
    card.current?.style.setProperty('--ry', '0deg')
  }

  return (
    <figure className="cover-wrap" data-reveal>
      <div ref={card} className="cover" onPointerMove={onMove} onPointerLeave={reset}>
        <span className="tape tape--tl" aria-hidden="true" />
        <span className="tape tape--br" aria-hidden="true" />
        {cover ? (
          <img src={cover.file} alt={cover.alt} width={cover.width} height={cover.height} decoding="async" />
        ) : (
          <div className="cover__fallback" role="img" aria-label="The Things They Carried by Tim O'Brien">
            <span>THE THINGS THEY CARRIED</span>
            <span>Tim O’Brien</span>
          </div>
        )}
      </div>
      {cover && <figcaption className="photo__credit cover__credit">{cover.credit}</figcaption>}
      <ul className="cover__notes" aria-label="Notes on the cover">
        {overview.coverNotes.map((n, i) => (
          <li key={n} className={`cover__note cover__note--${i}`}>
            <MarginNote>{n}</MarginNote>
          </li>
        ))}
      </ul>
    </figure>
  )
}
