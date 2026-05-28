import React, { useState } from 'react'

const CONTACT_LINKS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/>
      </svg>
    ),
    label: 'Email',
    value: 'tyagipragya2005@gmail.com',
    href: 'mailto:tyagipragya2005@gmail.com',
    copyable: true,
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    label: 'LinkedIn',
    value: 'pragya-tyagi-b22581338',
    href: 'https://www.linkedin.com/in/pragya-tyagi-b22581338',
    copyable: false,
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    ),
    label: 'GitHub',
    value: 'github.com/Pragya225',
    href: 'https://github.com/Pragya225',
    copyable: false,
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.12 1.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    label: 'Phone',
    value: '+91 090451 67796',
    href: 'tel:+919045167796',
    copyable: true,
  },
]

export default function Contact() {
  const [copied, setCopied] = useState(null)

  const copy = (value, label) => {
    navigator.clipboard.writeText(value)
    setCopied(label)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="footer-text">
            <h3 className="footer-heading">Get in Touch</h3>
            <p className="footer-description">
              Open to internships, collaborations, and interesting projects.
            </p>
          </div>

          <div className="contact-links-footer">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="contact-link-footer"
              >
                <span className="cc-icon">{link.icon}</span>
                <div className="cc-text">
                  <p className="cc-value">{link.value}</p>
                </div>
                {link.copyable && (
                  <button
                    className="copy-btn"
                    title="Copy"
                    onClick={(e) => { e.preventDefault(); copy(link.value, link.label) }}
                  >
                    {copied === link.label ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-teal)" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
                      </svg>
                    )}
                  </button>
                )}
              </a>
            ))}
          </div>

          <div className="footer-bottom">
            <p className="footer-credit">
              Designed & built by <span className="highlight">Pragya Tyagi</span> © 2026
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border);
          padding: 3rem 0;
          margin-top: 2rem;
        }

        .footer-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .footer-text {
          text-align: center;
        }

        .footer-heading {
          font-size: 1.3rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }

        .footer-description {
          font-size: 0.9rem;
          color: var(--text-secondary);
          max-width: 500px;
          margin: 0 auto;
        }

        .contact-links-footer {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1.5rem;
          padding: 0 1rem;
        }

        .contact-link-footer {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.65rem 1.25rem;
          border-radius: 8px;
          background: var(--bg-primary);
          border: 1px solid var(--border);
          text-decoration: none;
          transition: all 0.25s;
        }

        .contact-link-footer:hover {
          border-color: var(--accent-teal);
          transform: translateY(-2px);
        }

        .contact-link-footer .cc-icon {
          color: var(--accent-teal);
          display: flex;
          flex-shrink: 0;
        }

        .contact-link-footer .cc-text {
          display: flex;
          align-items: center;
        }

        .contact-link-footer .cc-value {
          font-size: 0.85rem;
          color: var(--text-primary);
          white-space: nowrap;
        }

        .contact-link-footer .copy-btn {
          padding: 0.3rem;
          border-radius: 4px;
          color: var(--text-muted);
          background: transparent;
          border: none;
          cursor: pointer;
          transition: color 0.2s, background 0.2s;
          flex-shrink: 0;
          margin-left: 0.5rem;
        }

        .contact-link-footer .copy-btn:hover {
          color: var(--accent-teal);
          background: rgba(0,217,184,0.08);
        }

        .footer-bottom {
          text-align: center;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border);
        }

        .footer-credit {
          font-size: 0.75rem;
          color: var(--text-muted);
          letter-spacing: 0.02em;
        }

        .footer-credit .highlight {
          color: var(--text-primary);
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .footer {
            padding: 2rem 0;
            margin-top: 1.5rem;
          }

          .footer-content {
            gap: 1.5rem;
          }

          .contact-links-footer {
            gap: 1rem;
            padding: 0 0.5rem;
          }

          .contact-link-footer {
            padding: 0.55rem 1rem;
            font-size: 0.8rem;
          }

          .contact-link-footer .cc-value {
            font-size: 0.75rem;
          }
        }
      `}</style>
    </footer>
  )
}