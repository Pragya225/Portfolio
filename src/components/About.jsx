import React from 'react'

const HIGHLIGHTS = [
   { icon: '🎓', label: 'Education',  value: 'B.Tech CSE, JIIT — 8.2 CGPA' },
  { icon: '🏆', label: 'Competitions', value: 'EY Techathon 6.0 · TCS CodeVita' },
  { icon: '🤖', label: 'Focus Area',  value: 'ML / AI / Web Dev' },
  { icon: '📍', label: 'Location',   value: 'Noida, India' },
]

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div data-reveal className="about-grid">
          {/* Left — text */}
          <div className="about-text">
            <p className="section-label">About Me</p>
            <h2 className="section-heading">
              Turning <span>ideas</span> into<br />working software
            </h2>
            <p className="about-p">
              I'm a Computer Science undergraduate at Jaypee Institute of
              Information Technology (2023–2027), building at the intersection of
              Machine Learning and modern web development.
            </p>
            <p className="about-p">
              My journey began with DSA and problem solving
               and evolved into building end-to-end AI and web applications. 
               I value <strong> clean code</strong>, intuitive user experiences,
              and solutions that create measurable impact.
            </p>
            <p className="about-p">
              When I'm not shipping code, I'm exploring the latest in AI
              research, contributing to hackathons, or sharpening my DSA skills.
            </p>

            <div className="about-values">
              <span className="tag">Curious</span>
              <span className="tag">Fast Learner</span>
              <span className="tag">AI Builder</span>
            </div>
          </div>

          {/* Right — highlights grid */}
          <div className="about-highlights">
            {HIGHLIGHTS.map(({ icon, label, value }) => (
              <div className="highlight-card card" key={label}>
                <span className="hi-icon">{icon}</span>
                <div>
                  <p className="hi-label mono">{label}</p>
                  <p className="hi-value">{value}</p>
                </div>
              </div>
            ))}

            {/* Experience block */}
            <div className="experience-block card">
              <div className="experience-header">
                <div>
                  <p className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent-teal)', marginBottom: '0.3rem' }}>
                    EXPERIENCE
                  </p>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Virtual Intern</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Infosys Springboard 6.0
                  </p>
                </div>
                <span className="experience-badge mono">2025</span>
              </div>

              <ul className="experience-list">
                {[
                  'Built CNN for 8-class music instrument recognition on NSynth dataset',
                  'Achieved 96% validation accuracy with Mel-spectrogram preprocessing',
                  'Deployed production Streamlit app on Hugging Face with JSON/PDF exports',
                ].map((point, i) => (
                  <li key={i}>
                    <span>▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: start;
        }
        .about-p {
          font-size: 0.975rem;
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1.1rem;
        }
        .about-p strong { color: var(--text-primary); font-weight: 500; }
        .about-values {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 1.75rem;
        }

        .about-highlights {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .highlight-card {
          display: flex;
          align-items: flex-start;
          gap: 0.85rem;
          padding: 1rem 1.1rem;
        }
        .experience-block {
          grid-column: 1 / -1;
          padding: 1.4rem 1.35rem;
          margin-top: 1.5rem;
        }
        .experience-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .experience-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.45rem 0.9rem;
          border-radius: 999px;
          background: rgba(0, 217, 184, 0.08);
          color: var(--text-secondary);
          font-size: 0.75rem;
        }
        .experience-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 0.85rem;
        }
        .experience-list li {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
          color: var(--text-secondary);
          font-size: 0.92rem;
          line-height: 1.75;
        }
        .experience-list li span:first-child {
          color: var(--accent-teal);
          flex-shrink: 0;
          margin-top: 0.15rem;
        }
        .hi-icon { font-size: 1.3rem; line-height: 1; margin-top: 0.1rem; }
        .hi-label {
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 0.25rem;
        }
        .hi-value {
          font-size: 0.82rem;
          color: var(--text-primary);
          font-weight: 500;
        }

        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr; gap: 2.5rem; }
        }
        @media (max-width: 480px) {
          .about-highlights { grid-template-columns: 1fr; }
          .experience-block { grid-column: 1; }
        }
      `}</style>
    </section>
  )
}