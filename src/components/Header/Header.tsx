import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { firm, nav } from '../../data/firm'
import { Clock } from '../Clock/Clock'
import './Header.css'

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => { setOpen(false) }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="site-header">
      <div className="site-header__inner shell">
        <Link to="/" className="wordmark" aria-label={`${firm.name} — home`}>
          <span className="wordmark__name">{firm.name}</span>
          <span className="wordmark__mark" aria-hidden />
          <span className="wordmark__descriptor">{firm.descriptor}</span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            {nav.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    'site-nav__link' + (isActive ? ' is-active' : '')
                  }
                  end={to === '/'}
                >
                  <span className="site-nav__label">{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__meta">
          <Clock city={firm.city} timezone={firm.timezone} />
        </div>

        <button
          type="button"
          className={'site-header__toggle' + (open ? ' is-open' : '')}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(v => !v)}
        >
          <span aria-hidden>{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      <hr className="site-header__rule" />

      <div
        id="mobile-nav"
        className={'mobile-nav' + (open ? ' is-open' : '')}
        aria-hidden={!open}
      >
        <ul className="mobile-nav__list">
          {nav.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  'mobile-nav__link' + (isActive ? ' is-active' : '')
                }
                end={to === '/'}
                tabIndex={open ? 0 : -1}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mobile-nav__meta">
          <Clock city={firm.city} timezone={firm.timezone} />
        </div>
      </div>
    </header>
  )
}
