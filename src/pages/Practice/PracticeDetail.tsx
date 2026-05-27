import { Link, useParams, Navigate } from 'react-router-dom'
import { PageTransition } from '../../components/PageTransition'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { practices } from '../../data/firm'
import './PracticeDetail.css'

export default function PracticeDetail() {
  const { slug } = useParams()
  const practice = practices.find(p => p.slug === slug)
  if (!practice) return <Navigate to="/practice" replace />

  const idx = practices.findIndex(p => p.slug === slug)
  const prev = practices[(idx - 1 + practices.length) % practices.length]
  const next = practices[(idx + 1) % practices.length]

  return (
    <PageTransition>
      <PageHeader
        eyebrow={`Practice · 0${idx + 1}`}
        title={practice.name}
        lede={practice.short}
      />

      <article className="practice-detail shell">
        <div className="practice-detail__body">
          <aside className="practice-detail__aside">
            <span className="meta">Representative engagements</span>
            <ul className="practice-detail__engagements">
              {practice.engagements.map(e => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </aside>

          <div className="practice-detail__copy read">
            <p>{practice.description}</p>
            <p>{practice.long}</p>
            <p>
              For an introduction to a partner whose work falls within this area, please see <Link to="/people">People</Link>, or write to the firm by way of <Link to="/contact">Contact</Link>.
            </p>
          </div>
        </div>

        <hr className="hairline practice-detail__rule" />

        <nav className="practice-detail__pager" aria-label="Practice areas">
          <Link to={`/practice/${prev.slug}`} className="practice-detail__pager-link">
            <span className="meta">Previous</span>
            <span className="serif-display">{prev.name}</span>
          </Link>
          <Link to="/practice" className="practice-detail__pager-back">
            <span className="meta">Index</span>
            <span className="serif-display">All practice areas</span>
          </Link>
          <Link to={`/practice/${next.slug}`} className="practice-detail__pager-link practice-detail__pager-link--next">
            <span className="meta">Next</span>
            <span className="serif-display">{next.name}</span>
          </Link>
        </nav>
      </article>
    </PageTransition>
  )
}
