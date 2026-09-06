// src/components/Footer.jsx
import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-[#292C33] py-12 bg-[#0D0E11] font-mono text-xs text-[#6F737D]">
      <div className="max-w-6xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        
        {/* Left: Brand Identity & Tech */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-[#E8E8EA] font-semibold">
            <span className="text-[#9B8AFB]">&lt;/&gt;</span>
            <span>Siva Sabari</span>
          </div>
          <div>Built with React + Tailwind CSS</div>
        </div>

        {/* Center: Philosophy */}
        <div className="text-slate-400 italic font-sans text-xs">
          &ldquo;Keep building.&rdquo;
        </div>

        {/* Right: Quick Links & Year */}
        <div className="flex flex-col sm:items-end gap-1">
          <div className="flex items-center gap-4 text-[#A1A4AD]">
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E8E8EA] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E8E8EA] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:asivasabariganesan@gmail.com"
              className="hover:text-[#E8E8EA] transition-colors"
            >
              Email
            </a>
          </div>
          <div>© 2026</div>
        </div>

      </div>
    </footer>
  );
}
