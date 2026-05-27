import { Link, useParams, Navigate } from 'react-router-dom'
import { PageTransition } from '../../components/PageTransition'
import { insights } from '../../data/firm'
import './InsightDetail.css'

export default function InsightDetail() {
  const { slug } = useParams()
  const idx = insights.findIndex(p => p.slug === slug)
  const entry = idx >= 0 ? insights[idx] : null
  if (!entry) return <Navigate to="/insights" replace />

  const body = entry.body && entry.body.length > 0
    ? entry.body
    : [
        'This note is forthcoming. The firm publishes infrequently and only when there is something to be said; the present entry is a placeholder for a memorandum that will be issued in due course.',
        'In the meantime, the index of recent publications, and the longer note presently in circulation, may be consulted.',
      ]

  return (
    <PageTransition>
      <article className="insight">
        <header className="insight__head shell">
          <div className="insight__meta">
            <span className="mono insight__date">{entry.dateLong}</span>
            <span className="meta insight__cat">{entry.category}</span>
            {entry.author && <span className="meta insight__author">{entry.author}</span>}
          </div>

          <h1 className="insight__title serif-display">{entry.title}</h1>

          <hr className="hairline insight__rule" />

          <p className="insight__lede serif-display">{entry.summary}</p>
        </header>

        <div className="insight__body shell">
          <div className="insight__column read">
            {body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            <p className="insight__signoff">
              <span aria-hidden className="insight__signoff-dot" /> S&amp;R
            </p>
          </div>
        </div>

        <footer className="insight__foot shell">
          <hr className="hairline" />
          <div className="insight__pager">
            <Link to="/insights" className="insight__back">
              <span className="meta">Index</span>
              <span className="serif-display">All publications</span>
            </Link>
            {idx + 1 < insights.length && (
              <Link to={`/insights/${insights[idx + 1].slug}`} className="insight__next">
                <span className="meta">Next</span>
                <span className="serif-display">{insights[idx + 1].title}</span>
              </Link>
            )}
          </div>
        </footer>
      </article>
    </PageTransition>
  )
}
