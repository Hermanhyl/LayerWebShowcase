import { motion } from 'framer-motion'
import { PageTransition } from '../../components/PageTransition'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { firm } from '../../data/firm'
import './Contact.css'

const ease = [0.22, 0.61, 0.36, 1] as const

export default function Contact() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Contact"
        title="By introduction, or by appointment."
        lede="We accept new instructions on the recommendation of a principal or an introducing professional. An initial conversation is arranged at the convenience of the parties."
      />

      <section className="contact shell">
        <div className="contact__grid">
          <motion.div
            className="contact__col"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="meta">Office</span>
            <p className="contact__addr">
              {firm.address.line1}<br />
              {firm.address.line2}<br />
              {firm.address.country}
            </p>
            <p className="mono contact__hours">{firm.hours}</p>
          </motion.div>

          <motion.div
            className="contact__col"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08, ease }}
          >
            <span className="meta">By telephone</span>
            <p className="contact__big">
              <a href={`tel:${firm.phone.replace(/\s+/g, '')}`}>{firm.phone}</a>
            </p>
            <p className="contact__note">
              The switchboard is answered Monday to Friday during office hours.
            </p>
          </motion.div>

          <motion.div
            className="contact__col"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16, ease }}
          >
            <span className="meta">In writing</span>
            <p className="contact__big">
              <a href={`mailto:${firm.email}`}>{firm.email}</a>
            </p>
            <p className="contact__note">
              Please do not transmit confidential or privileged information by unsecured email. We will provide secure
              channels on request once an introduction has been received.
            </p>
          </motion.div>

          <motion.div
            className="contact__col contact__col--wide"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.24, ease }}
          >
            <span className="meta">New instructions</span>
            <p className="contact__statement serif-display">
              New instructions are accepted by introduction or referral. Initial consultations are arranged by appointment.
            </p>
            <p className="contact__note">
              We do not maintain an enquiry form. The volume of new matters we accept each year is small; the
              method of contact is, deliberately, slower than would be possible.
            </p>
          </motion.div>
        </div>

        <motion.hr
          className="contact__rule"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.0, delay: 0.1, ease }}
          style={{ transformOrigin: 'left center' }}
        />

        <div className="contact__signoff">
          <span className="contact__signoff-dot" aria-hidden />
          <span className="mono">Stockholm · Sweden</span>
          <span className="mono contact__signoff-ref">{firm.reference}</span>
        </div>
      </section>
    </PageTransition>
  )
}
