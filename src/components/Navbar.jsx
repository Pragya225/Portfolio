import React, { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'About',    href: '#about'    },
  { label: 'Skills',   href: '#skills'   },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact'  },
]

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false)
  const [menuOpen,     setMenuOpen]     = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      // Highlight active section
      const sections = ['about', 'skills', 'projects', 'contact']
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner container">
          {/* Logo */}
          <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <span className="logo-bracket mono">&lt;</span>
            <span className="logo-name">Pragya</span>
            <span className="logo-bracket mono">/&gt;</span>
          </a>

          {/* Desktop links */}
          <ul className="nav-links">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`nav-link ${activeSection === href.slice(1) ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, href)}
                >
                  <span className="link-num mono">0{NAV_LINKS.findIndex(l => l.href === href) + 1}.</span>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Resume CTA */}
          <a
            href={new URL('../assets/Pragya_FlowCV_Resume.pdf', import.meta.url).href}
            download
            className="btn btn-outline nav-resume"
          >
            <span>Resume</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </a>

          {/* Hamburger */}
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
          {NAV_LINKS.map(({ label, href }, i) => (
            <a
              key={href}
              href={href}
              className="mobile-link"
              style={{ animationDelay: `${i * 0.07}s` }}
              onClick={(e) => handleNavClick(e, href)}
            >
              <span className="mono" style={{ color: 'var(--accent-teal)', marginRight: '0.5rem', fontSize: '0.75rem' }}>0{i + 1}.</span>
              {label}
            </a>
          ))}
          <a href={new URL('../assets/Pragya_FlowCV_Resume.pdf', import.meta.url).href} download className="btn btn-outline" style={{ marginTop: '1.5rem', width: '100%', justifyContent: 'center' }}>
            Download Resume
          </a>
        </div>
      </nav>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 1.25rem 0;
          transition: background 0.3s, padding 0.3s, backdrop-filter 0.3s;
        }
        .navbar.scrolled {
          padding: 0.85rem 0;
          background: rgba(11, 14, 23, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border);
        }
        .nav-inner {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .nav-logo {
          font-family: var(--font-display);
          font-size: 1.15rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          gap: 0.1rem;
          text-decoration: none;
          white-space: nowrap;
        }
        .logo-bracket {
          color: var(--accent-teal);
          font-size: 0.95rem;
        }
        .logo-name {
          color: var(--text-primary);
          margin: 0 0.15rem;
        }
        .nav-links {
          list-style: none;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          margin-left: auto;
        }
        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.45rem 0.75rem;
          font-size: 0.875rem;
          font-weight: 400;
          color: var(--text-secondary);
          border-radius: 6px;
          transition: color 0.2s, background 0.2s;
          text-decoration: none;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--text-primary);
          background: rgba(255,255,255,0.04);
        }
        .nav-link.active {
          color: var(--accent-teal);
        }
        .link-num {
          font-size: 0.7rem;
          color: var(--accent-teal);
          opacity: 0.7;
        }
        .nav-resume {
          font-size: 0.78rem;
          padding: 0.5rem 1rem;
          margin-left: 0.5rem;
          white-space: nowrap;
        }
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          padding: 4px;
          margin-left: auto;
          background: none;
          border: none;
          cursor: pointer;
        }
        .hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: transform 0.3s, opacity 0.3s;
          transform-origin: center;
        }
        .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        .mobile-menu {
          display: none;
          flex-direction: column;
          padding: 1rem 1.5rem 2rem;
          background: rgba(11, 14, 23, 0.97);
          border-bottom: 1px solid var(--border);
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s var(--ease-out), padding 0.3s;
        }
        .mobile-menu.open {
          max-height: 500px;
        }
        .mobile-link {
          padding: 0.9rem 0;
          font-size: 1.1rem;
          font-weight: 500;
          color: var(--text-secondary);
          border-bottom: 1px solid var(--border);
          text-decoration: none;
          transition: color 0.2s;
          opacity: 0;
          animation: fadeIn 0.3s forwards;
        }
        .mobile-menu.open .mobile-link {
          opacity: 1;
        }
        .mobile-link:hover { color: var(--accent-teal); }

        @media (max-width: 768px) {
          .nav-links, .nav-resume { display: none; }
          .hamburger { display: flex; }
          .mobile-menu { display: flex; }
        }
      `}</style>
    </>
  )
}