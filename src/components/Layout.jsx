import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import HoloTilt from './HoloTilt.jsx'
import IconLink from './IconLink.jsx'
import Starfield from './Starfield.jsx'
import { profile } from '../data/site.js'

const links = [
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Work' },
  { to: '/recruiter', label: 'Recruiter' },
  { to: '/contact', label: 'Contact' },
  { to: '/universe', label: 'Universe' },
  { to: '/stack', label: 'Stack' },
]

export default function Layout() {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const immersive = ['/', '/universe', '/stack'].includes(location.pathname)

  return (
    <div className={immersive ? 'site immersive' : 'site'}>
      <Starfield />
      <HoloTilt />
      <header className="header holo-panel">
        <span className="holo-scan" aria-hidden="true" />
        <span className="holo-sheen" aria-hidden="true" />
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          Bianca Miller
        </NavLink>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
          <div className="nav-social">
            <IconLink
              className="icon-btn"
              href={profile.github}
              icon="github"
              label="GitHub"
              external
            />
            <IconLink
              className="icon-btn"
              href={profile.linkedin}
              icon="linkedin"
              label="LinkedIn"
              external
            />
            <IconLink
              className="icon-btn"
              href={profile.cv}
              icon="cv"
              label="CV"
              download="Bianca-Miller-CV.pdf"
            />
            <Link className="nav-connect" to="/contact">
              Connect
            </Link>
          </div>
        </nav>
      </header>
      <main id="content">
        <Outlet />
      </main>
      <footer className="footer holo-panel">
        <span className="holo-scan" aria-hidden="true" />
        <span className="holo-sheen" aria-hidden="true" />
        <p>
          {profile.name} · {profile.role}
        </p>
        <p className="footer-links">
          <Link to="/contact">Connect</Link>
          <IconLink href={profile.linkedin} icon="linkedin" label="LinkedIn" external />
          <IconLink href={profile.github} icon="github" label="GitHub" external />
          <IconLink href={profile.cv} icon="cv" label="CV" download="Bianca-Miller-CV.pdf" />
        </p>
      </footer>
    </div>
  )
}
