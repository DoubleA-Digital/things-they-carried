import { Ink } from './HandwrittenAnnotation'

interface Props {
  number: string
  title: string
  id?: string
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
}

/** "01 / THE STORY" in stencil-style Oswald, then a large serif title with an ink underline. */
export function SectionHeading({ number, title, id, tone = 'light', align = 'left' }: Props) {
  // Ink goes under the last word only, so it never trails past a wrapped line.
  const cut = title.lastIndexOf(' ')
  const head = cut > 0 ? title.slice(0, cut + 1) : ''
  const last = cut > 0 ? title.slice(cut + 1) : title
  return (
    <header className={`section-heading section-heading--${tone} section-heading--${align}`} data-reveal>
      <p className="section-heading__number">{number}</p>
      <h2 id={id} className="section-heading__title">
        {head}
        <span className="underlined">
          {last}
          <Ink shape="underline" color={tone === 'dark' ? 'gold' : 'burgundy'} delay={250} />
        </span>
      </h2>
    </header>
  )
}
