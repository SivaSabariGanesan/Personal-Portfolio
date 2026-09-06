// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Sun, ChevronDown, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [langOpen, setLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('EN');
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: 'home', id: 'home' },
    { name: 'projects', id: 'projects' },
    { name: 'skills', id: 'skills' },
    { name: 'about', id: 'about' },
    { name: 'contact', id: 'contact' },
  ];

  const languages = ['EN', 'TA'];

  // Scroll spy to highlight active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0A0D14]/90 backdrop-blur-md border-b border-border/80 transition-all">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => scrollTo('home')}
          className="flex items-center gap-2 text-white font-bold text-base hover:opacity-90 transition-opacity font-mono"
        >
          <span className="text-gold font-black">&lt;/&gt;</span>
          <span>Siva Sabari.</span>
        </button>

        {/* Center Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-mono">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`transition-colors py-1 relative ${
                  isActive ? 'text-gold font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>#{item.name}</span>
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Tools: Theme & Language */}
        <div className="hidden sm:flex items-center gap-4">
          <button
            className="p-1.5 rounded text-slate-400 hover:text-gold transition-colors"
            title="Theme"
            aria-label="Theme"
          >
            <Sun size={16} />
          </button>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors text-xs font-mono uppercase px-2 py-1 rounded border border-border bg-card hover:border-gold/40"
            >
              <span>{currentLang}</span>
              <ChevronDown size={12} className={`transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 bg-card border border-border p-1 min-w-[70px] shadow-xl rounded z-50">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setCurrentLang(lang);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-2 py-1 text-xs uppercase rounded font-mono hover:bg-gold-dim hover:text-gold ${
                      currentLang === lang ? 'text-gold font-bold bg-gold-dim' : 'text-slate-300'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-slate-400 hover:text-white p-1"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-card border-b border-border p-5 flex flex-col gap-4 font-mono text-sm">
          {navLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-left py-1.5 text-slate-300 hover:text-gold flex items-center gap-1"
            >
              <span className="text-gold">#</span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
