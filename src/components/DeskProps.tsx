import { imageById } from '../data/citations'

/**
 * The objects lying on the desk around the journal. All decorative (aria-hidden):
 * the archival photo and map are credited in Works Cited.
 */

function Scribbles({ lines = 7, seed = 1 }: { lines?: number; seed?: number }) {
  // Illegible handwriting: we draw lines of ink, not invented words.
  return (
    <svg className="scribbles" viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => {
        const y = 14 + i * 14
        const end = 150 + ((i * 37 + seed * 13) % 45)
        let d = `M10 ${y}`
        for (let x = 10; x < end; x += 9) {
          const dy = ((x * (i + seed)) % 5) - 2
          d += ` q 3 ${-4 + dy} 5 0 t 4 ${dy * 0.4}`
        }
        return <path key={i} d={d} />
      })}
    </svg>
  )
}

export function DogTags() {
  return (
    <svg className="dogtags" viewBox="0 0 180 200" aria-hidden="true">
      <defs>
        <linearGradient id="tagMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9d6cc" />
          <stop offset="0.45" stopColor="#9c9a92" />
          <stop offset="1" stopColor="#5f5d57" />
        </linearGradient>
      </defs>
      <path
        className="dogtags__chain"
        d="M40 20 C 10 70, 20 130, 70 150 M40 20 C 90 0, 150 30, 120 90"
        fill="none"
        strokeDasharray="2 3"
      />
      <g transform="rotate(-18 80 140)">
        <rect x="45" y="115" width="74" height="44" rx="14" fill="url(#tagMetal)" stroke="#3d3c38" strokeWidth="1.4" />
        <circle cx="56" cy="137" r="3.5" fill="#2b2a26" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="66" y={124 + i * 7.5} width={40 - i * 6} height="2.6" rx="1" fill="#4a4843" opacity="0.7" />
        ))}
      </g>
      <g transform="rotate(14 120 90)">
        <rect x="88" y="66" width="74" height="44" rx="14" fill="url(#tagMetal)" stroke="#3d3c38" strokeWidth="1.4" />
        <circle cx="99" cy="88" r="3.5" fill="#2b2a26" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="109" y={75 + i * 7.5} width={38 - i * 5} height="2.6" rx="1" fill="#4a4843" opacity="0.7" />
        ))}
      </g>
    </svg>
  )
}

export function Pencil() {
  return (
    <div className="pencil" aria-hidden="true">
      <span className="pencil__tip" />
      <span className="pencil__body" />
      <span className="pencil__ferrule" />
      <span className="pencil__eraser" />
    </div>
  )
}

export function FoldedLetter() {
  return (
    <div className="letter" aria-hidden="true">
      <div className="letter__sheet">
        <Scribbles lines={7} seed={3} />
      </div>
      <div className="letter__fold" />
    </div>
  )
}

export function DeskPhoto() {
  const img = imageById('patrol') ?? imageById('landscape')
  if (!img) return null
  return (
    <div className="desk-photo" aria-hidden="true">
      <img src={img.file} alt="" decoding="async" />
    </div>
  )
}

export function DeskMap() {
  const img = imageById('map-vietnam')
  return (
    <div className="desk-map" aria-hidden="true">
      {img ? <img src={img.file} alt="" decoding="async" /> : <div className="desk-map__grid" />}
    </div>
  )
}

export { Scribbles }
