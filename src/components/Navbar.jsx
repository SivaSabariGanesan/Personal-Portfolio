// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0D0E11] border-b border-[#292C33]">
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Brand Identity */}
        <button
          onClick={() => scrollTo('home')}
          className="flex items-center gap-2 font-mono text-sm font-semibold text-[#E8E8EA] hover:text-[#9B8AFB] transition-colors"
        >
          <span className="text-[#9B8AFB]">&lt;/&gt;</span>
          <span>Siva Sabari</span>
        </button>

        {/* Center / Right Links */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-7 text-sm font-medium text-[#A1A4AD]">
            <button
              onClick={() => scrollTo('work')}
              className="hover:text-[#E8E8EA] transition-colors py-1"
            >
              Work
            </button>
            <button
              onClick={() => scrollTo('about')}
              className="hover:text-[#E8E8EA] transition-colors py-1"
            >
              About
            </button>
            <button
              onClick={() => scrollTo('experience')}
              className="hover:text-[#E8E8EA] transition-colors py-1"
            >
              Experience
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="hover:text-[#E8E8EA] transition-colors py-1"
            >
              Contact
            </button>
          </nav>

          {/* Far Right: GitHub & Let's Talk */}
          <div className="flex items-center gap-4 pl-6 border-l border-[#292C33]">
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-xs font-mono text-[#A1A4AD] hover:text-[#E8E8EA] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} />
            </a>

            <button
              onClick={() => scrollTo('contact')}
              className="px-3 py-1.5 rounded text-xs font-mono font-medium bg-[#14161A] border border-[#292C33] text-[#E8E8EA] hover:border-[#383C45] hover:text-[#9B8AFB] transition-colors"
            >
              Let's talk
            </button>
          </div>
        </div>

        {/* Mobile Hamburger (360px+) */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-[#A1A4AD] hover:text-[#E8E8EA] p-1"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Panel */}
      {mobileOpen && (
        <div className="md:hidden border-b border-[#292C33] bg-[#14161A] px-6 py-5 flex flex-col gap-4 text-sm font-mono">
          <button
            onClick={() => scrollTo('work')}
            className="text-left text-[#A1A4AD] hover:text-[#E8E8EA] py-1"
          >
            #work
          </button>
          <button
            onClick={() => scrollTo('about')}
            className="text-left text-[#A1A4AD] hover:text-[#E8E8EA] py-1"
          >
            #about
          </button>
          <button
            onClick={() => scrollTo('experience')}
            className="text-left text-[#A1A4AD] hover:text-[#E8E8EA] py-1"
          >
            #experience
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="text-left text-[#A1A4AD] hover:text-[#E8E8EA] py-1"
          >
            #contact
          </button>

          <div className="pt-3 border-t border-[#292C33] flex items-center justify-between">
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#9B8AFB] flex items-center gap-1"
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} />
            </a>
            <button
              onClick={() => scrollTo('contact')}
              className="text-xs px-3 py-1 bg-[#191B20] border border-[#292C33] text-[#E8E8EA] rounded"
            >
              Let's talk
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
