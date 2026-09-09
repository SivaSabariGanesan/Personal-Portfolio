// src/components/world/WorldNav.jsx
// Persistent minimal navigation — scroll-aware, section-aware
// Includes exploration progress dots and recruiter Quick View trigger

import React, { useEffect, useRef, useState } from 'react';
import { useWorld } from '../../lib/world';

const NAV_ITEMS = [
  { id: 'world',    label: 'WORLD',    href: '#world' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'skills',   label: 'SKILLS',   href: '#skills' },
  { id: 'journey',  label: 'JOURNEY',  href: '#journey' },
  { id: 'about',    label: 'ABOUT',    href: '#about' },
  { id: 'contact',  label: 'CONTACT',  href: '#contact' },
];

export default function WorldNav({ onOpenRecruiter }) {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const { activeSection, visited } = useWorld();

  // Scroll-aware background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.1 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      ref={navRef}
      className={`world-nav ${scrolled ? 'scrolled' : ''}`}
    >
      <div className="world-container flex items-center justify-between h-14">

        {/* Left: SSG monogram */}
        <a
          id="ssg-logo"
          href="#world"
          onClick={(e) => scrollTo(e, '#world')}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.3em',
            color: 'var(--color-bone)',
            textDecoration: 'none',
          }}
          data-cursor="true"
        >
          SSG
        </a>

        {/* Center: nav links — hidden on small mobile */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map(item => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => scrollTo(e, item.href)}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              data-cursor="true"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right: exploration dots + recruiter mode */}
        <div className="flex items-center gap-4">

          {/* Exploration progress dots (desktop) */}
          <div className="hidden md:flex items-center gap-1.5" title="Exploration progress">
            {NAV_ITEMS.map(item => (
              <div
                key={item.id}
                className={`explore-dot ${visited.has(item.id) ? 'visited' : ''}`}
                title={item.label}
              />
            ))}
          </div>

          {/* Recruiter Quick View */}
          <button
            onClick={onOpenRecruiter}
            className="btn-ghost hidden md:flex"
            style={{ padding: '0.3rem 0.8rem', fontSize: '0.58rem' }}
            data-cursor="true"
          >
            QUICK VIEW
          </button>

          {/* Mobile menu indicator */}
          <div
            className="md:hidden"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              letterSpacing: '0.1em',
              color: 'var(--color-muted)',
            }}
          >
            MENU
          </div>
        </div>
      </div>
    </nav>
  );
}
