// src/components/Navbar.jsx
import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { LogoMark } from './GeometricDecorations';
import { Github, Linkedin, Figma } from './BrandIcons';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('EN');

  const navLinks = [
    { name: 'home', path: '/' },
    { name: 'works', path: '/projects' },
    { name: 'about-me', path: '/about-me' },
    { name: 'contacts', path: '/contacts' },
  ];

  const languages = ['EN', 'RU', 'TA'];

  return (
    <header className="sticky top-0 z-50 bg-bg/95 backdrop-blur-sm border-b border-transparent">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 text-white font-bold text-base hover:text-primary transition-colors">
          <LogoMark className="w-4 h-4" />
          <span>Siva</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {navLinks.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `transition-colors duration-150 ${
                  isActive ? 'text-white font-medium' : 'text-gray hover:text-white'
                }`
              }
            >
              <span className="text-primary font-bold">#</span>
              <span>{item.name}</span>
            </NavLink>
          ))}

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 text-gray hover:text-white transition-colors text-sm font-semibold uppercase"
            >
              <span>{currentLang}</span>
              <ChevronDown size={14} className={`transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 bg-bg border border-gray p-1 min-w-[70px] shadow-lg z-50">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setCurrentLang(lang);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-2 py-1 text-xs uppercase hover:bg-gray/10 ${
                      currentLang === lang ? 'text-white font-bold' : 'text-gray'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray hover:text-white transition-colors p-1"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer (matching "Burger open" frame in Figma) */}
      {menuOpen && (
        <div className="fixed inset-0 top-[73px] bg-bg z-40 flex flex-col justify-between p-6 md:hidden">
          <div className="flex flex-col gap-6 pt-4 text-2xl">
            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `transition-colors ${
                    isActive ? 'text-white font-medium' : 'text-gray hover:text-white'
                  }`
                }
              >
                <span className="text-primary font-bold">#</span>
                <span>{item.name}</span>
              </NavLink>
            ))}

            <div className="pt-2">
              <span className="text-gray text-base uppercase font-semibold">EN ▾</span>
            </div>
          </div>

          {/* Social Icons at bottom of mobile menu */}
          <div className="flex items-center gap-4 py-8 border-t border-gray/20">
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="text-gray hover:text-white"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
              target="_blank"
              rel="noreferrer"
              className="text-gray hover:text-white"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="text-gray hover:text-white"
            >
              <Figma size={24} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
