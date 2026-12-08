import { Printer } from 'lucide-react'
import { buildWorksCited } from '../data/citations'
import { Rich } from '../lib/rich'
import { SectionHeading } from './SectionHeading'

const entries = buildWorksCited()

/** MLA 9 Works Cited: alphabetized, double-spaced, 0.5in hanging indents, printable on its own. */
export function WorksCited() {
  const print = () => {
    document.documentElement.classList.add('print-cites')
    const done = () => {
      document.documentElement.classList.remove('print-cites')
      window.removeEventListener('afterprint', done)
    }
    window.addEventListener('afterprint', done)
    window.print()
  }

  return (
    <section id="sources" className="section sources" aria-labelledby="sources-heading">
      <div className="wrap">
        <SectionHeading number="06 / SOURCES" title="Works Cited" id="sources-heading" />
        <div className="archive">
          <div className="archive__bar">
            <span className="archive__stamp">Archive copy</span>
            <button type="button" className="btn btn--ghost" onClick={print}>
              <Printer size={16} aria-hidden="true" /> Print Works Cited
            </button>
          </div>
          <div className="mla" id="works-cited">
            <p className="mla__title">Works Cited</p>
            {entries.map((e) => (
              <p key={e.id} className="mla__entry">
                <Rich text={e.mla} />
              </p>
            ))}
          </div>
          <p className="archive__note">
            Desk, journal, rucksack, record player, lake, and object drawings on this site are original illustrations made for this project.
            Historical photographs are public-domain or openly licensed images credited above and beneath each photo.
          </p>
        </div>
      </div>
    </section>
  )
}
