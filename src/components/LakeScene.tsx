/**
 * An original illustration of a prairie lake at sunset, after Norman Bowker's
 * drive in "Speaking of Courage". SVG + CSS only: sky, a low sun, a tree line,
 * shimmering reflections, drifting fog, and a pair of headlights circling the shore.
 */
export function LakeScene() {
  return (
    <div className="lake" aria-hidden="true">
      <svg className="lake__art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="lakeSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d2733" />
            <stop offset="0.38" stopColor="#4a3d45" />
            <stop offset="0.62" stopColor="#9a5a3e" />
            <stop offset="0.78" stopColor="#d99a5b" />
            <stop offset="0.86" stopColor="#e8c084" />
          </linearGradient>
          <linearGradient id="lakeWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8c5a42" />
            <stop offset="0.25" stopColor="#4b3a3a" />
            <stop offset="1" stopColor="#15191c" />
          </linearGradient>
          <radialGradient id="lakeSun" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff1cf" />
            <stop offset="0.35" stopColor="#f4c47c" stopOpacity="0.9" />
            <stop offset="1" stopColor="#f4c47c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sunPath" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6cf8c" stopOpacity="0.85" />
            <stop offset="1" stopColor="#f6cf8c" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1600" height="560" fill="url(#lakeSky)" />
        <circle cx="980" cy="500" r="160" fill="url(#lakeSun)" />
        <circle cx="980" cy="512" r="34" fill="#fbe2b0" />

        {/* far shore: low prairie trees and a water tower */}
        <path
          className="lake__shore"
          d="M0 540 C 60 530, 90 512, 130 520 C 160 500, 200 505, 230 522 L 330 526 C 360 506, 410 500, 440 524 L 600 530 C 640 520, 660 498, 700 514 C 720 506, 760 508, 780 528 L 1180 532 C 1210 512, 1260 500, 1290 520 C 1330 510, 1370 506, 1400 528 L 1600 534 L1600 566 L0 566 Z"
        />
        <path className="lake__shore" d="M1468 528 v-70 h-6 v70 z M1440 458 h62 l-8 -22 h-46 z" />

        <rect y="560" width="1600" height="340" fill="url(#lakeWater)" />
        <path d="M940 562 L1020 562 L1110 900 L850 900 Z" fill="url(#sunPath)" className="lake__glow" />

        <g className="lake__ripples">
          {Array.from({ length: 16 }, (_, i) => {
            const y = 580 + i * i * 1.25 + i * 6
            const w = 60 + i * 26
            return <rect key={i} x={980 - w / 2 + ((i * 53) % 40) - 20} y={y} width={w} height={1.6 + i * 0.12} rx="1" />
          })}
        </g>

        {/* near shore grass */}
        <path className="lake__near" d="M0 900 L0 820 C 120 800, 260 830, 380 812 C 520 792, 640 826, 760 830 L 760 900 Z" />
      </svg>

      <div className="lake__car">
        <span />
        <span />
      </div>
      <div className="lake__fog lake__fog--a" />
      <div className="lake__fog lake__fog--b" />
      <div className="lake__vignette" />
    </div>
  )
}
