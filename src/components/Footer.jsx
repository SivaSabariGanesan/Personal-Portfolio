// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { LogoMark } from './GeometricDecorations';
import { Github, Linkedin, Figma } from './BrandIcons';

export default function Footer() {
  return (
    <footer className="border-t border-border/80 bg-card-dark mt-16 pt-8 pb-8">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          {/* Left Info */}
          <div>
            <div className="flex flex-wrap items-center gap-4 mb-2">
              <Link to="/" className="flex items-center gap-2 text-white font-bold text-base hover:text-accent transition-colors">
                <LogoMark className="w-4 h-4" />
                <span className="font-mono">Siva</span>
              </Link>
              <a
                href="mailto:asivasabariganesan@gmail.com"
                className="text-muted text-xs sm:text-sm hover:text-white transition-colors font-mono"
              >
                asivasabariganesan@gmail.com
              </a>
            </div>
            <p className="text-muted text-xs sm:text-sm font-sans">
              Full-Stack Developer &amp; Web Architect
            </p>
          </div>

          {/* Right Media */}
          <div>
            <div className="text-white font-bold text-sm mb-2 font-mono">
              Connect
            </div>
            <div className="flex items-center gap-4 text-muted">
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors p-1"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors p-1"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors p-1"
                aria-label="Figma"
              >
                <Figma size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-muted text-xs pt-4 border-t border-border/40 font-mono">
          © {new Date().getFullYear()} Siva Sabari Ganesan A. Engineered with React &amp; Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
