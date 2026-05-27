import { Link } from 'react-router-dom'
import { firm } from '../../data/firm'
import { Logo } from '../Logo/Logo'
import './Footer.css'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <hr className="site-footer__top-rule" />

      <div className="site-footer__lockup shell">
        <Logo mode="lockup" tone="brass" size={36} />
      </div>

      <div className="site-footer__inner shell">
        <div className="site-footer__col">
          <span className="meta">Registered office</span>
          <p className="site-footer__addr">
            {firm.address.line1}<br />
            {firm.address.line2}<br />
            {firm.address.country}
          </p>
        </div>

        <div className="site-footer__col">
          <span className="meta">Regulator</span>
          <p className="site-footer__addr">{firm.regulator}</p>
        </div>

        <div className="site-footer__col">
          <span className="meta">Information</span>
          <ul className="site-footer__list">
            <li><Link to="/legal/notice">Legal notice</Link></li>
            <li><Link to="/legal/privacy">Privacy</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="site-footer__col site-footer__col--right">
          <span className="meta">Confidentiality</span>
          <p className="site-footer__addr">
            Communications with the firm are privileged. Please do not transmit confidential information by unsecured channel.
          </p>
        </div>
      </div>

      <div className="site-footer__band shell">
        <span className="mono">© {year} · {firm.name}</span>
        <span className="mono site-footer__ref">{firm.reference}</span>
      </div>
    </footer>
  )
}
