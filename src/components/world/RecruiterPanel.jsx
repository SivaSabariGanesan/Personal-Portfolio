// src/components/world/RecruiterPanel.jsx
// Quick View panel — slides in from left
// Gives recruiters instant access to projects, skills, experience, contact

import React, { useEffect, useRef } from 'react';
import { gsap } from '../../lib/scroll';
import { WORLDS } from '../../data/worlds';

const SKILLS = [
  'React.js', 'Next.js', 'TypeScript', 'Python', 'Django',
  'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'WebSockets',
  'Node.js', 'REST APIs', 'JWT', 'Git', 'Linux',
];

export default function RecruiterPanel({ isOpen, onClose }) {
  const panelRef  = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const panel   = panelRef.current;
    const overlay = overlayRef.current;
    if (!panel || !overlay) return;

    if (isOpen) {
      gsap.to(overlay, { opacity: 1, pointerEvents: 'all', duration: 0.3, ease: 'none' });
      gsap.to(panel, { x: 0, duration: 0.45, ease: 'power3.out' });
    } else {
      gsap.to(panel, { x: '-100%', duration: 0.35, ease: 'power3.in' });
      gsap.to(overlay, { opacity: 0, pointerEvents: 'none', duration: 0.3, delay: 0.1, ease: 'none' });
    }
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={onClose}
        className="fixed inset-0 z-[98999] pointer-events-none opacity-0"
        style={{ background: 'rgba(13, 14, 12, 0.7)' }}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className="recruiter-panel"
        style={{ transform: 'translateX(-100%)' }}
      >
        <div className="p-8 min-h-full">

          {/* Header */}
          <div className="flex items-start justify-between mb-10">
            <div>
              <div className="world-number mb-1">QUICK VIEW</div>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.75rem',
                color: 'var(--color-bone)',
                letterSpacing: '-0.02em',
              }}>
                Siva Sabari Ganesan
              </h2>
              <p style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                letterSpacing: '0.12em',
                color: 'var(--color-muted)',
                marginTop: '0.25rem',
              }}>
                FULL STACK DEVELOPER · CHENNAI · 2027
              </p>
            </div>
            <button
              onClick={onClose}
              className="btn-ghost"
              style={{ padding: '0.35rem 0.8rem', fontSize: '0.6rem' }}
              data-cursor="true"
            >
              ✕ CLOSE
            </button>
          </div>

          {/* Rule */}
          <div className="world-rule mb-8" />

          {/* Projects */}
          <div className="mb-8">
            <div className="text-sys mb-4" style={{ color: 'var(--color-orange)' }}>
              FEATURED PROJECTS
            </div>
            <div className="flex flex-col gap-3">
              {WORLDS.map(w => (
                <div key={w.id} className="world-card p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 600,
                      fontSize: '0.9375rem',
                      color: 'var(--color-bone)',
                    }}>
                      {w.title}
                    </span>
                    <span className="world-number">{w.worldNumber}</span>
                  </div>
                  <p className="text-body mb-2" style={{ fontSize: '0.8rem' }}>
                    {w.shortDesc}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {w.tags.slice(0, 4).map(t => (
                      <span key={t} className="world-tag">{t}</span>
                    ))}
                  </div>
                  {w.links.live && (
                    <a
                      href={w.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 mt-2"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.6rem',
                        letterSpacing: '0.1em',
                        color: 'var(--color-orange)',
                        textDecoration: 'none',
                      }}
                      data-cursor="true"
                    >
                      LIVE ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="world-rule mb-8" />

          {/* Skills */}
          <div className="mb-8">
            <div className="text-sys mb-4" style={{ color: 'var(--color-orange)' }}>
              TECHNICAL SKILLS
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SKILLS.map(s => (
                <span key={s} className="world-tag">{s}</span>
              ))}
            </div>
          </div>

          <div className="world-rule mb-8" />

          {/* Experience */}
          <div className="mb-8">
            <div className="text-sys mb-4" style={{ color: 'var(--color-orange)' }}>
              EXPERIENCE
            </div>
            <div className="flex flex-col gap-4">
              {[
                {
                  period: '2025 — 2026',
                  role: 'Full Stack Developer Intern',
                  company: 'WeDigi Studio',
                  detail: 'React.js, FastAPI, PostgreSQL, Docker, Coolify',
                },
                {
                  period: '2024',
                  role: 'Website Engineering Lead',
                  company: 'Titanium Fest · REC',
                  detail: '13,000 users, QR gate system, PayU payments',
                },
              ].map((ex, i) => (
                <div key={i}>
                  <div className="flex items-baseline justify-between gap-4 mb-0.5">
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      color: 'var(--color-bone)',
                    }}>
                      {ex.role}
                    </span>
                    <span className="text-coord" style={{ whiteSpace: 'nowrap' }}>
                      {ex.period}
                    </span>
                  </div>
                  <div className="text-sys mb-1">{ex.company}</div>
                  <div className="text-body" style={{ fontSize: '0.8rem' }}>{ex.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="world-rule mb-8" />

          {/* Contact */}
          <div className="mb-4">
            <div className="text-sys mb-4" style={{ color: 'var(--color-orange)' }}>
              CONTACT
            </div>
            <div className="flex flex-col gap-2">
              {[
                { label: 'EMAIL', value: 'asivasabariganesan@gmail.com', href: 'mailto:asivasabariganesan@gmail.com' },
                { label: 'GITHUB', value: 'github.com/SivaSabariGanesan', href: 'https://github.com/SivaSabariGanesan' },
                { label: 'LINKEDIN', value: 'linkedin.com/in/siva-sabari-ganesan', href: 'https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b' },
              ].map(c => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-3 py-2"
                  style={{ textDecoration: 'none', borderBottom: '1px solid var(--color-grid)' }}
                  data-cursor="true"
                >
                  <span className="text-sys" style={{ color: 'var(--color-orange)', minWidth: '4rem' }}>
                    {c.label}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: 'var(--color-bone)',
                    letterSpacing: '0.04em',
                  }}>
                    {c.value}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <a
            href="https://github.com/SivaSabariGanesan"
            target="_blank"
            rel="noreferrer"
            className="btn-world w-full justify-center mt-6"
            style={{ padding: '0.65rem' }}
            data-cursor="true"
          >
            → VIEW GITHUB PROFILE
          </a>

        </div>
      </div>
    </>
  );
}
