import { ExternalLink, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { songAudio, videoCitation } from '../data/citations'
import { song } from '../data/song'
import { useInView } from '../lib/motion'
import { Prose, Rich } from '../lib/rich'
import { loadYouTubeApi, type YTPlayer } from '../lib/youtube'
import { RecordPlayer } from '../components/RecordPlayer'
import { SectionHeading } from '../components/SectionHeading'

type PlayerState = 'idle' | 'ready' | 'failed'

export function MusicSection() {
  const [nearRef, near] = useInView<HTMLDivElement>({ rootMargin: '600px 0px', threshold: 0 })
  const container = useRef<HTMLDivElement>(null)
  const player = useRef<YTPlayer | null>(null)
  const [status, setStatus] = useState<PlayerState>('idle')
  const [playing, setPlaying] = useState(false)

  // Load the YouTube player only when the section gets close, never autoplay.
  useEffect(() => {
    if (!near || !container.current || player.current) return
    let cancelled = false
    const mount = document.createElement('div')
    container.current.appendChild(mount)
    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return
        player.current = new YT.Player(mount, {
          videoId: song.videoId,
          playerVars: { rel: 0, playsinline: 1, modestbranding: 1, origin: window.location.origin },
          events: {
            onReady: () => setStatus('ready'),
            onStateChange: (e) => setPlaying(e.data === YT.PlayerState.PLAYING),
            onError: () => setStatus('failed'),
          },
        })
      })
      .catch(() => !cancelled && setStatus('failed'))
    const host = container.current
    return () => {
      cancelled = true
      player.current?.destroy()
      player.current = null
      host.replaceChildren()
    }
  }, [near])

  const toggle = () => {
    if (!player.current) return
    if (playing) player.current.pauseVideo()
    else player.current.playVideo()
  }

  return (
    <section id="music" className="section music" aria-labelledby="music-title">
      <div className="wrap">
        <SectionHeading number={song.number} title={song.title} id="music-title" tone="dark" />
        <p className="music__meta" data-reveal>
          <span>Queen</span> • <cite>A Night at the Opera</cite> • <span>1975</span>
        </p>

        <div ref={nearRef} className="music__deck">
          <div className="music__player-col">
            <RecordPlayer playing={playing} />
            <div className="music__controls">
              <button type="button" className="btn btn--stamp" onClick={toggle} disabled={status !== 'ready'} aria-pressed={playing}>
                {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
                {playing ? 'Pause the record' : status === 'ready' ? 'Play the record' : status === 'failed' ? 'Player unavailable' : 'Loading player…'}
              </button>
              <a className="btn btn--ghost" href={song.watchUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} aria-hidden="true" /> Watch on YouTube
              </a>
            </div>
            <p className="music__status" aria-live="polite">
              {playing ? 'Now playing — the record spins while the song plays.' : 'The record only turns while the song is playing.'}
            </p>
          </div>

          <figure className="screen">
            <div className="screen__frame">
              <div className="screen__video" ref={container} />
              {status === 'failed' && (
                <div className="screen__fallback">
                  <p>The video player could not load on this network.</p>
                  <a href={song.watchUrl} target="_blank" rel="noopener noreferrer">
                    Open “Bohemian Rhapsody” on YouTube
                  </a>
                </div>
              )}
            </div>
            <figcaption>
              <p className="cite-line">
                <Rich text={songAudio.mla} />
              </p>
              <p className="cite-line">
                <Rich text={videoCitation(song.videoId)} />
              </p>
            </figcaption>
          </figure>
        </div>

        <CarryOn />

        <p className="music__note" data-reveal>
          {song.interpretationNote}
        </p>

        <div className="music__essay">
          {song.paragraphs.map((p, i) => (
            <article key={p.title} className="essay-card" data-reveal>
              <p className="essay-card__num">Paragraph {['One', 'Two', 'Three'][i]}</p>
              <h3 className="essay-card__title">{p.title}</h3>
              <p className="essay-card__text">
                <Prose text={p.text} />
              </p>
            </article>
          ))}
        </div>

        <ComparisonTable />
      </div>
    </section>
  )
}

/** "Carry on, carry on" inked across to the book's title. */
function CarryOn() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.5 })
  return (
    <div ref={ref} className={`carry ${inView ? 'is-in' : ''}`}>
      <p className="carry__lyric">
        <span className="sr-only">Lyric excerpt: </span>“{song.lyric}”
      </p>
      <svg className="carry__path ink ink--gold" viewBox="0 0 320 130" preserveAspectRatio="none" aria-hidden="true">
        <path
          className={inView ? 'is-drawn' : ''}
          pathLength={1}
          d="M40 10 C 10 60, 90 70, 160 62 C 230 54, 300 70, 270 118 M256 106 L270 120 L284 104"
        />
      </svg>
      <p className="carry__title">
        The Things They <span className="carry__root">Carri</span>ed
      </p>
      <p className="carry__caption">Queen sings “carry on.” O’Brien’s soldiers carry on — and keep carrying.</p>
    </div>
  )
}

function ComparisonTable() {
  return (
    <div className="pairing" data-reveal>
      <h3 className="pairing__title">Side by side</h3>
      <table className="pairing__table">
        <caption className="sr-only">How elements of the song connect to elements of the book</caption>
        <thead>
          <tr>
            <th scope="col">Song</th>
            <th scope="col" aria-hidden="true" />
            <th scope="col">Book</th>
          </tr>
        </thead>
        <tbody>
          {song.comparison.map((row, i) => (
            <tr key={row.song} style={{ ['--i' as string]: i }}>
              <td>{row.song}</td>
              <td className="pairing__link" aria-hidden="true">
                <span />
              </td>
              <td>{row.book}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
