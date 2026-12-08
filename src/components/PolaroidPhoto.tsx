import type { CSSProperties } from 'react'
import { imageById, shortCaptions } from '../data/citations'
import { useInView } from '../lib/motion'

interface Props {
  imageId: string
  /** Degrees of tilt for the placed-on-the-desk look. */
  tilt?: number
  tape?: boolean
  /** Override the manifest caption. */
  caption?: string
  className?: string
  variant?: 'polaroid' | 'print' | 'clipping'
  style?: CSSProperties
}

/**
 * An archival photo with a white Polaroid border, tape, and a source credit.
 * If the image is missing from the verified manifest, nothing renders — no broken images.
 */
export function PolaroidPhoto({ imageId, tilt = -2, tape = true, caption, className = '', variant = 'polaroid', style }: Props) {
  const img = imageById(imageId)
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.25 })
  if (!img) return null
  return (
    <figure
      ref={ref}
      className={`photo photo--${variant} ${inView ? 'is-placed' : ''} ${className}`}
      style={{ ...style, ['--tilt' as string]: `${tilt}deg` }}
    >
      {tape && <span className="tape tape--top" aria-hidden="true" />}
      <div className="photo__frame">
        <img
          src={img.file}
          alt={img.alt}
          title={img.caption}
          loading="lazy"
          decoding="async"
          width={img.width}
          height={img.height}
        />
      </div>
      <figcaption>
        <span className="photo__caption">{caption ?? shortCaptions[img.id] ?? img.caption}</span>
        <span className="photo__credit">{img.credit}</span>
      </figcaption>
    </figure>
  )
}
