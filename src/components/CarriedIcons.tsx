import type { CarriedIcon } from '../data/site'

/** Small hand-inked drawings of the carried objects (original artwork). */
export function CarriedIconArt({ icon }: { icon: CarriedIcon }) {
  switch (icon) {
    case 'letters':
      return (
        <svg viewBox="0 0 80 60" aria-hidden="true">
          <rect x="10" y="14" width="56" height="38" rx="2" className="fill-paper" transform="rotate(-8 38 33)" />
          <rect x="14" y="10" width="56" height="38" rx="2" className="fill-paper2" />
          <path d="M14 10 L42 32 L70 10" className="stroke-ink" />
          <path d="M22 40 h22 M22 44 h14" className="stroke-blue" />
          <rect x="56" y="14" width="10" height="12" className="fill-burgundy" />
        </svg>
      )
    case 'photo':
      return (
        <svg viewBox="0 0 80 60" aria-hidden="true">
          <rect x="14" y="6" width="48" height="50" className="fill-white" transform="rotate(6 38 31)" />
          <rect x="19" y="11" width="38" height="32" className="fill-sepia" transform="rotate(6 38 31)" />
          <path d="M24 40 l8 -10 l6 6 l6 -9 l10 13 z" className="fill-olive" transform="rotate(6 38 31)" />
          <circle cx="47" cy="19" r="3.5" className="fill-paper" transform="rotate(6 38 31)" />
        </svg>
      )
    case 'bible':
      return (
        <svg viewBox="0 0 80 60" aria-hidden="true">
          <rect x="20" y="6" width="40" height="50" rx="3" className="fill-darkbrown" />
          <rect x="56" y="8" width="5" height="46" className="fill-paper" />
          <path d="M40 18 v20 M33 25 h14" className="stroke-gold" strokeWidth="3" />
          <path d="M44 56 v-8" className="stroke-burgundy" strokeWidth="3" />
        </svg>
      )
    case 'pebble':
      return (
        <svg viewBox="0 0 80 60" aria-hidden="true">
          <ellipse cx="40" cy="34" rx="20" ry="14" className="fill-stone" />
          <path d="M28 30 q8 -8 22 -2" className="stroke-light" />
          <path d="M14 50 q26 8 52 0" className="stroke-faint" />
        </svg>
      )
    case 'journal':
      return (
        <svg viewBox="0 0 80 60" aria-hidden="true">
          <rect x="18" y="6" width="44" height="50" rx="3" className="fill-olive" />
          <rect x="18" y="6" width="7" height="50" className="fill-darkolive" />
          <rect x="31" y="16" width="24" height="12" className="fill-paper" />
          <path d="M60 30 h6" className="stroke-ink" strokeWidth="5" />
          <path d="M34 21 h18 M34 24.5 h12" className="stroke-ink" />
        </svg>
      )
  }
}

/** The rucksack itself — an original drawing, not a photograph. */
export function RucksackArt({ sag }: { sag: boolean }) {
  return (
    <svg className={`rucksack ${sag ? 'is-heavy' : ''}`} viewBox="0 0 260 300" aria-hidden="true">
      <defs>
        <linearGradient id="canvasG" x1="0" x2="1">
          <stop offset="0" stopColor="#3a3f2c" />
          <stop offset="0.5" stopColor="#4f563c" />
          <stop offset="1" stopColor="#353a28" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="284" rx="104" ry="12" className="rucksack__shadow" />
      <path d="M78 64 C 70 20, 190 20, 182 64" className="rucksack__strap" />
      <g className="rucksack__body">
        <path d="M50 92 C 46 70, 214 70, 210 92 L 222 250 C 224 270, 36 270, 38 250 Z" fill="url(#canvasG)" />
        <path d="M60 96 C 58 82, 202 82, 200 96 L 206 150 C 160 166, 100 166, 54 150 Z" className="rucksack__flap" />
        <path d="M62 100 C 100 116, 160 116, 198 100" className="rucksack__seam" />
        <rect x="74" y="178" width="112" height="66" rx="10" className="rucksack__pocket" />
        <path d="M78 190 h104" className="rucksack__seam" />
        <rect x="100" y="140" width="14" height="44" rx="3" className="rucksack__buckle-strap" />
        <rect x="146" y="140" width="14" height="44" rx="3" className="rucksack__buckle-strap" />
        <rect x="97" y="170" width="20" height="12" rx="2" className="rucksack__buckle" />
        <rect x="143" y="170" width="20" height="12" rx="2" className="rucksack__buckle" />
        <path d="M30 128 C 20 170, 24 214, 40 240" className="rucksack__side" />
        <path d="M230 128 C 240 170, 236 214, 220 240" className="rucksack__side" />
        <text x="130" y="222" textAnchor="middle" className="rucksack__stencil">
          U.S.
        </text>
      </g>
    </svg>
  )
}
