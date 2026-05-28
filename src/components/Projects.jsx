import React, { useState, useEffect, useCallback } from 'react'
// ─────────────────────────────────────────────────────────────────
//  HOW TO ADD SCREENSHOTS
//  ─────────────────────────────────────────────────────────────────
//  Each project has a `gallery` array. Every item = one slide.
//  Set `src` to your image path, `caption` to what it shows.
//
//  Recommended image size: 1280×720px (16:9), .webp or .png
//  Place files in:  src/assets/projects/
//
//  Example (uncomment and edit):
//    src: new URL('../assets/projects/medscan-upload.webp', import.meta.url).href,
//
//  While src is null → placeholder tile shows on card + lightbox shows
//  a "screenshot coming soon" screen.
// ─────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: 'medscan',
    num: '01',
    title: 'MedScan',
    subtitle: 'AI Medical Image Analysis',
    status: 'Featured',
    accentRaw: '#1D9E75',
    accentBg: 'rgba(29,158,117,0.08)',
    accentBorder: 'rgba(29,158,117,0.22)',
    icon: 'stethoscope',
    stats: [
      { val: '<3s', label: 'inference time' },
      { val: '3',   label: 'disease categories' },
    ],
    pitch: 'Multi-model deep-learning platform diagnosing pneumonia, eye disease, and skin conditions with confidence scores and a downloadable PDF report.',
    problem: 'Medical misdiagnosis costs lives. Patients in tier-2 cities lack access to specialist radiologists, leading to delayed or incorrect diagnoses.',
    solution: 'Built a multi-model DL platform that analyses medical images in real time and returns a confidence-scored diagnosis — plus a downloadable PDF report — in under 3 seconds.',
    contribution: 'Sole developer — trained all DL models, built the React frontend, integrated Groq API chatbot, and implemented PDF generation end-to-end.',
    stack: ['Python', 'TensorFlow', 'React', 'Groq API', 'CSS'],
    gallery: [
      // SLIDE 1 – the main upload / home screen
      { src: new URL("../assets/medscanimg1.png", import.meta.url).href, caption: 'pneumonia diagnosis' },
      // SLIDE 2 – the AI result with confidence score
      { src: new URL("../assets/medscanimg2.png", import.meta.url).href, caption: 'eye disease diagnosis' },
      // SLIDE 3 – the PDF report or chatbot
      { src: new URL("../assets/medscanimg3.png", import.meta.url).href, caption: 'skin disease diagnosis' },
      {src: new URL("../assets/medscanimg4.png", import.meta.url).href, caption: 'AI chatbot for user queries and explanations' },
    ],
    links: { github: 'https://github.com/Pragya225/MEDSCAN', live: null },
  },
  {
    id: 'instrument-cnn',
    num: '02',
    title: 'Music Instrument Recognizer',
    subtitle: 'CNN Classification — Infosys Springboard',
    status: 'Internship',
    accentRaw: '#BA7517',
    accentBg: 'rgba(186,117,23,0.08)',
    accentBorder: 'rgba(186,117,23,0.22)',
    icon: 'music',
    stats: [
      { val: '96%', label: 'val accuracy' },
      { val: '8',   label: 'instrument classes' },
    ],
    pitch: 'Multi-task CNN on the NSynth dataset classifying instrument type, quality, and condition simultaneously. Deployed as a live Streamlit app.',
    problem: 'Automating music instrument identification from audio has applications in content tagging, education, and accessibility.',
    solution: 'Curated NSynth into a balanced 8-class dataset. Engineered Mel-spectrogram features and trained a multi-task CNN classifying type, quality, and condition simultaneously.',
    contribution: 'End-to-end ownership: data curation, feature engineering, model architecture, training pipeline, Streamlit deployment, and Hugging Face integration.',
    stack: ['Python', 'TensorFlow', 'CNNs', 'Streamlit', 'Hugging Face', 'NumPy'],
    gallery: [
      // SLIDE 1 – Mel-spectrogram visualisation
      { src: new URL("../assets/music1.png", import.meta.url).href, caption: 'Mel-spectrogram feature extraction from raw audio input' },
      // SLIDE 2 – Streamlit app prediction UI
      { src: new URL("../assets/music2.png", import.meta.url).href, caption: 'Streamlit app — predicted instrument class with confidence breakdown' },
      // SLIDE 3 – training accuracy / confusion matrix
      { src: new URL("../assets/music3.png", import.meta.url).href, caption: 'Training accuracy curve & confusion matrix (96% val accuracy)' },
    ],
    links: { github: 'https://github.com/Pragya225/Instrunet-AI', live: 'https://instrunet-ai-5kzjmzgibp4qgfsphwjhre.streamlit.app/' },
  },
  {
    id: 'video-summarizer',
    num: '03',
    title: 'AI Video Summarizer',
    subtitle: 'Multimodal Learning Tool',
    status: 'Project',
    accentRaw: '#378ADD',
    accentBg: 'rgba(55,138,221,0.08)',
    accentBorder: 'rgba(55,138,221,0.22)',
    icon: 'video',
    stats: [
      { val: '2×',   label: 'modalities (audio + visual)' },
      { val: 'Auto', label: 'quiz generation' },
    ],
    pitch: 'Ingests any YouTube video, transcribes via Whisper, analyses key frames, and uses LLMs to produce a structured summary and auto-graded quiz.',
    problem: 'Long-form educational videos are hard to consume efficiently. Students spend hours watching when they could learn the same in a fraction of the time.',
    solution: 'Built a multimodal pipeline: YouTube ingestion → Whisper transcription → frame extraction → LLM orchestration → structured summary + quiz, all in one UI.',
    contribution: 'Designed and built the full pipeline: ingestion, Whisper integration, frame extraction, LLM orchestration, and frontend UI.',
    stack: ['Python', 'Whisper', 'LLMs', 'OCR', 'React', 'REST APIs'],
    gallery: [
      // SLIDE 1 – paste YouTube URL input screen
      { src: new URL("../assets/video1.png", import.meta.url).href, caption: 'Input screen — paste any YouTube URL to begin processing' },
      // SLIDE 2 – generated structured summary
      { src: new URL("../assets/video2.png", import.meta.url).href, caption: 'LLM-generated structured summary with key timestamps' },
      // SLIDE 3 – auto-generated quiz
      { src: new URL("../assets/video3.png", import.meta.url).href, caption: 'Auto-generated quiz with multiple-choice questions for knowledge check' },
      // SLIDE 4 – frame extraction preview
      { src: new URL("../assets/video4.png", import.meta.url).href, caption: 'Extracted key frames and video analysis preview' },
      // SLIDE 5 – summary export / results
      { src: new URL("../assets/video5.png", import.meta.url).href, caption: 'Final summary and quiz result screen' },
    ],
    links: { github: 'https://github.com/Pragya225/AI_Video_Summarizer_Quiz_Generator', live: null },
  },
  {
    id: 'expense-tracker',
    num: '04',
    title: 'Expense Tracker',
    subtitle: 'Real-Time Finance Dashboard',
    status: 'Project',
    accentRaw: '#D85A30',
    accentBg: 'rgba(216,90,48,0.08)',
    accentBorder: 'rgba(216,90,48,0.22)',
    icon: 'chart-pie',
    stats: [
      { val: 'CRUD', label: 'persistent storage' },
      { val: '0$',   label: 'subscription needed' },
    ],
    pitch: 'Clean web app with a real-time dashboard, customizable expense categories, and JSON-based persistent storage. No subscription, no bloat.',
    problem: 'Most personal finance tools are bloated. People want a simple, fast way to log income/expenses and see financial health at a glance.',
    solution: 'A clean React web app with real-time dashboard, CRUD operations, customizable categories, and JSON-based persistent storage using React Hooks and Axios.',
    contribution: 'Full-stack development: UI design, component architecture, API integration, and state management.',
    stack: ['React', 'JavaScript', 'Axios', 'HTML', 'CSS'],
    gallery: [
      // SLIDE 1 – main dashboard with chart
      { src: new URL("../assets/expense1.png", import.meta.url).href, caption: 'Dashboard — income vs. expense breakdown with category chart' },
      // SLIDE 2 – add expense form
      { src: new URL("../assets/expense2.png", import.meta.url).href, caption: 'Add transaction form with custom category selector' },
      // SLIDE 3 – transaction history list
      { src: new URL("../assets/expense3.png", import.meta.url).href, caption: 'Transaction history with filter and delete controls' },
      // SLIDE 4 – category and budget overview
      { src: new URL("../assets/expense4.png", import.meta.url).href, caption: 'Category settings and budget summary view' },
    ],
    links: { github: 'https://github.com/Pragya225/ExpenseTracker', live: null },
  },
]

const STATUS_STYLE = {
  Featured:   { bg: 'rgba(29,158,117,0.1)',  color: '#0F6E56', border: 'rgba(29,158,117,0.28)' },
  Internship: { bg: 'rgba(186,117,23,0.1)',  color: '#854F0B', border: 'rgba(186,117,23,0.28)' },
  Project:    { bg: 'rgba(55,138,221,0.1)',  color: '#185FA5', border: 'rgba(55,138,221,0.28)' },
}

// ─────────────────────────────────────────────────────────────────
//  LIGHTBOX  —  full-viewport horizontal slider
// ─────────────────────────────────────────────────────────────────
function Lightbox({ project, startIndex, onClose }) {
  const [idx, setIdx] = useState(startIndex)
  const [dir, setDir] = useState(0)          // -1 = going back, 1 = going forward
  const [animating, setAnimating] = useState(false)
  const touchStartX = React.useRef(null)
  const slides = project.gallery
  const slide = slides[idx]
  const { accentRaw: accent } = project

  const go = useCallback((newIdx) => {
    if (animating) return
    setDir(newIdx > idx ? 1 : -1)
    setAnimating(true)
    setTimeout(() => {
      setIdx(newIdx)
      setAnimating(false)
    }, 260)
  }, [idx, animating])

  const prev = useCallback(() => go((idx - 1 + slides.length) % slides.length), [go, idx, slides.length])
  const next = useCallback(() => go((idx + 1) % slides.length),                  [go, idx, slides.length])

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape')      onClose()
      if (e.key === 'ArrowLeft')   prev()
      if (e.key === 'ArrowRight')  next()
    }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next])

  // touch / swipe
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd   = (e) => {
    if (touchStartX.current === null) return
    const delta = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(delta) > 50) delta > 0 ? next() : prev()
    touchStartX.current = null
  }

  return (
    <div
      className="lb-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} gallery`}
    >
      {/* ── Top bar ── */}
      <div className="lb-topbar" onClick={e => e.stopPropagation()}>
        <div className="lb-topbar-left">
          <div className="lb-dot-accent" style={{ background: accent }} />
          <span className="lb-proj-name">{project.title}</span>
          <span className="lb-sep">·</span>
          <span className="lb-counter mono">{idx + 1} / {slides.length}</span>
        </div>
        <button className="lb-close-btn" onClick={onClose} aria-label="Close lightbox">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
          <span className="lb-esc-hint mono">esc</span>
        </button>
      </div>

      {/* ── Slide area ── */}
      <div
        className="lb-stage"
        onClick={e => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Prev arrow */}
        {slides.length > 1 && (
          <button
            className="lb-nav lb-nav-prev"
            onClick={prev}
            disabled={animating}
            aria-label="Previous"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
        )}

        {/* Image / placeholder */}
        <div
          className={`lb-slide${animating ? (dir > 0 ? ' lb-exit-left' : ' lb-exit-right') : ''}`}
        >
          {slide.src ? (
            <img
              src={slide.src}
              alt={slide.caption}
              className="lb-image"
              draggable={false}
            />
          ) : (
            <div className="lb-ph" style={{ borderColor: `${accent}25` }}>
              <div className="lb-ph-inner" style={{ background: `${accent}08` }}>
                <ProjectIcon name={project.icon} color={accent} size={52} />
                <p className="lb-ph-name" style={{ color: accent }}>{project.title}</p>
                <p className="lb-ph-tag mono">Screenshot coming soon</p>
                <p className="lb-ph-desc">{slide.caption}</p>
              </div>
            </div>
          )}
        </div>

        {/* Next arrow */}
        {slides.length > 1 && (
          <button
            className="lb-nav lb-nav-next"
            onClick={next}
            disabled={animating}
            aria-label="Next"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        )}
      </div>

      {/* ── Bottom bar ── */}
      <div className="lb-bottombar" onClick={e => e.stopPropagation()}>
        <p className="lb-caption">{slide.caption}</p>
        {slides.length > 1 && (
          <div className="lb-pills">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`lb-pill${i === idx ? ' lb-pill-active' : ''}`}
                style={i === idx ? { background: accent, borderColor: accent } : {}}
                onClick={() => go(i)}
                aria-label={`Screenshot ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
//  PREVIEW TILE  (on the card itself)
// ─────────────────────────────────────────────────────────────────
function PreviewTile({ project, onOpen }) {
  const { accentRaw: accent } = project
  const firstSlide = project.gallery[0]

  return (
    <div className="proj-preview-wrap" onClick={onOpen} role="button" tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onOpen()}
      aria-label={`Open ${project.title} screenshots`}
    >
      {firstSlide.src ? (
        <img src={firstSlide.src} alt={`${project.title} preview`} className="proj-img" />
      ) : (
        <div className="preview-placeholder" style={{ borderColor: `${accent}22` }}>
          <div className="placeholder-inner" style={{ background: `${accent}0a` }}>
            <ProjectIcon name={project.icon} color={accent} size={26} />
            <span className="placeholder-label mono" style={{ color: accent }}>
              {project.gallery.length} screenshots
            </span>
          </div>
        </div>
      )}

      {/* Hover overlay hint */}
      <div className="preview-hover-hint" style={{ background: `${accent}cc` }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M1 6s4-4 11-4 11 4 11 4-4 4-11 4-11-4-11-4z"/>
          <circle cx="12" cy="6" r="2"/>
        </svg>
        <span style={{ color: '#fff', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.04em' }}>
          View {project.gallery.length} Screenshots
        </span>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
//  PROJECT CARD
// ─────────────────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const s = STATUS_STYLE[project.status]
  const { accentRaw: accent, accentBg, accentBorder } = project

  return (
    <>
      <article
        className="proj-card"
        data-reveal
        data-delay={String(index + 1)}
        style={{ '--accent': accent, '--accent-bg': accentBg, '--accent-border': accentBorder }}
      >
        <div className="proj-bar" style={{ background: accent }} />

        <div className="proj-head">
          <div className="proj-head-left">
            <span className="proj-num mono">{project.num}</span>
            <span className="proj-badge mono" style={{ background: s.bg, color: s.color, borderColor: s.border }}>
              {project.status}
            </span>
          </div>
          <div className="proj-icon-box" style={{ background: accentBg, borderColor: accentBorder }}>
            <ProjectIcon name={project.icon} color={accent} size={18} />
          </div>
        </div>

        <div className="proj-titles">
          <h3 className="proj-title">{project.title}</h3>
          <p className="proj-subtitle mono">{project.subtitle}</p>
        </div>

        <div className="proj-stats">
          {project.stats.map((st, i) => (
            <div key={i} className="stat-cell">
              <span className="stat-val" style={{ color: accent }}>{st.val}</span>
              <span className="stat-lbl mono">{st.label}</span>
            </div>
          ))}
        </div>

        {/* Clickable preview tile → opens lightbox */}
        <PreviewTile project={project} onOpen={() => setLightboxOpen(true)} />

        <p className="proj-pitch">{project.pitch}</p>

        <div className={`proj-detail${expanded ? ' open' : ''}`}>
          <div className="detail-inner">
            <div className="detail-block">
              <span className="detail-label mono" style={{ color: accent }}>▸ Problem</span>
              <p className="detail-text">{project.problem}</p>
            </div>
            <div className="detail-block">
              <span className="detail-label mono" style={{ color: accent }}>▸ Solution</span>
              <p className="detail-text">{project.solution}</p>
            </div>
            <div className="detail-block" style={{ background: accentBg, border: `1px solid ${accentBorder}`, borderRadius: '8px', padding: '0.85rem' }}>
              <span className="detail-label mono" style={{ color: accent }}>▸ My Contribution</span>
              <p className="detail-text">{project.contribution}</p>
            </div>
          </div>
        </div>

        <div className="proj-stack">
          {project.stack.map(t => <span key={t} className="tag">{t}</span>)}
        </div>

        <div className="proj-footer">
          <button className="btn btn-outline expand-btn" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Less ↑' : 'Details ↓'}
          </button>
          <div className="proj-links">
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noreferrer" className="proj-link" aria-label="GitHub">
                <GitHubIcon /> GitHub
              </a>
            )}
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noreferrer" className="proj-link proj-link-live" style={{ color: accent, borderColor: accentBorder }}>
                <ExternalIcon /> Live Demo
              </a>
            )}
          </div>
        </div>
      </article>

      {lightboxOpen && (
        <Lightbox project={project} startIndex={0} onClose={() => setLightboxOpen(false)} />
      )}
    </>
  )
}

// ─────────────────────────────────────────────────────────────────
//  SECTION
// ─────────────────────────────────────────────────────────────────
export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div data-reveal>
          <p className="section-label">Projects</p>
          <h2 className="section-heading">Things I've <span>built</span></h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', maxWidth: '500px', marginBottom: '3rem' }}>
            Real problems, thoughtful solutions, measurable impact.
            Click any preview to see screenshots. Click "Details" to see what I built.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>

        <div data-reveal style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a href="https://github.com/Pragya225" target="_blank" rel="noreferrer" className="btn btn-outline">
            <GitHubIcon /> See All on GitHub
          </a>
        </div>
      </div>

      <style>{`
        /* ── Grid ── */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }

        /* ── Card ── */
        .proj-card {
          background: var(--bg-primary, #fff);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          gap: 0;
          transition: border-color 0.25s, transform 0.25s var(--ease-out);
        }
        .proj-card:hover { border-color: var(--accent-border); transform: translateY(-3px); }
        .proj-bar { height: 3px; flex-shrink: 0; }

        .proj-head {
          display: flex; justify-content: space-between; align-items: center;
          padding: 1rem 1.25rem 0.6rem;
        }
        .proj-head-left { display: flex; align-items: center; gap: 0.6rem; }
        .proj-num { font-size: 0.65rem; letter-spacing: 0.1em; color: var(--text-muted); }
        .proj-badge {
          font-size: 0.62rem; padding: 0.18rem 0.55rem;
          border-radius: 99px; border: 1px solid; letter-spacing: 0.05em; font-weight: 500;
        }
        .proj-icon-box {
          width: 34px; height: 34px; border-radius: 8px; border: 1px solid;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }

        .proj-titles { padding: 0 1.25rem 0.85rem; }
        .proj-title { font-size: 1.1rem; font-weight: 800; line-height: 1.25; margin: 0 0 0.2rem; }
        .proj-subtitle { font-size: 0.72rem; color: var(--text-secondary); margin: 0; letter-spacing: 0.02em; }

        .proj-stats {
          display: grid; grid-template-columns: 1fr 1fr; gap: 1px;
          background: var(--border); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
        }
        .stat-cell { background: var(--bg-secondary); padding: 0.75rem 1.25rem; display: flex; flex-direction: column; gap: 3px; }
        .stat-val { font-size: 1.4rem; font-weight: 800; line-height: 1; letter-spacing: -0.02em; }
        .stat-lbl { font-size: 0.65rem; color: var(--text-muted); letter-spacing: 0.04em; }

        /* ── Preview tile ── */
        .proj-preview-wrap {
          position: relative;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          cursor: pointer;
          border-bottom: 1px solid var(--border);
        }
        .proj-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.4s var(--ease-out); }
        .proj-preview-wrap:hover .proj-img { transform: scale(1.03); }

        .preview-placeholder {
          width: 100%; height: 100%;
          border-top: 1px solid; border-bottom: none;
        }
        .placeholder-inner {
          width: 100%; height: 100%;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 8px;
        }
        .placeholder-label { font-size: 0.65rem; letter-spacing: 0.08em; opacity: 0.75; }

        /* Hover overlay on preview tile */
        .preview-hover-hint {
          position: absolute; inset: 0;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 8px;
          opacity: 0;
          transition: opacity 0.22s ease;
          backdrop-filter: blur(2px);
        }
        .proj-preview-wrap:hover .preview-hover-hint { opacity: 1; }

        .proj-pitch {
          font-size: 0.855rem; color: var(--text-secondary);
          line-height: 1.65; margin: 0; padding: 0.9rem 1.25rem 0;
        }

        /* ── Expandable ── */
        .proj-detail { max-height: 0; overflow: hidden; transition: max-height 0.45s var(--ease-out, cubic-bezier(0.23,1,0.32,1)); }
        .proj-detail.open { max-height: 600px; }
        .detail-inner { display: flex; flex-direction: column; gap: 0.85rem; padding: 0.9rem 1.25rem 0; }
        .detail-block { display: flex; flex-direction: column; gap: 0.35rem; }
        .detail-label { font-size: 0.65rem; letter-spacing: 0.1em; text-transform: uppercase; }
        .detail-text { font-size: 0.83rem; color: var(--text-secondary); line-height: 1.65; margin: 0; }

        .proj-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; padding: 0.9rem 1.25rem 0; }
        .proj-footer {
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 0.6rem;
          padding: 0.85rem 1.25rem 1rem;
          margin-top: 0.15rem;
          border-top: 1px solid var(--border);
        }
        .expand-btn { font-family: var(--font-mono); font-size: 0.72rem; padding: 0.38rem 0.8rem; }
        .proj-links { display: flex; gap: 0.6rem; }
        .proj-link {
          display: flex; align-items: center; gap: 0.35rem;
          font-family: var(--font-mono); font-size: 0.72rem;
          color: var(--text-secondary); padding: 0.35rem 0.7rem;
          border-radius: 6px; border: 1px solid var(--border);
          transition: color 0.18s, border-color 0.18s, background 0.18s;
        }
        .proj-link:hover { color: var(--accent-teal); border-color: var(--accent-teal); background: rgba(0,217,184,0.05); }

        /* ══════════════════════════════════════════
           FULL-VIEWPORT LIGHTBOX SLIDER
        ══════════════════════════════════════════ */
        .lb-backdrop {
          position: fixed; inset: 0; z-index: 9999;
          background: rgba(6, 6, 10, 0.96);
          display: grid;
          grid-template-rows: 52px 1fr 72px;
          animation: lbIn 0.22s ease;
        }
        @keyframes lbIn { from { opacity: 0 } to { opacity: 1 } }

        /* Top bar */
        .lb-topbar {
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 1.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          backdrop-filter: blur(12px);
        }
        .lb-topbar-left { display: flex; align-items: center; gap: 10px; }
        .lb-dot-accent { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .lb-proj-name { font-size: 0.88rem; font-weight: 600; color: rgba(255,255,255,0.9); }
        .lb-sep { color: rgba(255,255,255,0.2); font-size: 0.8rem; }
        .lb-counter { font-size: 0.65rem; color: rgba(255,255,255,0.35); letter-spacing: 0.12em; }
        .lb-close-btn {
          display: flex; align-items: center; gap: 7px;
          padding: 0.3rem 0.7rem; border-radius: 6px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.05);
          color: rgba(255,255,255,0.55); cursor: pointer;
          transition: background 0.15s, color 0.15s;
          font-size: 0;
        }
        .lb-close-btn:hover { background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.9); }
        .lb-esc-hint { font-size: 0.62rem; letter-spacing: 0.08em; color: inherit; }

        /* Stage — image + side arrows */
        .lb-stage {
          position: relative;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
          padding: 1.5rem 5rem;
        }

        /* The slide itself */
        .lb-slide {
          width: 100%; height: 100%;
          display: flex; align-items: center; justify-content: center;
          animation: lbSlideIn 0.26s cubic-bezier(0.23,1,0.32,1);
        }
        .lb-slide.lb-exit-left  { animation: lbExitLeft  0.26s cubic-bezier(0.23,1,0.32,1) forwards; }
        .lb-slide.lb-exit-right { animation: lbExitRight 0.26s cubic-bezier(0.23,1,0.32,1) forwards; }

        @keyframes lbSlideIn    { from { opacity: 0; transform: translateX(40px)  } to { opacity: 1; transform: translateX(0) } }
        @keyframes lbExitLeft   { from { opacity: 1; transform: translateX(0) }     to { opacity: 0; transform: translateX(-40px) } }
        @keyframes lbExitRight  { from { opacity: 1; transform: translateX(0) }     to { opacity: 0; transform: translateX(40px) } }

        .lb-image {
          max-width: 100%; max-height: 100%;
          width: auto; height: auto;
          object-fit: contain;
          border-radius: 8px;
          box-shadow: 0 32px 80px rgba(0,0,0,0.7);
          display: block;
          user-select: none;
        }

        /* Placeholder (no image yet) */
        .lb-ph {
          width: 100%; height: 100%;
          border: 1px dashed;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
        }
        .lb-ph-inner {
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 12px; padding: 3rem; text-align: center;
          width: 100%; height: 100%; border-radius: 12px;
        }
        .lb-ph-name  { font-size: 1.1rem; font-weight: 700; margin: 0; }
        .lb-ph-tag   { font-size: 0.68rem; color: rgba(255,255,255,0.3); letter-spacing: 0.1em; margin: 0; }
        .lb-ph-desc  { font-size: 0.82rem; color: rgba(255,255,255,0.45); margin: 0; max-width: 380px; line-height: 1.6; }

        /* Side nav arrows */
        .lb-nav {
          position: absolute; top: 50%; transform: translateY(-50%);
          width: 48px; height: 48px; border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.14);
          background: rgba(255,255,255,0.06);
          color: rgba(255,255,255,0.7);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; z-index: 2;
          transition: background 0.15s, color 0.15s, border-color 0.15s, transform 0.15s;
        }
        .lb-nav:hover {
          background: rgba(255,255,255,0.13);
          color: #fff; border-color: rgba(255,255,255,0.28);
        }
        .lb-nav:active { transform: translateY(-50%) scale(0.92); }
        .lb-nav:disabled { opacity: 0.3; pointer-events: none; }
        .lb-nav-prev { left: 1.25rem; }
        .lb-nav-next { right: 1.25rem; }

        /* Bottom bar */
        .lb-bottombar {
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 1.5rem;
          border-top: 1px solid rgba(255,255,255,0.07);
          gap: 1rem;
        }
        .lb-caption {
          font-size: 0.82rem; color: rgba(255,255,255,0.45);
          margin: 0; line-height: 1.5; flex: 1;
        }

        /* Pill nav */
        .lb-pills { display: flex; gap: 6px; flex-shrink: 0; }
        .lb-pill {
          width: 24px; height: 4px; border-radius: 99px;
          border: none; background: rgba(255,255,255,0.15);
          cursor: pointer; padding: 0;
          transition: background 0.2s, width 0.2s;
        }
        .lb-pill-active { width: 36px; }
        .lb-pill:not(.lb-pill-active):hover { background: rgba(255,255,255,0.3); }

        /* ── Responsive ── */
        @media (max-width: 700px) {
          .projects-grid { grid-template-columns: 1fr; }
          .lb-stage { padding: 1rem 3.5rem; }
          .lb-nav { width: 38px; height: 38px; }
          .lb-nav-prev { left: 0.5rem; }
          .lb-nav-next { right: 0.5rem; }
          .lb-bottombar { flex-direction: column; align-items: flex-start; gap: 0.5rem; padding: 0.6rem 1rem; }
        }
      `}</style>
    </section>
  )
}

/* ── Inline icon helpers ── */
function ProjectIcon({ name, color, size = 18 }) {
  const s = { width: size, height: size, stroke: color, strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (name === 'stethoscope') return (
    <svg viewBox="0 0 24 24" {...s} aria-hidden="true">
      <path d="M4.8 2.3A.3.3 0 105 2H4a2 2 0 00-2 2v5a6 6 0 006 6 6 6 0 006-6V4a2 2 0 00-2-2h-1a.2.2 0 10.3.3"/>
      <path d="M8 15v1a6 6 0 006 6 6 6 0 006-6v-4"/><circle cx="20" cy="10" r="2"/>
    </svg>
  )
  if (name === 'music') return (
    <svg viewBox="0 0 24 24" {...s} aria-hidden="true">
      <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
    </svg>
  )
  if (name === 'video') return (
    <svg viewBox="0 0 24 24" {...s} aria-hidden="true">
      <path d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14"/>
      <rect x="1" y="6" width="15" height="12" rx="2"/>
    </svg>
  )
  if (name === 'chart-pie') return (
    <svg viewBox="0 0 24 24" {...s} aria-hidden="true">
      <path d="M21.21 15.89A10 10 0 118 2.83"/><path d="M22 12A10 10 0 0012 2v10z"/>
    </svg>
  )
  return null
}

function GitHubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
      <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  )
}