import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PageTransition } from '../../components/PageTransition'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { practices } from '../../data/firm'
import './Practice.css'

const ease = [0.22, 0.61, 0.36, 1] as const

export default function Practice() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Practice"
        title="A focused practice in four areas."
        lede="We act in matters where institutional memory, technical depth and a measured presence in the room are taken to be the same instrument."
      />

      <section className="practice shell">
        <ul className="practice__list">
          {practices.map((p, i) => (
            <motion.li
              key={p.slug}
              className="practice__item"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.05, ease }}
            >
              <div className="practice__num">
                <span className="mono">0{i + 1}</span>
              </div>

              <div className="practice__main">
                <h2 className="practice__name serif-display">
                  <Link to={`/practice/${p.slug}`}>{p.name}</Link>
                </h2>
                <p className="practice__short">{p.short}</p>
                <p className="practice__desc">{p.description}</p>
              </div>

              <div className="practice__aside">
                <span className="meta">Representative engagements</span>
                <ul className="practice__engagements">
                  {p.engagements.map(e => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
                <Link to={`/practice/${p.slug}`} className="practice__more">
                  <span>Read further</span>
                  <span aria-hidden className="practice__more-arrow">—&gt;</span>
                </Link>
              </div>
            </motion.li>
          ))}
        </ul>
      </section>
    </PageTransition>
  )
}
