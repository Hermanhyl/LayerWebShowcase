import { motion } from 'framer-motion'
import { PageTransition } from '../../components/PageTransition'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { firm, milestones } from '../../data/firm'
import './Firm.css'

const ease = [0.22, 0.61, 0.36, 1] as const

export default function Firm() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="The Firm"
        title="A small practice, conducted with continuity."
        lede="Söderqvist & Reuther was established in Stockholm in 1994. The firm has remained, by deliberate choice, the size at which the principal handling a matter is also the principal who answered the telephone."
      />

      <section className="firm shell">
        <div className="firm__body">
          <div className="firm__col firm__col--narrow">
            <span className="meta">On the practice</span>
          </div>
          <div className="firm__col firm__col--wide read firm__copy">
            <p>
              We act for principals, families and the boards of closely-held enterprises. The work is
              concentrated in international arbitration, private wealth, corporate governance, and
              cross-border regulatory advisory. We do not maintain practice areas outside this band, and we
              decline more matters than we accept.
            </p>
            <p>
              The firm is retained, in most of our long-running engagements, on a standing basis. This is the
              arrangement that has, in our experience, produced work worth doing — work in which the firm’s
              role is continuous, the institutional memory is intact, and the principal speaks with the same
              counsel year after year.
            </p>
            <p>
              We have never advertised. We have, occasionally, been written about. The two facts are related.
            </p>
          </div>
        </div>

        <hr className="hairline firm__divider" />

        <motion.figure
          className="firm__quote"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease }}
        >
          <blockquote>
            <p>
              <span className="firm__quote-mark" aria-hidden>“</span>The
              measure of counsel is not the cleverness of the documents but the durability of the
              arrangements they record.
            </p>
          </blockquote>
          <figcaption className="meta">Henrik Söderqvist · Founding Partner</figcaption>
        </motion.figure>

        <hr className="hairline firm__divider" />

        <div className="firm__body">
          <div className="firm__col firm__col--narrow">
            <span className="meta">How we work</span>
          </div>
          <div className="firm__col firm__col--wide read firm__copy">
            <p>
              Our preference is for engagements that begin earlier than a counterparty would expect — a
              constitutional question, an arbitration that has not yet been notified, a succession planned a
              decade in advance. The work is, by the time it becomes visible, largely a matter of recording
              decisions that have already been taken with care.
            </p>
            <p>
              We accept new principals by introduction. We do not co-brand with institutions, we do not
              accept matters on contingency, and we do not publish client lists. Discretion is not a marketing
              position; it is the medium in which the practice is conducted.
            </p>
          </div>
        </div>

        <hr className="hairline firm__divider" />

        <section className="firm__milestones">
          <div className="firm__body">
            <div className="firm__col firm__col--narrow">
              <span className="meta">Milestones</span>
              <p className="mono firm__since">Since {firm.founded}</p>
            </div>
            <div className="firm__col firm__col--wide">
              <ul className="firm__milestones-list">
                {milestones.map((m, i) => (
                  <motion.li
                    key={m.year}
                    className="firm__milestone"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.55, delay: i * 0.06, ease }}
                  >
                    <span className="mono firm__milestone-year">{m.year}</span>
                    <span className="firm__milestone-text">{m.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </section>
    </PageTransition>
  )
}
