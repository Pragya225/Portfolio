import React, { useEffect, useState } from 'react'

const ROLES = [
  'Aspiring Software Developer',
  'Problem Solver',
  'AI Enthusiast',
]

function useTypewriter(words, speed = 80, pause = 2000) {
  const [display, setDisplay]   = useState('')
  const [wordIdx, setWordIdx]   = useState(0)
  const [charIdx, setCharIdx]   = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    let timeout

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), speed)
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2)
    } else if (deleting && charIdx === 0) {
      setDeleting(false)
      setWordIdx(i => (i + 1) % words.length)
    }

    setDisplay(current.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, wordIdx, words, speed, pause])

  return display
}

export default function Hero() {
  const role = useTypewriter(ROLES)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="container hero-inner">
        {/* Left — text */}
        <div className={`hero-text ${visible ? 'visible' : ''}`}>
          <p className="hero-greeting mono">
            <span className="greeting-line" />
            Hello, world! I'm
          </p>

          <h1 className="hero-name">
            Pragya<span className="dot accent">.</span>
          </h1>

          <div className="hero-role">
            <span className="role-label mono">I build&nbsp;</span>
            <span className="role-typed accent">{role}</span>
            <span className="cursor accent">|</span>
          </div>

          <p className="hero-bio">
            CS undergraduate at JIIT '27 passionate about building{' '}
            <strong>intelligent, impactful software</strong>. From developing
            machine learning solutions to crafting responsive web applications,
            I turn ideas into real-world products.
          </p>

          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
              View My Work
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
              Get In Touch
            </button>
          </div>

          {/* Social row */}
          <div className="hero-socials">
            <a href="https://github.com/Pragya225" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/pragya-tyagi-b22581338" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="mailto:tyagipragya2005@gmail.com" className="social-link" aria-label="Email">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Right — decorative code card */}
        <div className={`hero-visual ${visible ? 'visible' : ''}`}>
          <div className="code-card">
            <div className="code-header">
              <span className="dot-red"  />
              <span className="dot-yel"  />
              <span className="dot-grn"  />
              <span className="code-title mono">pragya.py</span>
            </div>
            <pre className="code-body mono"><code>{`class Engineer:
    name    = "Pragya"
    degree  = "B.Tech CSE"
    college = "JIIT '27"
    cgpa    = 8.2

    skills = [
        "Machine Learning",
        "Frontend Development",
        "React",
        "JavaScript",
        "Python",
        "C++",
    ]

    def passion(self):
        return (
            "Build. Break."
            " Learn. Ship."
        )`}</code></pre>
          </div>

          {/* Floating badges */}
          <div className="float-badge badge-tl mono">Python</div>
          <div className="float-badge badge-br mono">React</div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-hint">
        <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>SCROLL</span>
        <div className="scroll-line" />
      </div>

      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-top: 5rem;
          position: relative;
          overflow: hidden;
        }
        .hero-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          padding: 4rem 0 3rem;
        }

        /* ---- Text side ---- */
        .hero-text {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s var(--ease-out), transform 0.8s var(--ease-out);
        }
        .hero-text.visible { opacity: 1; transform: translateY(0); }

        .hero-greeting {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
          letter-spacing: 0.04em;
        }
        .greeting-line {
          display: inline-block;
          width: 28px;
          height: 1px;
          background: var(--accent-teal);
        }

        .hero-name {
          font-size: clamp(3.5rem, 8vw, 6rem);
          line-height: 1;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, #e8ecf4 0%, #a0aac0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .dot { -webkit-text-fill-color: var(--accent-teal); }

        .hero-role {
          display: flex;
          align-items: baseline;
          gap: 0.3rem;
          font-size: clamp(1.1rem, 2.5vw, 1.4rem);
          margin-bottom: 1.75rem;
          height: 2rem;
        }
        .role-label {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .role-typed {
          font-family: var(--font-display);
          font-weight: 700;
        }
        .cursor {
          animation: blink 1s step-end infinite;
          font-weight: 100;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

        .hero-bio {
          max-width: 480px;
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.75;
          margin-bottom: 2rem;
        }
        .hero-bio strong { color: var(--text-primary); font-weight: 500; }

        .hero-cta {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2.5rem;
        }

        .hero-socials {
          display: flex;
          gap: 0.75rem;
        }
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          border: 1px solid var(--border);
          color: var(--text-secondary);
          transition: color 0.2s, border-color 0.2s, background 0.2s;
        }
        .social-link:hover {
          color: var(--accent-teal);
          border-color: var(--accent-teal);
          background: rgba(0,217,184,0.06);
        }

        /* ---- Visual side ---- */
        .hero-visual {
          position: relative;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.9s 0.25s var(--ease-out), transform 0.9s 0.25s var(--ease-out);
        }
        .hero-visual.visible { opacity: 1; transform: translateY(0); }

        .code-card {
          background: var(--bg-card);
          border: 1px solid var(--border-bright);
          border-radius: 14px;
          overflow: hidden;
          box-shadow: var(--card-shadow), 0 0 60px rgba(0,217,184,0.06);
        }
        .code-header {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.85rem 1.25rem;
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border);
        }
        .code-header span[class^='dot-'] {
          display: inline-block;
          width: 11px;
          height: 11px;
          border-radius: 50%;
        }
        .dot-red { background: #ff5f57; }
        .dot-yel { background: #febc2e; }
        .dot-grn { background: #28c840; }
        .code-title {
          margin-left: auto;
          font-size: 0.72rem;
          color: var(--text-muted);
        }
        .code-body {
          padding: 1.5rem;
          font-size: 0.82rem;
          line-height: 1.7;
          color: var(--text-secondary);
          white-space: pre;
          overflow-x: auto;
        }
        .code-body code {
          display: block;
        }

        .stat-row {
          display: flex;
          align-items: center;
          padding: 1rem 1.5rem;
          border-top: 1px solid var(--border);
          gap: 1rem;
        }
        .stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex: 1;
        }
        .stat-val {
          font-family: var(--font-display);
          font-size: 1.35rem;
          font-weight: 800;
        }
        .stat-label {
          font-size: 0.65rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
          letter-spacing: 0.05em;
          text-align: center;
        }
        .stat-divider {
          width: 1px;
          height: 30px;
          background: var(--border);
        }

        /* Float badges */
        .float-badge {
          position: absolute;
          padding: 0.4rem 0.85rem;
          border-radius: 30px;
          font-size: 0.7rem;
          letter-spacing: 0.05em;
          font-weight: 500;
          border: 1px solid rgba(0,217,184,0.3);
          background: rgba(0,217,184,0.07);
          color: var(--accent-teal);
          animation: floatBadge 4s ease-in-out infinite;
        }
        .badge-tl { top: -14px; left: -14px; animation-delay: 0s; }
        .badge-br { bottom: 30px; right: -20px; animation-delay: 2s; }
        @keyframes floatBadge {
          0%,100%{ transform: translateY(0); }
          50%    { transform: translateY(-6px); }
        }

        /* Scroll hint */
        .scroll-hint {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          opacity: 0.5;
        }
        .scroll-line {
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, var(--accent-teal), transparent);
          animation: scrollBob 2s ease-in-out infinite;
        }
        @keyframes scrollBob {
          0%,100%{ transform: scaleY(1); opacity: 0.5; }
          50%    { transform: scaleY(0.6); opacity: 1; }
        }

        /* Responsive */
        @media (max-width: 900px) {
          .hero-inner {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .hero-visual { order: -1; }
          .hero-bio { max-width: 100%; }
          .float-badge { display: none; }
          .scroll-hint { display: none; }
        }
      `}</style>
    </section>
  )
}