/**
 * A turntable drawn in CSS/SVG (original artwork, not the album cover).
 * The record spins and the tonearm drops only while `playing` is true.
 */
export function RecordPlayer({ playing }: { playing: boolean }) {
  return (
    <div className={`turntable ${playing ? 'is-playing' : ''}`} aria-hidden="true">
      <div className="turntable__plinth">
        <div className="turntable__platter">
          <div className="vinyl">
            <svg className="vinyl__label" viewBox="0 0 100 100">
              <defs>
                <path id="labelArc" d="M50 50 m-33 0 a33 33 0 1 1 66 0 a33 33 0 1 1 -66 0" />
              </defs>
              <circle cx="50" cy="50" r="48" className="vinyl__label-bg" />
              <circle cx="50" cy="50" r="40" className="vinyl__label-ring" />
              <text className="vinyl__label-arc">
                <textPath href="#labelArc">BOHEMIAN RHAPSODY · QUEEN · 1975 ·</textPath>
              </text>
              <text x="50" y="47" textAnchor="middle" className="vinyl__label-side">
                A NIGHT AT
              </text>
              <text x="50" y="58" textAnchor="middle" className="vinyl__label-rpm">
                THE OPERA
              </text>
              <circle cx="50" cy="50" r="2.4" className="vinyl__hole" />
            </svg>
          </div>
          <div className="vinyl__shine" />
        </div>
        <svg className="tonearm" viewBox="0 0 100 240">
          <circle cx="70" cy="30" r="20" className="tonearm__base" />
          <circle cx="70" cy="30" r="9" className="tonearm__pivot" />
          <rect x="62" y="4" width="16" height="12" rx="3" className="tonearm__weight" />
          <path d="M70 30 L 46 196 L 34 214" className="tonearm__arm" />
          <rect x="22" y="206" width="20" height="13" rx="2" transform="rotate(-30 32 212)" className="tonearm__head" />
        </svg>
        <div className="turntable__knob" />
        <div className="turntable__light" />
      </div>
      <div className="waveform">
        {Array.from({ length: 28 }, (_, i) => (
          <span key={i} style={{ ['--i' as string]: i, ['--h' as string]: `${30 + ((i * 47) % 70)}%` }} />
        ))}
      </div>
    </div>
  )
}
