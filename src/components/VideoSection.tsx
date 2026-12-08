import { ExternalLink, Film } from 'lucide-react'
import { useState } from 'react'
import { videoCitation } from '../data/citations'
import { interview } from '../data/history'
import { useInView } from '../lib/motion'
import { Prose, Rich } from '../lib/rich'

/**
 * The O'Brien interview in a film-projector frame. The iframe is only created
 * when the section is near, starts at 1:13, and never autoplays.
 */
export function VideoSection() {
  const [ref, near] = useInView<HTMLDivElement>({ rootMargin: '500px 0px', threshold: 0 })
  const [loaded, setLoaded] = useState(false)
  const src = `https://www.youtube.com/embed/${interview.videoId}?start=${interview.start}&rel=0&playsinline=1`

  return (
    <div className="interview" id="interview">
      <div ref={ref} className="projector" data-reveal>
        <div className="projector__reel projector__reel--a" aria-hidden="true" />
        <div className="projector__reel projector__reel--b" aria-hidden="true" />
        <div className="projector__film">
          <span className="projector__sprockets projector__sprockets--top" aria-hidden="true" />
          <div className={`projector__screen ${loaded ? 'is-loaded' : ''}`}>
            {near && (
              <iframe
                src={src}
                title={`${interview.title} (YouTube video)`}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                onLoad={() => setLoaded(true)}
              />
            )}
            <div className="projector__leader" aria-hidden="true">
              <Film size={28} />
              <span>Loading reel…</span>
            </div>
          </div>
          <span className="projector__sprockets projector__sprockets--bottom" aria-hidden="true" />
        </div>
      </div>

      <div className="interview__meta">
        <h4 className="interview__title">“{interview.title}”</h4>
        <a className="btn btn--ghost" href={interview.watchUrl} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={16} aria-hidden="true" /> Watch on YouTube
        </a>
      </div>
      <p className="cite-line">
        <Rich text={videoCitation(interview.videoId)} />
      </p>

      <div className="interview__explain">
        {interview.explanation.map((para, i) => (
          <p key={i} data-reveal>
            <Prose text={para} />
          </p>
        ))}
      </div>
    </div>
  )
}
