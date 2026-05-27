import { PageTransition } from '../../components/PageTransition'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { Logo } from '../../components/Logo/Logo'
import { firm } from '../../data/firm'
import './Legal.css'

export default function LegalNotice() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Legal · Notice"
        title="Legal notice."
        lede="Particulars of the firm, its regulation, and the terms on which this website is made available."
      />

      <section className="legal shell">
        <div className="legal__body">
          <h2>The firm</h2>
          <p>
            {firm.name} is a Swedish law firm conducting practice from offices at {firm.address.line1}, {firm.address.line2}. The firm is registered in Sweden and its partners are admitted as advokat to the {firm.regulator.replace(/^Member of the /, '')}.
          </p>

          <h2>Regulation</h2>
          <p>
            The professional conduct of the firm and its lawyers is governed by the Code of Conduct issued by the Swedish Bar Association (Sveriges advokatsamfund) and by applicable Swedish and European Union legislation. Complaints concerning the conduct of an advokat may be addressed to the Disciplinary Committee of the Swedish Bar Association.
          </p>

          <h2>Engagement of counsel</h2>
          <p>
            No solicitor–client or advokat–client relationship is established by the consultation of this website, by correspondence sent to the firm in advance of a formal engagement, or by the transmission of unsolicited materials. An engagement is established only upon a written confirmation issued by the firm and accepted by the prospective client.
          </p>

          <h2>Liability</h2>
          <p>
            The materials on this website are provided for general information only and do not constitute legal advice. The firm accepts no liability for any loss occasioned by the consultation of, or reliance upon, materials on this website. Visitors requiring legal advice are invited to address the firm by the channels described on the Contact page.
          </p>

          <h2>Copyright</h2>
          <p>
            The contents of this website, including text, marks and design elements, are © {firm.name}. All rights reserved.
          </p>

          <div className="legal__seal">
            <Logo mode="mark" tone="brass" size={32} />
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
