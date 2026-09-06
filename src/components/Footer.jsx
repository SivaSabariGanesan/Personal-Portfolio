// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { LogoMark } from './GeometricDecorations';
import { Github, Linkedin, Figma } from './BrandIcons';

export default function Footer() {
  return (
    <footer className="border-t border-gray/30 bg-bg mt-20 pt-8 pb-8">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          {/* Left Info */}
          <div>
            <div className="flex flex-wrap items-center gap-4 mb-2">
              <Link to="/" className="flex items-center gap-2 text-white font-bold text-base hover:text-primary transition-colors">
                <LogoMark className="w-4 h-4" />
                <span>Siva</span>
              </Link>
              <a
                href="mailto:asivasabariganesan@gmail.com"
                className="text-gray text-xs sm:text-sm hover:text-white transition-colors"
              >
                asivasabariganesan@gmail.com
              </a>
            </div>
            <p className="text-gray text-xs sm:text-sm">
              Web designer and front-end developer
            </p>
          </div>

          {/* Right Media */}
          <div>
            <div className="text-white font-bold text-base mb-2">
              Media
            </div>
            <div className="flex items-center gap-4 text-gray">
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
                aria-label="Figma"
              >
                <Figma size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray text-xs pt-4 border-t border-gray/10">
          © Copyright 2024. Made by Siva Sabari Ganesan
        </div>
      </div>
    </footer>
  );
}
