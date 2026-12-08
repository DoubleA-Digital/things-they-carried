import { discussion } from '../data/reflections'
import { Ink } from './HandwrittenAnnotation'
import { useInView } from '../lib/motion'

/** A full-screen pause for the class discussion question. */
export function DiscussionSection() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.45 })
  let underlineIndex = 0
  return (
    <section id="question" className="question" aria-labelledby="question-title">
      <div ref={ref} className={`question__inner ${inView ? 'is-in' : ''}`}>
        <p className="question__eyebrow">{discussion.eyebrow}</p>
        <h3 id="question-title" className="question__text">
          {discussion.parts.map((p, i) =>
            p.underline ? (
              <span key={i} className="underlined">
                {p.text}
                <Ink shape="underline" color="gold" drawn={inView} delay={900 + underlineIndex++ * 500} />
              </span>
            ) : (
              <span key={i}>{p.text}</span>
            ),
          )}
        </h3>
        <p className="question__context">{discussion.context}</p>
        <p className="question__label">{discussion.label}</p>
      </div>
    </section>
  )
}
