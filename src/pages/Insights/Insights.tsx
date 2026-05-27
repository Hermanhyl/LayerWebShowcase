import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PageTransition } from '../../components/PageTransition'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { insights } from '../../data/firm'
import './Insights.css'

const ease = [0.22, 0.61, 0.36, 1] as const

export default function Insights() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Insights"
        title="Notes, memoranda, and occasional commentary."
        lede="A small selection of the firm’s published reflections. We do not publish on a fixed schedule; we publish when there is something to be said."
      />

      <section className="insights shell">
        <ul className="insights__list">
          {insights.map((entry, i) => (
            <motion.li
              key={entry.slug}
              className="insights__item"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.05, ease }}
            >
              <Link to={`/insights/${entry.slug}`} className="insights__link">
                <div className="insights__row">
                  <span className="mono insights__date">{entry.date}</span>
                  <span className="meta insights__cat">{entry.category}</span>
                </div>
                <h2 className="insights__title serif-display">{entry.title}</h2>
                <p className="insights__summary">{entry.summary}</p>
                {entry.author && (
                  <span className="meta insights__author">{entry.author}</span>
                )}
              </Link>
            </motion.li>
          ))}
        </ul>
      </section>
    </PageTransition>
  )
}
