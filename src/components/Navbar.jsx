// src/components/Navbar.jsx
// Minimal editorial navigation — name/logo left, nav links right
// Subtle scroll behavior via Lenis scroll position

import React, { useState, useEffect, useRef } from 'react';
import { gsap } from '../lib/scroll';

const NAV_LINKS = [
  { label: 'Work',       href: '#work' },
  { label: 'About',      href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [active, setActive]       = useState('');
  const [menuOpen, setMenuOpen]   = useState(false);
  const navRef = useRef(null);

  // Expose ref so hero entrance can animate it
  useEffect(() => {
    if (window.__navRef) window.__navRef(navRef.current);
  }, []);

  // Scroll state
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const ids = ['work', 'about', 'experience', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id);
        });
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
      // Use Lenis scrollTo if available
      const lenis = window.__lenis;
      if (lenis) lenis.scrollTo(el, { offset: -100, duration: 1.2 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(244,241,234,0.96)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--color-taupe)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div
        className="page-container flex items-center justify-between"
        style={{ height: scrolled ? '56px' : '68px', transition: 'height 0.4s ease' }}
      >
        {/* Brand */}
        <a
          href="/"
          className="font-serif text-ink text-base tracking-tight select-none"
          style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)', textDecoration: 'none', letterSpacing: '-0.01em' }}
        >
          Siva Sabari
        </a>

        {/* Desktop nav */}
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

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <span
            className="block w-5 h-px bg-ink transition-all duration-300"
            style={{
              background: 'var(--color-ink)',
              transform: menuOpen ? 'translateY(4px) rotate(45deg)' : 'none',
            }}
          />
          <span
            className="block w-5 h-px transition-all duration-300"
            style={{
              background: 'var(--color-ink)',
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-5 h-px transition-all duration-300"
            style={{
              background: 'var(--color-ink)',
              transform: menuOpen ? 'translateY(-4px) rotate(-45deg)' : 'none',
            }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-400"
        style={{
          maxHeight: menuOpen ? '300px' : '0',
          borderBottom: menuOpen ? '1px solid var(--color-taupe)' : 'none',
          background: 'var(--color-ivory)',
        }}
      >
        <nav className="page-container py-5 flex flex-col gap-4">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-sans text-sm text-warm-gray"
              style={{ color: 'var(--color-warm-gray)', textDecoration: 'none', fontFamily: 'var(--font-sans)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
