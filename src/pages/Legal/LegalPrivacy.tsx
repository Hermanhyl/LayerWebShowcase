import { PageTransition } from '../../components/PageTransition'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { Logo } from '../../components/Logo/Logo'
import { firm } from '../../data/firm'
import './Legal.css'

export default function LegalPrivacy() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Legal · Privacy"
        title="Privacy."
        lede="The firm handles personal data with the discretion that the underlying engagements require."
      />

      <section className="legal shell">
        <div className="legal__body">
          <h2>Controller</h2>
          <p>
            For the purposes of the General Data Protection Regulation (Regulation (EU) 2016/679), the controller of personal data processed in connection with the firm’s activities is {firm.name}, of {firm.address.line1}, {firm.address.line2}.
          </p>

          <h2>Purposes of processing</h2>
          <p>
            Personal data is processed by the firm only as is necessary for the provision of legal services, for compliance with the firm’s professional and statutory obligations (including anti-money-laundering and conflict-of-interest checks), and for the proper administration of client engagements.
          </p>

          <h2>Recipients</h2>
          <p>
            Personal data is not transmitted to third parties save where required by professional duty, by court order, or by applicable law, or where the engagement itself requires such transmission (for instance, to instructed counsel, to a tribunal, or to a counterparty in a matter being conducted on the client’s behalf).
          </p>

          <h2>Retention</h2>
          <p>
            Engagement files are retained for the period required by the firm’s professional obligations and by applicable Swedish legislation, after which they are securely destroyed in accordance with the firm’s records-retention policy.
          </p>

          <h2>Rights</h2>
          <p>
            Data subjects have such rights of access, rectification, erasure and restriction as are granted under the General Data Protection Regulation. Enquiries concerning the exercise of those rights may be addressed to the firm in writing.
          </p>

          <h2>Cookies</h2>
          <p>
            This website does not set non-essential cookies. No tracking or analytics service is employed.
          </p>

          <div className="legal__seal">
            <Logo mode="mark" tone="brass" size={32} />
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
