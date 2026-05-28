import React, { useEffect } from 'react'
import Navbar    from './components/Navbar.jsx'
import Hero      from './components/Hero.jsx'
import About     from './components/About.jsx'
import Skills    from './components/Skills.jsx'
import Projects  from './components/Projects.jsx'
import Contact   from './components/Contact.jsx'
// import Footer    from './components/Footer.jsx'

// Minimal scroll-reveal using IntersectionObserver
// Sections that carry data-reveal will fade up on enter
function useScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function App() {
  useScrollReveal()

  return (
    <>
      {/* Ambient background blobs */}
      <div className="ambient" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
      </div>

      <Navbar />
      <main>
        <Hero />
      </main>
      <About />
      <Skills />
      <Projects />
      <Contact />
      <style>{`
        /* Ambient light blobs */
        .ambient {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.055;
        }
        .blob-1 {
          width: 600px; height: 600px;
          background: var(--accent-teal);
          top: -200px; left: -150px;
          animation: blobDrift 18s ease-in-out infinite alternate;
        }
        .blob-2 {
          width: 500px; height: 500px;
          background: var(--accent-blue);
          bottom: -150px; right: -100px;
          animation: blobDrift 22s ease-in-out infinite alternate-reverse;
        }
        @keyframes blobDrift {
          from { transform: translate(0, 0) scale(1); }
          to   { transform: translate(60px, 40px) scale(1.12); }
        }

        /* Scroll reveal base state */
        [data-reveal] {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.65s var(--ease-out), transform 0.65s var(--ease-out);
        }
        [data-reveal].revealed {
          opacity: 1;
          transform: translateY(0);
        }

        /* Stagger delays for child reveals */
        [data-reveal][data-delay="1"] { transition-delay: 0.1s; }
        [data-reveal][data-delay="2"] { transition-delay: 0.2s; }
        [data-reveal][data-delay="3"] { transition-delay: 0.3s; }
        [data-reveal][data-delay="4"] { transition-delay: 0.4s; }
        [data-reveal][data-delay="5"] { transition-delay: 0.5s; }

        main {
          position: relative;
          z-index: 1;
        }
      `}</style>
    </>
  )
}