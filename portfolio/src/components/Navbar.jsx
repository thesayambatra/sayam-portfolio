import { useEffect, useState } from 'react'
import './Navbar.css'

const links = [
  { label: 'Work',       href: 'editing' },
  { label: 'Growth',     href: 'growth' },
  { label: 'About',      href: 'about' },
  { label: 'Impact',     href: 'impact' },
  { label: 'Experience', href: 'experience' },
  { label: 'Services',   href: 'services' },
  { label: 'Channels',   href: 'channels' },
]

const RESUME = 'https://drive.google.com/uc?export=download&id=1gIQGyCp6sKGjEpqe2Lj_Oyiyac1gRxTW'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled || open ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#hero" className="nav-logo">Sayam<span>.</span></a>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={`#${l.href}`} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
          <li className="nav-links-resume">
            <a href={RESUME} target="_blank" rel="noreferrer">Download resume</a>
          </li>
        </ul>

        <div className="nav-cta-wrap">
          <a href={RESUME} target="_blank" rel="noreferrer" className="nav-resume">Resume</a>
          <a href="#contact" className="nav-cta">
            Contact Me <span className="nav-cta-ic" aria-hidden="true">↗</span>
          </a>
        </div>

        <button
          className={`nav-toggle ${open ? 'is-open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span /><span />
        </button>
      </div>
    </nav>
  )
}
