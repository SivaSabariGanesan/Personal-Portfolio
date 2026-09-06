// src/components/Footer.jsx
import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border/80 bg-[#07090F] mt-14 py-8">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-muted">
          {/* Left: Brand */}
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <span className="text-gold font-black">&lt;/&gt;</span>
            <span>Siva Sabari.</span>
          </div>

          {/* Center: Build & Philosophy Credits */}
          <div className="text-center flex flex-col gap-1">
            <span className="text-slate-400">Built with React + Tailwind CSS</span>
            <span>© 2026 Siva Sabari. Keep learning. Keep building.</span>
          </div>

          {/* Right: Quick Links & Back to Top */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold transition-colors"
            >
              X
            </a>

            <button
              onClick={scrollToTop}
              className="w-7 h-7 rounded border border-border bg-card hover:border-gold hover:text-gold flex items-center justify-center transition-colors ml-2"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
