// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';

const navLinks = [
  { label: '#home', to: '/' },
  { label: '#works', to: '/projects' },
  { label: '#about-me', to: '/about-me' },
  { label: '#contacts', to: '/contacts' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-bg/95 backdrop-blur-sm border-b border-border/60'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 text-text font-bold text-sm hover:text-accent transition-colors"
          >
            <span className="text-lg">🎩</span>
            <span>Siva</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-link text-xs tracking-wide pb-0.5 ${
                    isActive
                      ? 'text-accent border-b border-accent'
                      : ''
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-1 text-muted text-xs hover:text-accent transition-colors">
              <Globe size={12} />
              <span>EN</span>
              <span className="text-muted">▾</span>
            </button>

            {/* Mobile controls */}
            <div className="flex md:hidden items-center gap-3">
              <button className="flex items-center gap-1 text-muted text-xs hover:text-accent transition-colors">
                <Globe size={12} />
                <span>EN</span>
              </button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="text-muted hover:text-accent transition-colors p-1"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-card border-b border-border animate-slide-down">
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-sm py-3 px-3 rounded-lg transition-all duration-150 border-l-2 ${
                      isActive
                        ? 'text-accent border-accent bg-accent/5'
                        : 'text-muted border-transparent hover:text-accent hover:border-accent/50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </nav>
      {/* Spacer */}
      <div className="h-14" />
    </>
  );
}
