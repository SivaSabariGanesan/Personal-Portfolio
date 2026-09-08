// src/components/Footer.jsx
// Minimal editorial footer

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const scrollTop = () => {
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="py-10"
      style={{
        borderTop: '1px solid var(--color-taupe)',
        background: 'var(--color-ivory)',
      }}
    >
      <div className="page-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">

        {/* Left */}
        <div className="flex flex-col gap-1">
          <span
            className="font-serif text-ink"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)', fontSize: '1rem', letterSpacing: '-0.01em' }}
          >
            Siva Sabari Ganesan
          </span>
          <span className="label-mono">
            Full Stack Developer · Chennai, India · 2026
          </span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-6">
          {[
            { label: 'GitHub',   href: 'https://github.com/SivaSabariGanesan' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b' },
            { label: 'Email',    href: 'mailto:asivasabariganesan@gmail.com' },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="link-editorial flex items-center gap-1 text-xs"
              style={{
                fontFamily: 'var(--font-sans)',
                color: 'var(--color-warm-gray)',
                fontSize: '0.8rem',
                textDecoration: 'none',
              }}
            >
              <span>{link.label}</span>
              <ArrowUpRight size={11} className="arrow-icon" />
            </a>
          ))}
          <button
            onClick={scrollTop}
            className="label-mono hover:text-ink transition-colors duration-200"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-taupe)',
              transition: 'color 0.2s ease',
              padding: 0,
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--color-ink)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--color-taupe)'}
          >
            ↑ Top
          </button>
        </div>
      </div>
    </footer>
  );
}
