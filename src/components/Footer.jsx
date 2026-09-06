// src/components/Footer.jsx
import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card-dark mt-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Main Footer Row */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 text-text font-bold text-sm hover:text-accent transition-colors"
          >
            <span className="text-lg">🎩</span>
            <span>Siva</span>
          </Link>

          {/* Center Info */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-muted text-xs">
            <a
              href="mailto:asivasabariganesan@gmail.com"
              className="hover:text-accent transition-colors"
            >
              asivasabariganesan@gmail.com
            </a>
            <span className="hidden sm:inline text-border">|</span>
            <span>Full Stack Developer</span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-accent transition-colors p-1"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-accent transition-colors p-1"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="mailto:asivasabariganesan@gmail.com"
              className="text-muted hover:text-accent transition-colors p-1"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
            <a
              href="tel:+919360832153"
              className="text-muted hover:text-accent transition-colors p-1"
              aria-label="Phone"
            >
              <Phone size={16} />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/40 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-muted text-xs">© 2026 Siva Sabari Ganesan A. All rights reserved.</p>
          <p className="text-muted/60 text-xs">// Built with React + Tailwind</p>
        </div>
      </div>
    </footer>
  );
}
