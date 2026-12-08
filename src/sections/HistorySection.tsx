import { useRef } from 'react'
import { historyById, imageById } from '../data/citations'
import { historyHeading, whyHistory } from '../data/history'
import { gsap, reducedMotion, useGsap } from '../lib/motion'
import { Prose } from '../lib/rich'
import { HistoricalTimeline } from '../components/HistoricalTimeline'
import { PolaroidPhoto } from '../components/PolaroidPhoto'
import { SectionHeading } from '../components/SectionHeading'
import { VideoSection } from '../components/VideoSection'

export function HistorySection() {
  const root = useRef<HTMLElement>(null)
  const map = imageById('map-vietnam')

  useGsap(root, () => {
    if (reducedMotion()) return
    gsap.utils.toArray<HTMLElement>('.history .parallax').forEach((el) => {
      gsap.fromTo(el, { yPercent: 8 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  })

  return (
    <section ref={root} id="history" className="section history" aria-labelledby="history-title">
      <div className="wrap">
        <SectionHeading number={historyHeading.number} title={historyHeading.title} id="history-title" />

        <div className="history__intro">
          {map && (
            <div className="parallax history__map-wrap">
            <figure className="history__map" data-reveal>
              <span className="tape tape--top" aria-hidden="true" />
              <img src={map.file} alt={map.alt} loading="lazy" decoding="async" width={map.width} height={map.height} />
              <figcaption>
                <span className="photo__caption">{map.caption}</span>
                <span className="photo__credit">{map.credit}</span>
              </figcaption>
            </figure>
            </div>
          )}
          <div className="history__lead clipping" data-reveal>
            <p className="clipping__mast">Field Report</p>
            <p className="history__lead-text">
              <Prose text="The Things They Carried is fiction, but it grows out of a real war and a real tour of duty. These dates frame the world O'Brien's characters were drafted into — and the country they came home to." />
            </p>
            <PolaroidPhoto imageId="landscape" tilt={2} variant="print" />
          </div>
        </div>

        <h3 className="subhead" data-reveal>
          Timeline
        </h3>
        <HistoricalTimeline />

        <h3 className="subhead" data-reveal>
          Hearing it from O’Brien
        </h3>
        <VideoSection />

        <div className="why" id="why-history">
          <div className="why__text clipping" data-reveal>
            <h3 className="why__title">{whyHistory.title}</h3>
            {whyHistory.paragraphs.map((p, i) => (
              <p key={i}>
                <Prose text={p} />
              </p>
            ))}
            <p className="timeline__source">
              Sources:{' '}
              {whyHistory.sourceIds.map(historyById).map(
                (s, i) =>
                  s && (
                    <span key={s.id}>
                      {i > 0 && '; '}
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.site}
                      </a>
                    </span>
                  ),
              )}
            </p>
          </div>
          <div className="why__photos">
            <div className="parallax">
              <PolaroidPhoto imageId="protest" tilt={-3} />
            </div>
            <div className="parallax">
              <PolaroidPhoto imageId="homecoming" tilt={2.5} />
            </div>
            <PolaroidPhoto imageId="tim-obrien" tilt={-1.5} />
          </div>
        </div>
      </div>
    </section>
  )
}
