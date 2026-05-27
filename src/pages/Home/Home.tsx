import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PageTransition } from '../../components/PageTransition'
import { firm } from '../../data/firm'
import './Home.css'

const entries = [
  { to: '/firm', label: 'The Firm', meta: '01' },
  { to: '/practice', label: 'Practice', meta: '02' },
  { to: '/people', label: 'People', meta: '03' },
  { to: '/insights', label: 'Insights', meta: '04' },
  { to: '/contact', label: 'Contact', meta: '05' },
]

const ease = [0.22, 0.61, 0.36, 1] as const

export default function Home() {
  return (
    <PageTransition>
      <section className="home shell">
        <div className="home__top">
          <motion.span
            className="meta home__eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.15, ease } }}
          >
            Advokatbyrå · {firm.city} · Est. {firm.founded}
          </motion.span>
        </div>

        <motion.h1
          className="home__wordmark serif-display"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.25, ease } }}
        >
          <span>Söderqvist</span>
          <span className="home__amp" aria-hidden>&amp;</span>
          <span>Reuther</span>
        </motion.h1>

        <motion.hr
          className="home__rule"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1, transition: { duration: 0.9, delay: 0.45, ease } }}
          style={{ transformOrigin: 'left center' }}
        />

        <motion.p
          className="home__positioning serif-display"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.65, ease } }}
        >
          Counsel to private clients and closely-held enterprises since 1994.
        </motion.p>

        <motion.div
          className="home__orientation read"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.85, ease } }}
        >
          <p>
            The firm conducts a focused practice in international arbitration, private wealth, corporate
            governance and cross-border regulatory advisory. Engagements are accepted by introduction and
            conducted with continuity.
          </p>
          <p>
            For a fuller account of how we work, see The Firm. To begin a conversation, see Contact.
          </p>
        </motion.div>

        <nav className="home__entries" aria-label="Sections">
          <ul>
            {entries.map((entry, i) => (
              <motion.li
                key={entry.to}
                initial={{ opacity: 0, y: 6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: 1.0 + i * 0.07, ease },
                }}
              >
                <Link to={entry.to} className="home__entry">
                  <span className="mono home__entry-num">{entry.meta}</span>
                  <span className="serif-display home__entry-label">{entry.label}</span>
                  <span className="home__entry-arrow" aria-hidden>—&gt;</span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>
      </section>
    </PageTransition>
  )
}
