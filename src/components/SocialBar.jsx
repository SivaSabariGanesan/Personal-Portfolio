// src/components/SocialBar.jsx
import React from 'react';
import { Github, Linkedin, Figma } from './BrandIcons';

export default function SocialBar() {
  return (
    <div className="hidden 2xl:flex fixed left-8 top-0 z-40 flex-col items-center gap-4">
      {/* Vertical line coming down from the top */}
      <div className="w-px h-32 bg-gradient-to-b from-transparent via-border-light to-primary/40" />

      {/* Social Icons */}
      <a
        href="https://github.com/SivaSabariGanesan"
        target="_blank"
        rel="noreferrer"
        className="text-gray hover:text-white transition-colors p-1"
        aria-label="GitHub"
      >
        <Github size={20} />
      </a>

      <a
        href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
        target="_blank"
        rel="noreferrer"
        className="text-gray hover:text-white transition-colors p-1"
        aria-label="LinkedIn"
      >
        <Linkedin size={20} />
      </a>

      <a
        href="https://github.com/SivaSabariGanesan"
        target="_blank"
        rel="noreferrer"
        className="text-gray hover:text-white transition-colors p-1"
        aria-label="Figma / Projects"
      >
        <Figma size={20} />
      </a>
    </div>
  );
}
