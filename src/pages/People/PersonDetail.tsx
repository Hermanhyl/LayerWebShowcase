import { Link, useParams, Navigate } from 'react-router-dom'
import { PageTransition } from '../../components/PageTransition'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { Monogram } from '../../components/Monogram/Monogram'
import { firm, partners } from '../../data/firm'
import './PersonDetail.css'

const variants = ['a', 'b', 'c', 'd'] as const

export default function PersonDetail() {
  const { slug } = useParams()
  const idx = partners.findIndex(p => p.slug === slug)
  const person = idx >= 0 ? partners[idx] : null

  if (!person) return <Navigate to="/people" replace />

  const next = partners[(idx + 1) % partners.length]

  return (
    <PageTransition>
      <PageHeader
        eyebrow={`People · ${person.role}`}
        title={person.name}
        lede={person.short}
      />

      <article className="person shell">
        <div className="person__body">
          <aside className="person__aside">
            <Monogram initials={person.initials} variant={variants[idx % 4]} />
            <dl className="person__facts">
              <div>
                <dt className="meta">Qualifications</dt>
                {person.qualifications.map(q => (
                  <dd key={q}>{q}</dd>
                ))}
              </div>
              <div>
                <dt className="meta">Languages</dt>
                <dd>{person.languages.join(' · ')}</dd>
              </div>
              <div>
                <dt className="meta">Office</dt>
                <dd>{firm.address.line1}<br />{firm.address.line2}</dd>
              </div>
              <div>
                <dt className="meta">Contact</dt>
                <dd>
                  <a href={`mailto:${firm.email}?subject=${encodeURIComponent('Introduction · ' + person.name)}`} className="person__email">
                    By introduction
                  </a>
                </dd>
              </div>
            </dl>
          </aside>

          <div className="person__copy read">
            <p>{person.bio}</p>
            <p>
              The work is conducted on a standing basis. New principals are accepted by introduction or
              referral; an initial conversation is arranged at the convenience of the parties.
            </p>
            <p>
              For the wider practice, see <Link to="/practice">Practice</Link>. To begin a conversation, see{' '}
              <Link to="/contact">Contact</Link>.
            </p>
          </div>
        </div>

        <hr className="hairline person__rule" />

        <nav className="person__pager" aria-label="People">
          <Link to="/people" className="person__pager-back">
            <span className="meta">Index</span>
            <span className="serif-display">All people</span>
          </Link>
          <Link to={`/people/${next.slug}`} className="person__pager-next">
            <span className="meta">Next</span>
            <span className="serif-display">{next.name}</span>
          </Link>
        </nav>
      </article>
    </PageTransition>
  )
}
