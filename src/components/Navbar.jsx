// src/components/Navbar.jsx
// Minimal architectural navigation — graphite brand, slate links
// Scroll-aware: slight height reduction + cool-gray border + bg transition

import React, { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Work',       href: '#work' },
  { label: 'About',      href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 55);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    const ids = ['work', 'about', 'experience', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const lenis = window.__lenis;
      if (lenis) lenis.scrollTo(el, { offset: -88, duration: 1.1 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
      style={{
        background: scrolled ? 'rgba(233,238,242,0.97)' : 'transparent',
        borderBottom: scrolled
          ? '1px solid var(--color-cool-gray)'
          : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
      }}
    >
      <div
        className="page-container flex items-center justify-between"
        style={{
          height: scrolled ? '54px' : '66px',
          transition: 'height 0.35s ease',
        }}
      >
        {/* Brand — graphite serif */}
        <a
          href="/"
          style={{
            fontFamily: 'var(--font-serif)',
            color: 'var(--color-graphite)',
            textDecoration: 'none',
            fontSize: '1rem',
            letterSpacing: '-0.01em',
            fontWeight: 400,
          }}
        >
          Siva Sabari
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`nav-link ${active === link.href.replace('#', '') ? 'active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: contact CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="mailto:asivasabariganesan@gmail.com"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-steel)',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--color-graphite)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--color-steel)'}
          >
            Get in touch ↗
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="block w-5 h-px"
              style={{
                background: 'var(--color-graphite)',
                transition: 'transform 0.28s ease, opacity 0.28s ease',
                transform: i === 0 && menuOpen ? 'translateY(6px) rotate(45deg)'
                  : i === 2 && menuOpen ? 'translateY(-6px) rotate(-45deg)'
                  : 'none',
                opacity: i === 1 && menuOpen ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className="md:hidden overflow-hidden"
        style={{
          maxHeight: menuOpen ? '240px' : '0',
          transition: 'max-height 0.35s ease',
          borderBottom: menuOpen ? '1px solid var(--color-cool-gray)' : 'none',
          background: 'var(--color-bg)',
        }}
      >
        <nav className="page-container py-5 flex flex-col gap-4">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9375rem',
                color: active === link.href.replace('#', '')
                  ? 'var(--color-graphite)'
                  : 'var(--color-slate)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
