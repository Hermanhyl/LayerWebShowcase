import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { firm, nav } from '../../data/firm'
import { Clock } from '../Clock/Clock'
import { Logo } from '../Logo/Logo'
import './Header.css'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  const overHero = location.pathname === '/'

  useEffect(() => { setOpen(false) }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const headerClass = [
    'site-header',
    overHero ? 'site-header--over' : 'site-header--solid',
    scrolled ? 'is-scrolled' : '',
    open ? 'is-menu-open' : '',
  ].filter(Boolean).join(' ')

  return (
    <header className={headerClass}>
      <div className="site-header__inner shell">
        <Link to="/" className="site-header__brand" aria-label={`${firm.name} — home`}>
          <Logo mode="lockup" tone="brass" size={28} animate />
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
                  <span aria-hidden className="site-nav__rule" />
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
          <span aria-hidden className="site-header__toggle-label">{open ? 'Close' : 'Menu'}</span>
          <span aria-hidden className="site-header__toggle-bars">
            <span /><span />
          </span>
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
