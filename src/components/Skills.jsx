import React from 'react'

const CORE_STACK = [
  { name: 'Python',           accent: '#1D9E75' },
  { name: 'React',            accent: '#378ADD' },
  { name: 'Machine Learning', accent: '#BA7517' },
]

const CATEGORIES = [
  {
    label: 'AI / ML',
    icon: '⬡',
    skills: ['TensorFlow', 'CNNs', 'NumPy', 'Pandas', 'Data Preprocessing'],
  },
  {
    label: 'Web Dev',
    icon: '◈',
    skills: ['HTML / CSS', 'React', 'REST APIs', 'Tailwind CSS', 'Vite'],
  },
  {
    label: 'Languages',
    icon: '{ }',
    skills: ['C++','Python', 'JavaScript'],
  },
  {
    label: 'Tools',
    icon: '⚙',
    skills: ['Git / GitHub', 'MySQL', 'Hugging Face', 'Groq API', 'Whisper (OpenAI)'],
  },
]

const ALL_SKILLS = [
  ...CORE_STACK.map(s => s.name),
  ...CATEGORIES.flatMap(c => c.skills),
]

export default function Skills() {
  return (
    <section className="section" id="skills" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">

        {/* Heading */}
        <div data-reveal style={{ marginBottom: '2rem' }}>
          <p className="section-label">Technical Skills</p>
          <h2 className="section-heading">
            What I <span>build</span> with
          </h2>
          {/* <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: '0.4rem 0 0' }}>
            Technologies I reach for when shipping real products.
          </p> */}
        </div>

        {/* Core Stack — larger featured chips */}
        <div data-reveal data-delay="1" className="core-row">
          {CORE_STACK.map(({ name, accent }) => (
            <span key={name} className="core-chip">
              <span className="core-dot" style={{ background: accent }} />
              {name}
            </span>
          ))}
        </div>

        {/* Category grid */}
        <div data-reveal data-delay="2" className="cat-grid">
          {CATEGORIES.map(({ label, icon, skills }) => (
            <div key={label} className="cat-block">
              <span className="cat-label mono">
                <span className="cat-icon">{icon}</span>
                {label}
              </span>
              <div className="tag-row">
                {skills.map(s => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Scrolling ticker */}
        <div data-reveal data-delay="3" className="ticker-wrap">
          <div className="ticker">
            {[...ALL_SKILLS, ...ALL_SKILLS].map((s, i) => (
              <span key={i} className="ticker-item mono">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        /* ── Core row ──────────────────────────────── */
        .core-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-bottom: 1.75rem;
        }
        .core-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 0.5rem 1.1rem;
          border-radius: 9999px;
          border: 1px solid var(--border);
          background: var(--bg-primary, #fff);
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
          cursor: default;
          transition: border-color 0.18s, background 0.18s, transform 0.18s;
          white-space: nowrap;
        }
        .core-chip:hover {
          border-color: var(--text-muted);
          background: var(--bg-secondary);
          transform: translateY(-2px);
        }
        .core-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* ── Category grid ──────────────────────────── */
        .cat-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
          gap: 1px;
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          background: var(--border);
          margin-bottom: 1.75rem;
        }
        .cat-block {
          background: var(--bg-secondary);
          padding: 1.1rem 1.2rem;
        }
        .cat-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.65rem;
          letter-spacing: 0.11em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 0.7rem;
        }
        .cat-icon {
          font-size: 0.8rem;
          opacity: 0.6;
        }
        .tag-row {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
        }
        .skill-tag {
          display: inline-flex;
          align-items: center;
          padding: 0.22rem 0.65rem;
          border-radius: 9999px;
          border: 1px solid var(--border);
          font-size: 0.76rem;
          color: var(--text-secondary);
          cursor: default;
          transition: color 0.15s, border-color 0.15s, background 0.15s;
          white-space: nowrap;
        }
        .skill-tag:hover {
          color: var(--text-primary);
          border-color: var(--text-muted);
          background: var(--bg-primary, rgba(255,255,255,0.04));
        }

        /* ── Ticker ─────────────────────────────────── */
        .ticker-wrap {
          overflow: hidden;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 0.5rem 0;
          mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
        }
        .ticker {
          display: flex;
          gap: 2rem;
          width: max-content;
          animation: tickerScroll 30s linear infinite;
        }
        .ticker-item {
          font-size: 0.68rem;
          color: var(--text-muted);
          letter-spacing: 0.09em;
          white-space: nowrap;
        }
        .ticker-item::before {
          content: '/ ';
          opacity: 0.4;
        }
        @keyframes tickerScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        /* ── Mobile ─────────────────────────────────── */
        @media (max-width: 600px) {
          .cat-grid { grid-template-columns: 1fr 1fr; }
          .core-chip { font-size: 0.83rem; padding: 0.45rem 0.9rem; }
        }
        @media (max-width: 380px) {
          .cat-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}