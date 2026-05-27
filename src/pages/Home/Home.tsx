import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PageTransition } from '../../components/PageTransition'
import { HeroImage } from '../../components/HeroImage/HeroImage'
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
      <HeroImage height="full" alt="Söderqvist & Reuther — Stockholm">
        <div className="home-hero">
          <motion.span
            className="meta home-hero__eyebrow"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.4, ease } }}
          >
            Advokatbyrå · {firm.city} · Est. {firm.founded}
          </motion.span>

          <motion.h1
            className="home-hero__title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.55, ease } }}
          >
            <span className="home-hero__line">Söderqvist</span>
            <span className="home-hero__amp" aria-hidden>&amp;</span>
            <span className="home-hero__line">Reuther</span>
          </motion.h1>

          <motion.p
            className="home-hero__positioning"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.95, ease } }}
          >
            Counsel to private clients and closely-held enterprises since 1994.
          </motion.p>
        </div>
      </HeroImage>

      <section className="home shell">
        <div className="home__intro">
          <motion.div
            className="home__intro-col home__intro-col--left"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease }}
          >
            <span className="meta">An introduction</span>
            <p className="mono home__ref">Ref. SR · 1994 / 01</p>
          </motion.div>

          <motion.div
            className="home__intro-col home__intro-col--right read"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
          >
            <p>
              The firm conducts a focused practice in international arbitration,
              private wealth, corporate governance and cross-border regulatory advisory.
              Engagements are accepted by introduction and conducted with continuity.
            </p>
            <p>
              For a fuller account of how we work, see <Link to="/firm" className="home__inline">The Firm</Link>.
              To begin a conversation, see <Link to="/contact" className="home__inline">Contact</Link>.
            </p>
          </motion.div>
        </div>

        <nav className="home__entries" aria-label="Sections">
          <ul>
            {entries.map((entry, i) => (
              <motion.li
                key={entry.to}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.06, ease }}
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
