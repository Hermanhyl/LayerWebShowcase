import { Link } from 'react-router-dom'
import { PageTransition } from '../../components/PageTransition'
import './NotFound.css'

export default function NotFound() {
  return (
    <PageTransition>
      <section className="notfound shell">
        <span className="meta">Error · 404</span>
        <h1 className="notfound__title serif-display">The page you requested is not in the file.</h1>
        <hr className="notfound__rule" />
        <p className="notfound__copy">
          The reference you followed leads to a document the firm does not hold. You may return to the{' '}
          <Link to="/">front door</Link>, consult the <Link to="/insights">index of publications</Link>, or write to the firm by way of <Link to="/contact">Contact</Link>.
        </p>
      </section>
    </PageTransition>
  )
}
