import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PageTransition } from '../../components/PageTransition'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { Monogram } from '../../components/Monogram/Monogram'
import { partners } from '../../data/firm'
import './People.css'

const ease = [0.22, 0.61, 0.36, 1] as const
const variants = ['a', 'b', 'c', 'd'] as const

export default function People() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="People"
        title="Partners and counsel."
        lede="The firm is led by two partners, a corporate-governance partner, and of-counsel — a deliberately small group, retained on a standing basis by the principals they serve."
      />

      <section className="people shell">
        <ul className="people__list">
          {partners.map((p, i) => {
            const align = i % 2 === 0 ? 'left' : 'right'
            return (
              <motion.li
                key={p.slug}
                className={`people__item people__item--${align}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: i * 0.05, ease }}
              >
                <div className="people__portrait">
                  <Monogram initials={p.initials} variant={variants[i % 4]} />
                  <span className="mono people__plate">No. 0{i + 1}</span>
                </div>

                <div className="people__body">
                  <span className="meta people__role">{p.role}</span>
                  <h2 className="people__name serif-display">
                    <Link to={`/people/${p.slug}`}>{p.name}</Link>
                  </h2>

                  <p className="people__short">{p.short}</p>
                  <p className="people__bio">{p.bio}</p>

                  <dl className="people__facts">
                    <div>
                      <dt className="meta">Qualifications</dt>
                      <dd>
                        {p.qualifications.map((q, j) => (
                          <span key={q}>
                            {q}{j < p.qualifications.length - 1 ? ' · ' : ''}
                          </span>
                        ))}
                      </dd>
                    </div>
                    <div>
                      <dt className="meta">Languages</dt>
                      <dd>{p.languages.join(' · ')}</dd>
                    </div>
                    <div>
                      <dt className="meta">Contact</dt>
                      <dd>
                        <Link to={`/people/${p.slug}`} className="people__intro">
                          By introduction
                        </Link>
                      </dd>
                    </div>
                  </dl>
                </div>
              </motion.li>
            )
          })}
        </ul>
      </section>
    </PageTransition>
  )
}
