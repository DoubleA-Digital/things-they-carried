import { analysisHeading, connection, passages } from '../data/analysis'
import { Prose } from '../lib/rich'
import { QuoteAnalysis } from '../components/QuoteAnalysis'
import { SectionHeading } from '../components/SectionHeading'

export function AnalysisSection() {
  return (
    <section id="analysis" className="section analysis-section" aria-labelledby="analysis-title">
      <div className="wrap">
        <SectionHeading number={analysisHeading.number} title={analysisHeading.title} id="analysis-title" />
        <p className="section-intro" data-reveal>
          Two passages that show how O’Brien writes about war — and how he refuses to make it comfortable. Each passage is followed by our analysis.
        </p>
      </div>

      <div className="wrap wrap--wide passages">
        {passages.map((p) => (
          <QuoteAnalysis key={p.id} passage={p} />
        ))}
      </div>

      <div className="wrap">
        <section id="connection" className="connect" aria-labelledby="connection-title">
          <h3 id="connection-title" className="connect__title" data-reveal>
            {connection.title}
          </h3>
          <div className="connect__poles" data-reveal>
            <div className="connect__pole">
              <span className="connect__pole-label">{connection.left.label}</span>
              <span className="connect__pole-line">{connection.left.line}</span>
            </div>
            <svg className="connect__thread" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
              <path d="M4 20 C 50 0, 80 40, 100 20 S 150 0, 196 20" pathLength={1} />
            </svg>
            <div className="connect__pole connect__pole--dark">
              <span className="connect__pole-label">{connection.right.label}</span>
              <span className="connect__pole-line">{connection.right.line}</span>
            </div>
          </div>
          {connection.paragraphs.map((p, i) => (
            <p key={i} className="connect__text" data-reveal>
              <Prose text={p} />
            </p>
          ))}
        </section>
      </div>
    </section>
  )
}
